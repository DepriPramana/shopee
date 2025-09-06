# Panduan Pemrosesan Data Shopee CSV

## Overview
File CSV `parentskudetail.20250701_20250731.csv` berisi data detail produk dari Shopee yang dapat diproses melalui sistem upload Sellora untuk analisis AI dan rekomendasi.

## Struktur Data CSV Shopee

### Kolom-kolom Utama:
1. **Kode Produk** - ID unik produk di Shopee
2. **Produk** - Nama lengkap produk
3. **SKU Induk** - Kode SKU produk
4. **Pengunjung Produk (Kunjungan)** - Jumlah pengunjung
5. **Halaman Produk Dilihat** - Page views
6. **Tingkat Konversi (Pesanan yang Dibuat)** - Conversion rate
7. **Produk (Pesanan Dibuat)** - Jumlah penjualan
8. **Total Penjualan (Pesanan Dibuat) (IDR)** - Revenue
9. **Klik Pencarian** - Search clicks (untuk CTR)

## Mapping ke Sistem Sellora

### Field Mapping:
```
Shoppe CSV Column → Sellora Field
─────────────────────────────────────
Produk → product_name
SKU Induk → sku
Total Penjualan (IDR) / Produk → price (calculated)
Produk (Pesanan Dibuat) → daily_sales
Klik Pencarian / Halaman Produk Dilihat → ctr (calculated)
Tingkat Konversi (Pesanan yang Dibuat) → conversion_rate
- → rating (default: 0, needs manual input)
- → stock (default: 0, needs manual input)
```

### Transformasi Data yang Diperlukan:

1. **CTR Calculation:**
   ```
   CTR = Klik Pencarian / Halaman Produk Dilihat
   ```

2. **Price Calculation:**
   ```
   Price = Total Penjualan (IDR) / Produk (Pesanan Dibuat)
   ```

3. **Conversion Rate:**
   - Hapus tanda % dan konversi ke desimal
   - Contoh: "18,91%" → 0.1891

4. **Currency Formatting:**
   - Hapus pemisah ribuan (titik)
   - Contoh: "253.931.713" → 253931713

## Proses Upload

### 1. Persiapan Data
- Bersihkan data dari karakter khusus
- Konversi format angka Indonesia ke format standar
- Handle missing values dengan default values

### 2. Validasi
- Pastikan semua field wajib terisi
- Validasi format data (angka, persentase)
- Check duplicate SKU

### 3. Transformasi
```python
# Contoh transformasi untuk satu baris data:
product_data = {
    'product_name': row['Produk'],
    'sku': row['SKU Induk'],
    'price': float(row['Total Penjualan (IDR)'].replace('.', '')) / int(row['Produk (Pesanan Dibuat)']),
    'daily_sales': int(row['Produk (Pesanan Dibuat)']),
    'ctr': float(row['Klik Pencarian']) / float(row['Halaman Produk Dilihat']),
    'conversion_rate': float(row['Tingkat Konversi (Pesanan yang Dibuat)'].replace('%', '').replace(',', '.')) / 100,
    'rating': 0.0,  # Default value
    'stock': 0      # Default value
}
```

## Implementasi dalam Backend

### 1. Update Upload Service
Tambahkan logic untuk mendeteksi format Shopee CSV dan melakukan transformasi otomatis:

```python
def process_shopee_csv(file_path: str) -> List[ProductCreate]:
    products = []
    with open(file_path, 'r', encoding='utf-8') as file:
        reader = csv.DictReader(file)
        for row in reader:
            if row['SKU Induk']:  # Skip rows without SKU
                product = transform_shopee_row(row)
                products.append(product)
    return products
```

### 2. Field Validation
- Validasi bahwa semua field numerik valid
- Handle edge cases (pembagian dengan nol, nilai negatif)
- Set default values untuk field yang kosong

### 3. AI Analysis Integration
Setelah upload, sistem akan:
- Menghitung AI score berdasarkan metrics yang tersedia
- Generate rekomendasi optimasi
- Membuat alert untuk produk dengan performa rendah

## Format Output yang Diharapkan

Setelah transformasi, data akan sesuai dengan schema ProductCreate:
```json
{
  "name": "IVARON Racun Tikus Obat Pengusir...",
  "sku": "RAT-KIL-200GR",
  "price": 44463.2,
  "stock": 0,
  "category": null,
  "ctr": 0.4159,
  "conversion_rate": 0.1891,
  "rating": 0.0,
  "review_count": 0,
  "daily_sales": 5710,
  "ads_cost": 0.0,
  "roas": 0.0,
  "shipping_speed": 7,
  "cancel_rate": 0.0
}
```

## Langkah-langkah Upload

1. **Persiapan File:**
   - Pastikan file dalam format CSV dengan encoding UTF-8
   - Maksimal ukuran file 10MB
   - Maksimal produk sesuai plan (Lite: 10, Intermediate: 50, Advanced: 100)

2. **Upload melalui Interface:**
   - Drag & drop file ke area upload
   - Atau klik untuk browse file
   - Sistem akan otomatis mendeteksi format Shopee

3. **Monitoring Progress:**
   - Upload progress akan ditampilkan real-time
   - Status: uploading → processing → analyzing → completed
   - Error handling untuk data yang tidak valid

4. **Review Results:**
   - Lihat summary produk yang berhasil diproses
   - Check AI analysis results
   - Review rekomendasi yang dihasilkan

## Troubleshooting

### Common Issues:
1. **Format angka tidak valid** - Pastikan menggunakan format Indonesia (koma untuk desimal)
2. **Missing SKU** - Baris tanpa SKU akan di-skip
3. **File terlalu besar** - Split file atau filter data yang diperlukan
4. **Encoding error** - Pastikan file dalam UTF-8

### Error Messages:
- "Format file tidak didukung" - Gunakan CSV atau Excel
- "Ukuran file terlalu besar" - Maksimal 10MB
- "Data tidak valid" - Check format angka dan field wajib
- "Limit produk terlampaui" - Sesuaikan dengan plan subscription