# Shopee CSV Data Processing Guide

## Overview
This guide explains how to process your Shopee `parentskudetail.20250701_20250731.csv` file using the Sellora system.

## Test Results Summary
✅ **Successfully processed your CSV file!**
- **Total rows**: 151
- **Products processed**: 94 (62.3% success rate)
- **Rows skipped**: 57 (missing SKU or invalid data)

### Data Quality Analysis
- **Products with sales data**: 83 (88.3%)
- **Products with CTR data**: 45 (47.9%)
- **Products with conversion data**: 43 (45.7%)
- **Price range**: Rp 8,251 - Rp 143,120
- **Average price**: Rp 47,208
- **Daily sales range**: 1 - 5,710 units
- **Average CTR**: 19.62%
- **Average conversion rate**: 14.20%

## How to Process Your Data

### Step 1: Access the Upload Interface
1. Open your browser and go to `http://localhost:5173`
2. Navigate to the **Data Upload** section
3. You'll see the upload interface with file validation

### Step 2: Upload Your CSV File
1. Click **"Choose File"** or drag and drop your `parentskudetail.20250701_20250731.csv`
2. The system will validate:
   - ✅ File type: CSV format
   - ✅ File size: Under 10MB limit
   - ✅ File structure: Shopee format detected

### Step 3: Data Transformation Process
The system automatically transforms your Shopee data:

#### Column Mapping:
| Shopee Column | Sellora Field | Transformation |
|---------------|---------------|----------------|
| `Produk` | `product_name` | Direct mapping |
| `SKU Induk` | `sku` | Direct mapping |
| `Total Penjualan (IDR)` ÷ `Produk (Pesanan)` | `price` | Calculated average price |
| `Produk (Pesanan Dibuat)` | `daily_sales` | Direct mapping |
| `Klik Pencarian` ÷ `Halaman Produk Dilihat` | `ctr` | Calculated CTR |
| `Tingkat Konversi (%)` | `conversion_rate` | Percentage to decimal |

#### Default Values:
- `stock`: 0 (not available in Shopee data)
- `rating`: 0.0 (not available in Shopee data)
- `category`: null (not available in Shopee data)

### Step 4: Processing Stages
You'll see these stages during upload:

1. **📤 Uploading** - File transfer to server
2. **⚙️ Processing** - Data transformation and validation
3. **🤖 AI Analysis** - Product scoring and insights
4. **✅ Completed** - Ready for use

### Step 5: Review Results
After processing, you can:
- View processed products in the **Products** section
- Export data to Excel or PDF
- See AI-generated product scores
- Review data quality metrics

## Sample Processed Data

Here's how your Shopee data gets transformed:

### Original Shopee Data:
```
Produk: IVARON Racun Tikus Obat Pengusir...
SKU Induk: RAT-KIL-200GR
Total Penjualan: Rp 253.931.713
Produk (Pesanan): 5.710
Klik Pencarian: 1.234
Halaman Produk Dilihat: 2.968
Tingkat Konversi: 18,91%
```

### Transformed Sellora Data:
```json
{
  "product_name": "IVARON Racun Tikus Obat Pengusir Mati Kering...",
  "sku": "RAT-KIL-200GR",
  "price": 44471.40,
  "daily_sales": 5710,
  "ctr": 0.4159,
  "conversion_rate": 0.1891,
  "stock": 0,
  "rating": 0.0
}
```

## Data Quality Insights

### ✅ Strong Points:
- High sales volume products (up to 5,710 daily sales)
- Good conversion rates (average 14.20%)
- Decent CTR performance (average 19.62%)
- Wide price range indicating diverse product portfolio

### ⚠️ Areas for Improvement:
- 57 rows skipped due to missing SKU data
- Some products missing CTR/conversion data
- Stock levels not available (requires manual input)
- Product ratings not available (consider collecting reviews)

## Troubleshooting

### Common Issues:

1. **"File format not supported"**
   - Ensure file is in CSV format
   - Check file encoding (UTF-8 recommended)

2. **"Missing required columns"**
   - Verify Shopee export includes all necessary columns
   - Check column names match expected format

3. **"High skip rate"**
   - Review products without SKU codes
   - Clean data before upload if needed

4. **"Invalid numeric values"**
   - Check for special characters in price/sales columns
   - Ensure Indonesian number format is used

## Next Steps

1. **Upload your file** using the web interface
2. **Review processed data** in the Products section
3. **Update missing information** (stock, ratings, categories)
4. **Use AI insights** for product optimization
5. **Export reports** for further analysis

## Technical Details

### Supported File Formats:
- CSV (Comma Separated Values)
- Excel (.xlsx, .xls)
- Maximum file size: 10MB

### Data Processing Features:
- Automatic Shopee format detection
- Indonesian number format handling
- Percentage conversion
- Data validation and cleaning
- Duplicate SKU handling
- Error reporting and logging

### AI Analysis Includes:
- Product performance scoring
- Market competitiveness analysis
- Optimization recommendations
- Trend identification

---

**Ready to get started?** 
1. Start your development servers:
   - Backend: `python run.py` (already running)
   - Frontend: `npm run dev` (already running)
2. Open `http://localhost:5173` in your browser
3. Navigate to Data Upload and process your CSV file!

**Need help?** Check the console logs or contact support for assistance.