import pandas as pd
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.services.upload_service import UploadService
from app.db.base import get_db
from app.models.ads_performance import AdsPerformance, AdStatus, AdType, BiddingMode

def debug_ads_processing():
    # Read the CSV file
    csv_path = 'd:/Source/project/Data+Keseluruhan+Iklan+Shopee-24_07_2025-24_08_2025.csv'
    df = pd.read_csv(csv_path)
    print(f"CSV loaded with {len(df)} rows")
    
    # Get database session
    db = next(get_db())
    
    # Create upload service
    upload_service = UploadService(db)
    
    # Debug the processing step by step
    print("\n=== Debugging each row processing ===")
    ads_data = []
    
    for index, row in df.iterrows():
        print(f"\nProcessing row {index + 1}:")
        print(f"  Urutan: {row.get('Urutan')}")
        print(f"  Nama Iklan: {row.get('Nama Iklan', '')[:50]}...")
        print(f"  Status: {row.get('Status')}")
        print(f"  Jenis Iklan: {row.get('Jenis Iklan')}")
        
        try:
            # Map Shopee CSV columns to our database fields
            impressions = int(row.get('Dilihat', 0))
            clicks = int(row.get('Jumlah Klik', 0))
            ad_cost = float(row.get('Biaya', 0))
            conversions = int(row.get('Konversi', 0))
            sales_revenue = float(row.get('Omzet Penjualan', 0))
            
            ads_record = {
                'ad_order': int(row.get('Urutan', index + 1)),
                'ad_name': str(row.get('Nama Iklan', '')),
                'status': AdStatus.ACTIVE if row.get('Status') == 'Berjalan' else AdStatus.ENDED,
                'ad_type': AdType.PRODUCT_AD if row.get('Jenis Iklan') == 'Iklan Produk' else AdType.SHOP_AD,
                'impressions': impressions,
                'clicks': clicks,
                'ad_cost': ad_cost,
                'conversions': conversions,
                'sales_revenue': sales_revenue,
            }
            
            ads_data.append(ads_record)
            print(f"  >>> SUCCESS: Record processed successfully")
            print(f"      Impressions: {impressions}, Clicks: {clicks}, Cost: {ad_cost}")
            
        except Exception as e:
            print(f"  >>> ERROR: {str(e)}")
            print(f"      Raw values - Dilihat: '{row.get('Dilihat')}', Jumlah Klik: '{row.get('Jumlah Klik')}', Biaya: '{row.get('Biaya')}'")
            continue
    
    print(f"\n=== SUMMARY ===")
    print(f"Total rows in CSV: {len(df)}")
    print(f"Successfully processed: {len(ads_data)}")
    print(f"Failed to process: {len(df) - len(ads_data)}")
    
    db.close()

if __name__ == "__main__":
    debug_ads_processing()