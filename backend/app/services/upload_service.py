import csv
import os
import pandas as pd
from typing import List, Optional, Dict, Any
from sqlalchemy.orm import Session
from fastapi import UploadFile, HTTPException, status
from app.models.upload import UploadSession, UploadStatus
from app.models.product import Product
from app.models.product_variant import ProductVariant
from app.models.ads_performance import AdsPerformance, AdStatus, AdType, BiddingMode
from app.schemas.product import ProductCreate
from app.services.product_service import ProductService
import tempfile
import re


class UploadService:
    def __init__(self, db: Session):
        self.db = db
        self.product_service = ProductService(db)

    async def upload_file(self, file: UploadFile, user_id: int, store_id: int) -> dict:
        """Upload and process file"""
        # Validate file type
        if not file.filename.lower().endswith(('.csv', '.xlsx', '.xls')):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Format file tidak didukung. Gunakan CSV atau Excel."
            )
        
        # Create upload session
        upload_session = UploadSession(
            user_id=user_id,
            store_id=store_id,
            filename=file.filename,
            file_size=0,  # Will be updated after saving
            file_type=file.filename.split('.')[-1].lower(),
            status=UploadStatus.UPLOADING
        )
        
        self.db.add(upload_session)
        self.db.commit()
        self.db.refresh(upload_session)
        
        try:
            # Save file temporarily
            with tempfile.NamedTemporaryFile(delete=False, suffix=f".{upload_session.file_type}") as temp_file:
                content = await file.read()
                temp_file.write(content)
                temp_file_path = temp_file.name
                
                # Update file size
                upload_session.file_size = len(content)
                upload_session.status = UploadStatus.PROCESSING
                self.db.commit()
                
                # Process the file
                await self._process_file(upload_session, temp_file_path)
                
            # Clean up temp file
            os.unlink(temp_file_path)
            
            return {
                "id": upload_session.id,
                "filename": upload_session.filename,
                "status": upload_session.status.value,
                "progress": upload_session.progress
            }
            
        except Exception as e:
            upload_session.status = UploadStatus.ERROR
            upload_session.errors = [str(e)]
            self.db.commit()
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Error processing file: {str(e)}"
            )

    async def upload_ads_performance_file(self, file: UploadFile, user_id: int, store_id: int) -> dict:
        """Upload and process advertising performance data file"""
        # Validate file type
        if not file.filename.lower().endswith(('.csv', '.xlsx', '.xls')):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Only CSV and Excel files are supported"
            )
        
        # Create upload session
        upload_session = UploadSession(
            user_id=user_id,
            store_id=store_id,
            filename=file.filename,
            file_size=0,  # Will be updated after saving
            file_type=file.filename.split('.')[-1].lower(),
            status=UploadStatus.UPLOADING
        )
        
        self.db.add(upload_session)
        self.db.commit()
        self.db.refresh(upload_session)
        
        try:
            # Save file temporarily
            temp_dir = tempfile.mkdtemp()
            file_path = os.path.join(temp_dir, file.filename)
            
            with open(file_path, "wb") as buffer:
                content = await file.read()
                buffer.write(content)
                upload_session.file_size = len(content)
            
            self.db.commit()
            
            # Process the ads performance file
            await self._process_ads_performance_file(upload_session, file_path)
            
            # Clean up temporary file
            os.remove(file_path)
            os.rmdir(temp_dir)
            
            return {
                "upload_id": upload_session.id,
                "filename": upload_session.filename,
                "status": upload_session.status.value,
                "message": "Ads performance data uploaded successfully"
            }
        except Exception as e:
            upload_session.status = UploadStatus.FAILED
            upload_session.error_message = str(e)
            self.db.commit()
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Ads performance file processing failed: {str(e)}"
            )

    async def _process_file(self, upload_session: UploadSession, file_path: str):
        """Process uploaded file and extract product data"""
        try:
            # Read file based on type
            if upload_session.file_type == 'csv':
                df = pd.read_csv(file_path, encoding='utf-8')
            else:
                df = pd.read_excel(file_path)
            
            upload_session.total_products = len(df)
            upload_session.progress = 30
            self.db.commit()
            
            # Detect file format and process accordingly
            if self._is_shopee_format(df):
                products = self._process_shopee_data(df)
            else:
                products = self._process_standard_data(df)
            
            upload_session.progress = 60
            upload_session.status = UploadStatus.ANALYZING
            self.db.commit()
            
            # Save product variants to database
            created_count = 0
            updated_count = 0
            errors = []
            
            for product_data in products:
                try:
                    # Check if product variant exists in the same store
                    existing_variant = self.db.query(ProductVariant).filter(
                        ProductVariant.variant_sku == product_data.sku,
                        ProductVariant.user_id == upload_session.user_id,
                        ProductVariant.store_id == upload_session.store_id
                    ).first()
                    
                    if existing_variant:
                        # Update existing product variant
                        existing_variant.product_name = product_data.name
                        existing_variant.price = product_data.price
                        existing_variant.stock = product_data.stock
                        existing_variant.ctr = product_data.ctr
                        existing_variant.conversion_rate = product_data.conversion_rate
                        existing_variant.rating = product_data.rating
                        existing_variant.review_count = product_data.review_count
                        existing_variant.orders = product_data.daily_sales
                        existing_variant.ads_cost = product_data.ads_cost
                        existing_variant.roas = product_data.roas
                        existing_variant.cancel_rate = product_data.cancel_rate
                        existing_variant.is_processed = 1
                        updated_count += 1
                    else:
                        # Create new product variant
                        new_variant = ProductVariant(
                            user_id=upload_session.user_id,
                            store_id=upload_session.store_id,
                            upload_session_id=upload_session.id,
                            variant_sku=product_data.sku,
                            product_name=product_data.name,
                            price=product_data.price,
                            stock=product_data.stock,
                            ctr=product_data.ctr,
                            conversion_rate=product_data.conversion_rate,
                            rating=product_data.rating,
                            review_count=product_data.review_count,
                            orders=product_data.daily_sales,
                            ads_cost=product_data.ads_cost,
                            roas=product_data.roas,
                            cancel_rate=product_data.cancel_rate,
                            raw_data=product_data.dict(),  # Store original data as JSON
                            is_processed=1
                        )
                        self.db.add(new_variant)
                        created_count += 1
                        
                except Exception as e:
                    errors.append(f"Error processing product variant {product_data.sku}: {str(e)}")
            
            self.db.commit()
            
            # Update upload session with results
            upload_session.products_created = created_count
            upload_session.products_updated = updated_count
            upload_session.products_processed = created_count + updated_count
            upload_session.errors = errors
            upload_session.progress = 100
            upload_session.status = UploadStatus.COMPLETED
            upload_session.ai_analysis_completed = True
            
            self.db.commit()
            
        except Exception as e:
            upload_session.status = UploadStatus.ERROR
            upload_session.errors = [str(e)]
            self.db.commit()
            raise e

    def _is_shopee_format(self, df: pd.DataFrame) -> bool:
        """Detect if the CSV is in Shopee format"""
        shopee_columns = [
            'Kode Produk', 'Produk', 'SKU Induk',
            'Pengunjung Produk (Kunjungan)', 'Halaman Produk Dilihat',
            'Tingkat Konversi (Pesanan yang Dibuat)',
            'Produk (Pesanan Dibuat)', 'Total Penjualan (Pesanan Dibuat) (IDR)'
        ]
        return all(col in df.columns for col in shopee_columns)

    def _process_shopee_data(self, df: pd.DataFrame) -> List[ProductCreate]:
        """Transform Shopee CSV data to ProductCreate objects"""
        products = []
        
        for _, row in df.iterrows():
            # Skip rows without SKU
            if pd.isna(row.get('SKU Induk')) or row.get('SKU Induk') == '-':
                continue
                
            try:
                # Clean and convert numeric values
                total_sales = self._clean_numeric(row.get('Total Penjualan (Pesanan Dibuat) (IDR)', '0'))
                products_sold = self._clean_numeric(row.get('Produk (Pesanan Dibuat)', '0'))
                search_clicks = self._clean_numeric(row.get('Klik Pencarian', '0'))
                page_views = self._clean_numeric(row.get('Halaman Produk Dilihat', '1'))
                conversion_rate_str = str(row.get('Tingkat Konversi (Pesanan yang Dibuat)', '0%'))
                
                # Calculate price
                price = total_sales / products_sold if products_sold > 0 else 0
                
                # Calculate CTR
                ctr = search_clicks / page_views if page_views > 0 else 0
                
                # Convert conversion rate
                conversion_rate = self._parse_percentage(conversion_rate_str)
                
                product = ProductCreate(
                    name=str(row.get('Produk', '')).strip(),
                    sku=str(row.get('SKU Induk', '')).strip(),
                    price=round(price, 2),
                    stock=0,  # Default value
                    category=None,
                    ctr=round(ctr, 4),
                    conversion_rate=round(conversion_rate, 4),
                    rating=0.0,  # Default value
                    review_count=0,
                    daily_sales=int(products_sold),
                    ads_cost=0.0,
                    roas=0.0,
                    shipping_speed=7,
                    cancel_rate=0.0
                )
                
                products.append(product)
                
            except Exception as e:
                # Skip invalid rows
                continue
                
        return products

    def _process_standard_data(self, df: pd.DataFrame) -> List[ProductCreate]:
        """Process standard format CSV data"""
        products = []
        
        required_columns = ['product_name', 'sku', 'price']
        if not all(col in df.columns for col in required_columns):
            raise ValueError(f"Missing required columns: {required_columns}")
        
        for _, row in df.iterrows():
            try:
                product = ProductCreate(
                    name=str(row.get('product_name', '')).strip(),
                    sku=str(row.get('sku', '')).strip(),
                    price=float(row.get('price', 0)),
                    stock=int(row.get('stock', 0)),
                    category=row.get('category'),
                    ctr=float(row.get('ctr', 0)),
                    conversion_rate=float(row.get('conversion_rate', 0)),
                    rating=float(row.get('rating', 0)),
                    review_count=int(row.get('review_count', 0)),
                    daily_sales=int(row.get('daily_sales', 0)),
                    ads_cost=float(row.get('ads_cost', 0)),
                    roas=float(row.get('roas', 0)),
                    shipping_speed=int(row.get('shipping_speed', 7)),
                    cancel_rate=float(row.get('cancel_rate', 0))
                )
                products.append(product)
            except Exception as e:
                continue
                
        return products

    def _clean_numeric(self, value: Any) -> float:
        """Clean and convert numeric values from Indonesian format"""
        if pd.isna(value) or value == '-':
            return 0.0
        
        # Convert to string and clean
        str_value = str(value).replace('.', '').replace(',', '.')
        
        # Extract numeric part
        numeric_match = re.search(r'[\d,\.]+', str_value)
        if numeric_match:
            return float(numeric_match.group().replace(',', '.'))
        
        return 0.0

    def _parse_percentage(self, value: str) -> float:
        """Parse percentage string to decimal"""
        if pd.isna(value) or value == '-':
            return 0.0
        
        # Remove % and convert comma to dot
        clean_value = str(value).replace('%', '').replace(',', '.')
        
        try:
            return float(clean_value) / 100
        except:
            return 0.0

    async def get_upload_sessions(self, user_id: int) -> List[dict]:
        """Get upload sessions for user"""
        sessions = self.db.query(UploadSession).filter(
            UploadSession.user_id == user_id
        ).order_by(UploadSession.created_at.desc()).all()
        
        return [
            {
                "id": session.id,
                "filename": session.filename,
                "status": session.status.value,
                "progress": session.progress,
                "total_products": session.total_products,
                "products_processed": session.products_processed,
                "products_created": session.products_created,
                "products_updated": session.products_updated,
                "errors": session.errors,
                "created_at": session.created_at
            }
            for session in sessions
        ]

    async def get_upload_by_id(self, upload_id: int) -> Optional[dict]:
        """Get upload by ID"""
        session = self.db.query(UploadSession).filter(
            UploadSession.id == upload_id
        ).first()
        
        if not session:
            return None
            
        return {
            "id": session.id,
            "filename": session.filename,
            "status": session.status.value,
            "progress": session.progress,
            "total_products": session.total_products,
            "products_processed": session.products_processed,
            "products_created": session.products_created,
            "products_updated": session.products_updated,
            "errors": session.errors,
            "created_at": session.created_at
        }

    async def process_upload(self, upload_id: int) -> dict:
        """Get upload processing status"""
        session = self.db.query(UploadSession).filter(
            UploadSession.id == upload_id
        ).first()
        
        if not session:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Upload session not found"
            )
            
        return {
            "status": session.status.value,
            "progress": session.progress,
            "products_processed": session.products_processed,
            "total_products": session.total_products
        }

    async def delete_upload(self, upload_id: int) -> bool:
        """Delete upload session"""
        session = self.db.query(UploadSession).filter(
            UploadSession.id == upload_id
        ).first()
        
        if session:
            self.db.delete(session)
            self.db.commit()
            return True
            
        return False
    
    async def _process_ads_performance_file(self, upload_session: UploadSession, file_path: str):
        """Process uploaded ads performance file and extract advertising data"""
        try:
            # Read file based on type
            if upload_session.file_type == 'csv':
                df = pd.read_csv(file_path, encoding='utf-8')
            else:
                df = pd.read_excel(file_path)
            
            upload_session.total_products = len(df)
            upload_session.progress = 30
            self.db.commit()
            
            # Process Shopee ads data format
            ads_data = self._process_shopee_ads_data(df)
            
            upload_session.progress = 60
            upload_session.status = UploadStatus.ANALYZING
            self.db.commit()
            
            # Save ads performance data to database
            created_count = 0
            errors = []
            
            for ads_record in ads_data:
                try:
                    # Check if ads performance record exists (by ad_name and ad_order for this store)
                    existing_record = self.db.query(AdsPerformance).filter(
                        AdsPerformance.ad_name == ads_record['ad_name'],
                        AdsPerformance.ad_order == ads_record['ad_order'],
                        AdsPerformance.store_id == upload_session.store_id
                    ).first()
                    
                    if existing_record:
                        # Update existing record
                        for key, value in ads_record.items():
                            if hasattr(existing_record, key):
                                setattr(existing_record, key, value)
                    else:
                        # Create new record - need to add team_id
                        # Get user's team_id from store or user relationship
                        ads_performance = AdsPerformance(
                            user_id=upload_session.user_id,
                            team_id=1,  # Default team_id - should be retrieved from user/store
                            store_id=upload_session.store_id,
                            upload_session_id=upload_session.id,
                            **ads_record
                        )
                        self.db.add(ads_performance)
                        created_count += 1
                    
                    self.db.commit()
                    
                except Exception as e:
                    errors.append(f"Row processing error: {str(e)}")
                    continue
            
            # Update upload session with results
            upload_session.products_created = created_count
            upload_session.progress = 100
            upload_session.status = UploadStatus.COMPLETED
            
            if errors:
                upload_session.errors = errors[:5]  # Store first 5 errors
            
            self.db.commit()
            
        except Exception as e:
            upload_session.status = UploadStatus.FAILED
            upload_session.errors = [str(e)]
            self.db.commit()
            raise e
    
    def _process_shopee_ads_data(self, df: pd.DataFrame) -> List[Dict[str, Any]]:
        """Process Shopee advertising data format"""
        ads_data = []
        
        for index, row in df.iterrows():
            try:
                # Map Shopee CSV columns to our database fields - handle '-' as null/zero
                def safe_int(value, default=0):
                    if pd.isna(value) or value == '-' or value == '':
                        return default
                    try:
                        return int(value)
                    except (ValueError, TypeError):
                        return default
                
                def safe_float(value, default=0.0):
                    if pd.isna(value) or value == '-' or value == '':
                        return default
                    try:
                        return float(value)
                    except (ValueError, TypeError):
                        return default
                
                impressions = safe_int(row.get('Dilihat', 0))
                clicks = safe_int(row.get('Jumlah Klik', 0))
                ad_cost = safe_float(row.get('Biaya', 0))
                conversions = safe_int(row.get('Konversi', 0))
                sales_revenue = safe_float(row.get('Omzet Penjualan', 0))
                
                ads_record = {
                    'ad_order': int(row.get('Urutan', index + 1)),  # Use Urutan column from CSV
                    'ad_name': str(row.get('Nama Iklan', '')),
                    'status': AdStatus.ACTIVE if row.get('Status') == 'Berjalan' else AdStatus.ENDED,
                    'ad_type': AdType.PRODUCT_AD if row.get('Jenis Iklan') == 'Iklan Produk' else AdType.SHOP_AD,
                    'product_code': str(row.get('Kode Produk', '')),
                    'display_type': str(row.get('Tampilan Iklan', '')),
                    'bidding_mode': BiddingMode.GMV_MAX_ROAS if row.get('Mode Bidding') == 'GMV Max ROAS' else BiddingMode.MANUAL_BIDDING,
                    'placement': str(row.get('Penempatan Iklan', '')),
                    'impressions': impressions,
                    'clicks': clicks,
                    'conversions': conversions,
                    'direct_conversions': safe_int(row.get('Konversi Langsung', 0)),
                    'products_sold': safe_int(row.get('Produk Terjual', 0)),
                    'direct_products_sold': safe_int(row.get('Terjual Langsung', 0)),
                    'sales_revenue': sales_revenue,
                    'direct_sales_revenue': safe_float(row.get('Penjualan Langsung (GMV Langsung)', 0)),
                    'ad_cost': ad_cost,
                    'product_views': safe_int(row.get('Jumlah Produk Dilihat')) if row.get('Jumlah Produk Dilihat') and row.get('Jumlah Produk Dilihat') != '-' else None,
                    'product_clicks': safe_int(row.get('Jumlah Klik Produk')) if row.get('Jumlah Klik Produk') and row.get('Jumlah Klik Produk') != '-' else None,
                }
                
                # Calculate derived metrics
                if impressions > 0:
                    ads_record['click_rate'] = (clicks / impressions) * 100
                else:
                    ads_record['click_rate'] = 0.0
                
                if clicks > 0:
                    ads_record['conversion_rate'] = (conversions / clicks) * 100
                    ads_record['direct_conversion_rate'] = (ads_record['direct_conversions'] / clicks) * 100
                else:
                    ads_record['conversion_rate'] = 0.0
                    ads_record['direct_conversion_rate'] = 0.0
                
                if conversions > 0:
                    ads_record['cost_per_conversion'] = ad_cost / conversions
                else:
                    ads_record['cost_per_conversion'] = 0.0
                
                if ads_record['direct_conversions'] > 0:
                    ads_record['direct_cost_per_conversion'] = ad_cost / ads_record['direct_conversions']
                else:
                    ads_record['direct_cost_per_conversion'] = 0.0
                
                # Calculate effectiveness metrics (ROAS)
                if ad_cost > 0:
                    ads_record['ad_effectiveness'] = sales_revenue / ad_cost
                    ads_record['direct_effectiveness'] = ads_record['direct_sales_revenue'] / ad_cost
                    ads_record['acos'] = (ad_cost / sales_revenue) * 100 if sales_revenue > 0 else 0.0
                    ads_record['direct_acos'] = (ad_cost / ads_record['direct_sales_revenue']) * 100 if ads_record['direct_sales_revenue'] > 0 else 0.0
                else:
                    ads_record['ad_effectiveness'] = 0.0
                    ads_record['direct_effectiveness'] = 0.0
                    ads_record['acos'] = 0.0
                    ads_record['direct_acos'] = 0.0
                
                # Calculate product click rate if data available
                if ads_record['product_views'] and ads_record['product_views'] > 0:
                    ads_record['product_click_rate'] = (ads_record['product_clicks'] / ads_record['product_views']) * 100
                else:
                    ads_record['product_click_rate'] = None
                
                # Store raw data as JSON
                ads_record['raw_data'] = row.to_json()
                ads_record['is_processed'] = True
                
                ads_data.append(ads_record)
                
            except Exception as e:
                # Skip invalid rows
                continue
        
        return ads_data