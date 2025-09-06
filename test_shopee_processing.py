#!/usr/bin/env python3
"""
Test script to demonstrate Shopee CSV data processing
This script shows how the parentskudetail.csv file can be transformed
into the format expected by the Sellora system.
"""

import pandas as pd
import re
from typing import Dict, Any

def clean_numeric(value: Any) -> float:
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

def parse_percentage(value: str) -> float:
    """Parse percentage string to decimal"""
    if pd.isna(value) or value == '-':
        return 0.0
    
    # Remove % and convert comma to dot
    clean_value = str(value).replace('%', '').replace(',', '.')
    
    try:
        return float(clean_value) / 100
    except:
        return 0.0

def process_shopee_csv(file_path: str) -> list:
    """Process Shopee CSV and return transformed product data"""
    # Read CSV file
    df = pd.read_csv(file_path, encoding='utf-8')
    
    print(f"Loaded {len(df)} rows from {file_path}")
    print(f"Columns: {list(df.columns)}")
    print("\n" + "="*50)
    
    products = []
    processed_count = 0
    skipped_count = 0
    
    for index, row in df.iterrows():
        # Skip rows without SKU
        if pd.isna(row.get('SKU Induk')) or row.get('SKU Induk') == '-':
            skipped_count += 1
            continue
            
        try:
            # Clean and convert numeric values
            total_sales = clean_numeric(row.get('Total Penjualan (Pesanan Dibuat) (IDR)', '0'))
            products_sold = clean_numeric(row.get('Produk (Pesanan Dibuat)', '0'))
            search_clicks = clean_numeric(row.get('Klik Pencarian', '0'))
            page_views = clean_numeric(row.get('Halaman Produk Dilihat', '1'))
            conversion_rate_str = str(row.get('Tingkat Konversi (Pesanan yang Dibuat)', '0%'))
            
            # Calculate price
            price = total_sales / products_sold if products_sold > 0 else 0
            
            # Calculate CTR
            ctr = search_clicks / page_views if page_views > 0 else 0
            
            # Convert conversion rate
            conversion_rate = parse_percentage(conversion_rate_str)
            
            product = {
                'product_name': str(row.get('Produk', '')).strip(),
                'sku': str(row.get('SKU Induk', '')).strip(),
                'price': round(price, 2),
                'stock': 0,  # Default value
                'category': None,
                'ctr': round(ctr, 4),
                'conversion_rate': round(conversion_rate, 4),
                'rating': 0.0,  # Default value
                'review_count': 0,
                'daily_sales': int(products_sold),
                'ads_cost': 0.0,
                'roas': 0.0,
                'shipping_speed': 7,
                'cancel_rate': 0.0,
                # Additional info for reference
                'original_total_sales': total_sales,
                'original_search_clicks': search_clicks,
                'original_page_views': page_views
            }
            
            products.append(product)
            processed_count += 1
            
            # Show first few products as examples
            if processed_count <= 3:
                print(f"\nProduct {processed_count}:")
                print(f"  Name: {product['product_name'][:50]}...")
                print(f"  SKU: {product['sku']}")
                print(f"  Price: Rp {product['price']:,.2f}")
                print(f"  Daily Sales: {product['daily_sales']}")
                print(f"  CTR: {product['ctr']:.4f} ({product['ctr']*100:.2f}%)")
                print(f"  Conversion Rate: {product['conversion_rate']:.4f} ({product['conversion_rate']*100:.2f}%)")
                print(f"  Original Total Sales: Rp {product['original_total_sales']:,.0f}")
            
        except Exception as e:
            print(f"Error processing row {index}: {e}")
            skipped_count += 1
            continue
    
    print(f"\n" + "="*50)
    print(f"Processing Summary:")
    print(f"  Total rows: {len(df)}")
    print(f"  Products processed: {processed_count}")
    print(f"  Rows skipped: {skipped_count}")
    print(f"  Success rate: {processed_count/len(df)*100:.1f}%")
    
    return products

def analyze_data_quality(products: list):
    """Analyze the quality of processed data"""
    print(f"\n" + "="*50)
    print("Data Quality Analysis:")
    
    if not products:
        print("  No products to analyze")
        return
    
    # Basic statistics
    total_products = len(products)
    products_with_sales = len([p for p in products if p['daily_sales'] > 0])
    products_with_ctr = len([p for p in products if p['ctr'] > 0])
    products_with_conversion = len([p for p in products if p['conversion_rate'] > 0])
    
    print(f"  Total products: {total_products}")
    print(f"  Products with sales: {products_with_sales} ({products_with_sales/total_products*100:.1f}%)")
    print(f"  Products with CTR > 0: {products_with_ctr} ({products_with_ctr/total_products*100:.1f}%)")
    print(f"  Products with conversion > 0: {products_with_conversion} ({products_with_conversion/total_products*100:.1f}%)")
    
    # Price analysis
    prices = [p['price'] for p in products if p['price'] > 0]
    if prices:
        print(f"  Price range: Rp {min(prices):,.0f} - Rp {max(prices):,.0f}")
        print(f"  Average price: Rp {sum(prices)/len(prices):,.0f}")
    
    # Sales analysis
    sales = [p['daily_sales'] for p in products if p['daily_sales'] > 0]
    if sales:
        print(f"  Daily sales range: {min(sales)} - {max(sales)} units")
        print(f"  Average daily sales: {sum(sales)/len(sales):.1f} units")
    
    # CTR analysis
    ctrs = [p['ctr'] for p in products if p['ctr'] > 0]
    if ctrs:
        print(f"  CTR range: {min(ctrs)*100:.2f}% - {max(ctrs)*100:.2f}%")
        print(f"  Average CTR: {sum(ctrs)/len(ctrs)*100:.2f}%")
    
    # Conversion rate analysis
    conversions = [p['conversion_rate'] for p in products if p['conversion_rate'] > 0]
    if conversions:
        print(f"  Conversion rate range: {min(conversions)*100:.2f}% - {max(conversions)*100:.2f}%")
        print(f"  Average conversion rate: {sum(conversions)/len(conversions)*100:.2f}%")

def main():
    """Main function to test Shopee CSV processing"""
    csv_file = "parentskudetail.20250701_20250731.csv"
    
    print("Shopee CSV Data Processing Test")
    print("=" * 50)
    
    try:
        # Process the CSV file
        products = process_shopee_csv(csv_file)
        
        # Analyze data quality
        analyze_data_quality(products)
        
        # Show sample output format
        if products:
            print(f"\n" + "="*50)
            print("Sample JSON Output (first product):")
            import json
            sample_product = {k: v for k, v in products[0].items() 
                            if not k.startswith('original_')}
            print(json.dumps(sample_product, indent=2, ensure_ascii=False))
        
        print(f"\n" + "="*50)
        print("✅ Processing completed successfully!")
        print(f"Ready to upload {len(products)} products to Sellora system.")
        
    except FileNotFoundError:
        print(f"❌ Error: File '{csv_file}' not found.")
        print("Please make sure the CSV file is in the same directory as this script.")
    except Exception as e:
        print(f"❌ Error processing file: {e}")

if __name__ == "__main__":
    main()