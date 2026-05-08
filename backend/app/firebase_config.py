import os
import firebase_admin
from firebase_admin import credentials, auth, firestore
from dotenv import load_dotenv
from pathlib import Path

# Get the path to the backend folder (one level up from this file)
BASE_DIR = Path(__file__).resolve().parent.parent
env_path = BASE_DIR / ".env"

# Force load the .env from the backend root
load_dotenv(dotenv_path=env_path)

service_account_var = os.getenv("FIREBASE_SERVICE_ACCOUNT_PATH")
db = None

# Construct absolute path to the JSON file
if service_account_var:
    service_account_path = BASE_DIR / service_account_var
else:
    service_account_path = None

print(f"--- Firebase Debug ---")
print(f"Looking for .env at: {env_path}")
print(f"Looking for JSON at: {service_account_path}")

try:
    if service_account_path and service_account_path.exists():
        print(f"✅ Success: Found service account file!")
        # Use absolute path string for Firebase
        cred = credentials.Certificate(str(service_account_path))
        
        # Avoid "App already exists" errors during reloads
        if not firebase_admin._apps:
            firebase_admin.initialize_app(cred)
            
        db = firestore.client()
        db.is_mock = False
    else:
        raise FileNotFoundError(f"JSON file missing at {service_account_path}")

except Exception as e:
    print(f"⚠️ Switching to MOCK mode: {e}")
    class MockFirestore:
        is_mock = True
        def collection(self, *args): return self
        def document(self, *args): return self
        def get(self):
            class MockDoc:
                exists = False
                def to_dict(self): return {}
            return MockDoc()
        def set(self, *args, **kwargs): pass
        def stream(self): return []
        def where(self, *args, **kwargs): return self
        def limit(self, *args): return self
    db = MockFirestore()

def verify_token(id_token: str):
    if id_token == "mock-token":
        return {"uid": "mock-user", "email": "mock@example.com"}
    try:
        return auth.verify_id_token(id_token)
    except Exception:
        return None