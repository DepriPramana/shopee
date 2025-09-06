import asyncio
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from sqlalchemy.orm import sessionmaker
from sqlalchemy import create_engine
from app.services.upload_service import UploadService
from app.models.ads_performance import AdsPerformance
from app.models.upload import UploadSession, UploadStatus
from fastapi import UploadFile
import tempfile
import shutil

async def test_ads_upload():
    # Create database connection
    engine = create_engine('sqlite:///./sellora_dev.db')
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    db = SessionLocal()
    
    try:
        # Create upload service
        upload_service = UploadService(db)
        
        # Copy CSV file to temp location
        csv_path = '../Data+Keseluruhan+Iklan+Shopee-24_07_2025-24_08_2025.csv'
        temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.csv')
        shutil.copy2(csv_path, temp_file.name)
        
        # Create mock UploadFile
        with open(temp_file.name, 'rb') as f:
            file_content = f.read()
        
        class MockUploadFile:
            def __init__(self, filename, content):
                self.filename = filename
                self.content = content
                self.size = len(content)
            
            async def read(self):
                return self.content
        
        mock_file = MockUploadFile('test_ads.csv', file_content)
        
        # Upload the file
        result = await upload_service.upload_ads_performance_file(
            file=mock_file,
            user_id=1,
            store_id=1
        )
        
        print(f"Upload result: {result}")
        
        # Check how many records were inserted
        ads_count = db.query(AdsPerformance).count()
        print(f"Total ads performance records in database: {ads_count}")
        
        # Show first few records
        records = db.query(AdsPerformance).limit(5).all()
        for i, record in enumerate(records, 1):
            print(f"Record {i}: ad_order={record.ad_order}, ad_name={record.ad_name[:50]}..., status={record.status}")
        
        # Clean up
        os.unlink(temp_file.name)
        
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()
    finally:
        db.close()

if __name__ == "__main__":
    asyncio.run(test_ads_upload())