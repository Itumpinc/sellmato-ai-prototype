import requests
import sys
import json
from datetime import datetime
import uuid

class SellMatoAPITester:
    def __init__(self, base_url="https://21d9f4f7-f6ae-416d-8f2d-b76f4cc1cc1e.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.token = None
        self.user_data = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_user_email = f"test_influencer_{datetime.now().strftime('%H%M%S')}@test.com"
        self.test_user_password = "TestPass123!"
        self.test_user_name = f"Test Influencer {datetime.now().strftime('%H%M%S')}"

    def log_test(self, name, success, details=""):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        if details and success:
            print(f"   Details: {details}")

    def make_request(self, method, endpoint, data=None, expected_status=200):
        """Make API request with proper headers"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'

        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            response_data = {}
            
            try:
                response_data = response.json()
            except:
                response_data = {"raw_response": response.text}

            return success, response.status_code, response_data

        except Exception as e:
            return False, 0, {"error": str(e)}

    def test_user_registration(self):
        """Test user registration for influencer"""
        print("\n🔍 Testing User Registration...")
        
        user_data = {
            "role": "influencer",
            "name": self.test_user_name,
            "email": self.test_user_email,
            "password": self.test_user_password
        }
        
        success, status_code, response = self.make_request('POST', 'auth/register', user_data, 200)
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            self.user_data = response['user']
            self.log_test("User Registration", True, f"User ID: {self.user_data['id']}, Bio Slug: {self.user_data.get('bio_slug', 'N/A')}")
            return True
        else:
            self.log_test("User Registration", False, f"Status: {status_code}, Response: {response}")
            return False

    def test_user_login(self):
        """Test user login"""
        print("\n🔍 Testing User Login...")
        
        login_data = {
            "email": self.test_user_email,
            "password": self.test_user_password
        }
        
        success, status_code, response = self.make_request('POST', 'auth/login', login_data, 200)
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            self.user_data = response['user']
            self.log_test("User Login", True, f"Token received, User: {self.user_data['name']}")
            return True
        else:
            self.log_test("User Login", False, f"Status: {status_code}, Response: {response}")
            return False

    def test_get_current_user(self):
        """Test getting current user info"""
        print("\n🔍 Testing Get Current User...")
        
        success, status_code, response = self.make_request('GET', 'auth/me', expected_status=200)
        
        if success and 'id' in response:
            self.log_test("Get Current User", True, f"User: {response['name']}, Role: {response['role']}")
            return True
        else:
            self.log_test("Get Current User", False, f"Status: {status_code}, Response: {response}")
            return False

    def test_get_products(self):
        """Test getting available products"""
        print("\n🔍 Testing Get Products...")
        
        success, status_code, response = self.make_request('GET', 'products', expected_status=200)
        
        if success and isinstance(response, list):
            self.log_test("Get Products", True, f"Found {len(response)} products")
            if len(response) > 0:
                print(f"   Sample product: {response[0].get('title', 'N/A')}")
            return response
        else:
            self.log_test("Get Products", False, f"Status: {status_code}, Response: {response}")
            return []

    def test_add_product_to_store(self, products):
        """Test adding a product to influencer store"""
        print("\n🔍 Testing Add Product to Store...")
        
        if not products:
            self.log_test("Add Product to Store", False, "No products available to add")
            return None
            
        # Use first product
        product = products[0]
        
        # Calculate valid sell price (base price + minimum markup)
        base_price = product['base_price']
        markup_min = product['markup_min']
        sell_price = base_price * (1 + markup_min + 0.1)  # Add 10% above minimum
        
        product_data = {
            "product_id": product['id'],
            "sell_price": sell_price,
            "is_visible": True
        }
        
        success, status_code, response = self.make_request('POST', 'influencer/products', product_data, 200)
        
        if success and 'id' in response:
            self.log_test("Add Product to Store", True, f"Product added with sell price: ${sell_price:.2f}")
            return response
        else:
            self.log_test("Add Product to Store", False, f"Status: {status_code}, Response: {response}")
            return None

    def test_get_influencer_products(self):
        """Test getting influencer's products"""
        print("\n🔍 Testing Get Influencer Products...")
        
        success, status_code, response = self.make_request('GET', 'influencer/products', expected_status=200)
        
        if success and isinstance(response, list):
            self.log_test("Get Influencer Products", True, f"Found {len(response)} products in store")
            return response
        else:
            self.log_test("Get Influencer Products", False, f"Status: {status_code}, Response: {response}")
            return []

    def test_get_influencer_dashboard(self):
        """Test getting influencer dashboard data"""
        print("\n🔍 Testing Get Influencer Dashboard...")
        
        success, status_code, response = self.make_request('GET', 'influencer/dashboard', expected_status=200)
        
        if success and 'metrics' in response:
            metrics = response['metrics']
            self.log_test("Get Influencer Dashboard", True, 
                         f"Products: {metrics['total_products']}, Sales: {metrics['total_sales']}, Earnings: ${metrics['total_earnings']}")
            return response
        else:
            self.log_test("Get Influencer Dashboard", False, f"Status: {status_code}, Response: {response}")
            return None

    def test_get_storefront(self):
        """Test getting public storefront"""
        print("\n🔍 Testing Get Storefront...")
        
        if not self.user_data or not self.user_data.get('bio_slug'):
            self.log_test("Get Storefront", False, "No bio_slug available")
            return None
            
        bio_slug = self.user_data['bio_slug']
        success, status_code, response = self.make_request('GET', f'storefront/{bio_slug}', expected_status=200)
        
        if success and 'influencer' in response and 'products' in response:
            products_count = len(response['products'])
            self.log_test("Get Storefront", True, f"Storefront loaded with {products_count} products")
            return response
        else:
            self.log_test("Get Storefront", False, f"Status: {status_code}, Response: {response}")
            return None

    def test_invalid_price_validation(self, products):
        """Test price validation with invalid prices"""
        print("\n🔍 Testing Price Validation...")
        
        if not products:
            self.log_test("Price Validation", False, "No products available for testing")
            return
            
        product = products[0]
        base_price = product['base_price']
        markup_min = product['markup_min']
        markup_max = product['markup_max']
        
        # Test price too low
        invalid_low_price = base_price * (1 + markup_min - 0.1)  # Below minimum
        
        product_data = {
            "product_id": product['id'] + "_test",  # Different ID to avoid duplicate error
            "sell_price": invalid_low_price,
            "is_visible": True
        }
        
        success, status_code, response = self.make_request('POST', 'influencer/products', product_data, 400)
        
        if status_code == 400:
            self.log_test("Price Validation (Low Price)", True, "Correctly rejected low price")
        else:
            self.log_test("Price Validation (Low Price)", False, f"Expected 400, got {status_code}")

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting SellMato API Tests...")
        print(f"Testing against: {self.base_url}")
        print("=" * 60)
        
        # Test registration
        if not self.test_user_registration():
            print("❌ Registration failed, stopping tests")
            return False
            
        # Test login (using same credentials)
        if not self.test_user_login():
            print("❌ Login failed, stopping tests")
            return False
            
        # Test getting current user
        if not self.test_get_current_user():
            print("❌ Get current user failed")
            
        # Test getting products
        products = self.test_get_products()
        
        # Test adding product to store
        added_product = self.test_add_product_to_store(products)
        
        # Test getting influencer products
        my_products = self.test_get_influencer_products()
        
        # Test dashboard
        dashboard_data = self.test_get_influencer_dashboard()
        
        # Test storefront
        storefront_data = self.test_get_storefront()
        
        # Test price validation
        self.test_invalid_price_validation(products)
        
        # Print summary
        print("\n" + "=" * 60)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return True
        else:
            print(f"⚠️  {self.tests_run - self.tests_passed} tests failed")
            return False

def main():
    tester = SellMatoAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())