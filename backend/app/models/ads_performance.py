from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Enum, Text, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base import Base
import enum


class AdStatus(str, enum.Enum):
    ACTIVE = "Berjalan"
    ENDED = "Berakhir"
    PAUSED = "Dijeda"


class AdType(str, enum.Enum):
    PRODUCT_AD = "Iklan Produk"
    SHOP_AD = "Iklan Toko"


class BiddingMode(str, enum.Enum):
    GMV_MAX_ROAS = "GMV Max ROAS"
    MANUAL_BIDDING = "Bidding Manual"
    CPC_BIDDING = "CPC Bidding"


class AdsPerformance(Base):
    __tablename__ = "ads_performance"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    team_id = Column(Integer, ForeignKey("teams.id"), nullable=False)
    store_id = Column(Integer, ForeignKey("stores.id"), nullable=False)
    
    # Basic ad info
    ad_order = Column(Integer, nullable=False)  # Urutan
    ad_name = Column(String, nullable=False)  # Nama Iklan
    status = Column(Enum(AdStatus), nullable=False)  # Status
    ad_type = Column(Enum(AdType), nullable=False)  # Jenis Iklan
    product_code = Column(String, nullable=True)  # Kode Produk
    display_type = Column(String, nullable=True)  # Tampilan Iklan
    bidding_mode = Column(Enum(BiddingMode), nullable=True)  # Mode Bidding
    placement = Column(String, nullable=True)  # Penempatan Iklan
    
    # Date range
    start_date = Column(DateTime, nullable=True)  # Tanggal Mulai
    end_date = Column(DateTime, nullable=True)  # Tanggal Selesai
    
    # Performance metrics
    impressions = Column(Integer, default=0)  # Dilihat
    clicks = Column(Integer, default=0)  # Jumlah Klik
    click_rate = Column(Float, default=0.0)  # Persentase Klik
    conversions = Column(Integer, default=0)  # Konversi
    direct_conversions = Column(Integer, default=0)  # Konversi Langsung
    conversion_rate = Column(Float, default=0.0)  # Tingkat konversi
    direct_conversion_rate = Column(Float, default=0.0)  # Tingkat Konversi Langsung
    cost_per_conversion = Column(Float, default=0.0)  # Biaya per Konversi
    direct_cost_per_conversion = Column(Float, default=0.0)  # Biaya per Konversi Langsung
    
    # Sales metrics
    products_sold = Column(Integer, default=0)  # Produk Terjual
    direct_products_sold = Column(Integer, default=0)  # Terjual Langsung
    sales_revenue = Column(Float, default=0.0)  # Omzet Penjualan
    direct_sales_revenue = Column(Float, default=0.0)  # Penjualan Langsung (GMV Langsung)
    ad_cost = Column(Float, default=0.0)  # Biaya
    
    # Effectiveness metrics
    ad_effectiveness = Column(Float, default=0.0)  # Efektifitas Iklan
    direct_effectiveness = Column(Float, default=0.0)  # Efektivitas Langsung
    acos = Column(Float, default=0.0)  # Persentase Biaya Iklan terhadap Penjualan dari Iklan (ACOS)
    direct_acos = Column(Float, default=0.0)  # Persentase Biaya Iklan terhadap Penjualan dari Iklan Langsung (ACOS Langsung)
    
    # Product view metrics (optional fields)
    product_views = Column(Integer, nullable=True)  # Jumlah Produk Dilihat
    product_clicks = Column(Integer, nullable=True)  # Jumlah Klik Produk
    product_click_rate = Column(Float, nullable=True)  # Persentase Klik Produk
    
    # Data processing info
    upload_session_id = Column(Integer, ForeignKey("upload_sessions.id"), nullable=True)
    is_processed = Column(Boolean, default=False)
    raw_data = Column(Text, nullable=True)  # Store original CSV row as JSON
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    user = relationship("User", back_populates="ads_performance")
    team = relationship("Team", back_populates="ads_performance")
    store = relationship("Store", back_populates="ads_performance")
    upload_session = relationship("UploadSession", back_populates="ads_performance")