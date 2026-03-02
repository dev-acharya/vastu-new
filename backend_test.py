import requests
import sys
from datetime import datetime
import json

class VastuConsultantAPITester:
    def __init__(self, base_url="https://vastu-destiny-unlock.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_result(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            "test": name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        print(f"{'✅' if success else '❌'} {name} - {details}")

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers)

            success = response.status_code == expected_status
            
            try:
                response_data = response.json()
                details = f"Status: {response.status_code}, Response: {json.dumps(response_data, indent=2)}"
            except:
                details = f"Status: {response.status_code}, Response: {response.text[:200]}"

            self.log_result(name, success, details)
            return success, response_data if success else {}

        except Exception as e:
            error_details = f"Error: {str(e)}"
            self.log_result(name, False, error_details)
            return False, {}

    def test_api_root(self):
        """Test API root endpoint"""
        return self.run_test(
            "API Root Endpoint",
            "GET", 
            "/",
            200
        )

    def test_create_lead_valid(self):
        """Test creating a lead with valid data"""
        test_data = {
            "name": "Rajesh Sharma",
            "city": "Mumbai", 
            "property_type": "residential",
            "whatsapp": "9876543210",
            "message": "Need Vastu consultation for my new house"
        }
        
        return self.run_test(
            "Create Lead - Valid Data",
            "POST",
            "/leads",
            200,
            data=test_data
        )

    def test_create_lead_minimal(self):
        """Test creating a lead with minimal required data"""
        test_data = {
            "name": "Priya Gupta",
            "city": "Delhi",
            "property_type": "commercial", 
            "whatsapp": "9123456789"
        }
        
        return self.run_test(
            "Create Lead - Minimal Data",
            "POST",
            "/leads", 
            200,
            data=test_data
        )

    def test_create_lead_invalid_missing_fields(self):
        """Test creating a lead with missing required fields"""
        test_data = {
            "name": "John Doe",
            "city": "Chennai"
            # Missing property_type and whatsapp
        }
        
        success, _ = self.run_test(
            "Create Lead - Missing Fields",
            "POST",
            "/leads",
            422,  # FastAPI validation error
            data=test_data
        )
        return success

    def test_create_lead_invalid_short_name(self):
        """Test creating a lead with name too short"""
        test_data = {
            "name": "A",  # Too short
            "city": "Pune",
            "property_type": "plot",
            "whatsapp": "9988776655"
        }
        
        return self.run_test(
            "Create Lead - Short Name",
            "POST", 
            "/leads",
            422,
            data=test_data
        )

    def test_get_leads(self):
        """Test getting all leads"""
        return self.run_test(
            "Get All Leads",
            "GET",
            "/leads", 
            200
        )

    def test_get_leads_count(self):
        """Test getting leads count"""
        return self.run_test(
            "Get Leads Count",
            "GET",
            "/leads/count",
            200
        )

def main():
    print("🚀 Starting Vastu Consultant API Tests")
    print("=" * 50)
    
    # Initialize tester
    tester = VastuConsultantAPITester()

    # Run all tests
    print("\n📡 Testing API Connectivity...")
    tester.test_api_root()

    print("\n💾 Testing Lead Creation...")
    tester.test_create_lead_valid()
    tester.test_create_lead_minimal()
    
    print("\n❌ Testing Validation Errors...")
    tester.test_create_lead_invalid_missing_fields()
    tester.test_create_lead_invalid_short_name()

    print("\n📋 Testing Lead Retrieval...")
    tester.test_get_leads()
    tester.test_get_leads_count()

    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Final Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("💥 Some tests failed!")
        return 1

if __name__ == "__main__":
    sys.exit(main())