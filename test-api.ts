// Test file to verify API functionality
import axios from 'axios';

const BASE_URL = 'http://localhost:5000';

async function testAPIs() {
  console.log('Testing APIs...\n');

  try {
    // Test 1: Health Check
    console.log('1. Testing GET /health');
    const healthRes = await axios.get(`${BASE_URL}/health`);
    console.log('✓ Health check:', JSON.stringify(healthRes.data, null, 2));

    // Test 2: Fibonacci
    console.log('\n2. Testing POST /bfhl - Fibonacci');
    const fibRes = await axios.post(`${BASE_URL}/bfhl`, { fibonacci: 7 });
    console.log('✓ Fibonacci:', JSON.stringify(fibRes.data, null, 2));

    // Test 3: Prime
    console.log('\n3. Testing POST /bfhl - Prime');
    const primeRes = await axios.post(`${BASE_URL}/bfhl`, { prime: [2, 4, 7, 9, 11] });
    console.log('✓ Prime:', JSON.stringify(primeRes.data, null, 2));

    // Test 4: LCM
    console.log('\n4. Testing POST /bfhl - LCM');
    const lcmRes = await axios.post(`${BASE_URL}/bfhl`, { lcm: [12, 18, 24] });
    console.log('✓ LCM:', JSON.stringify(lcmRes.data, null, 2));

    // Test 5: HCF
    console.log('\n5. Testing POST /bfhl - HCF');
    const hcfRes = await axios.post(`${BASE_URL}/bfhl`, { hcf: [24, 36, 60] });
    console.log('✓ HCF:', JSON.stringify(hcfRes.data, null, 2));

    // Test 6: AI
    console.log('\n6. Testing POST /bfhl - AI');
    const aiRes = await axios.post(`${BASE_URL}/bfhl`, { AI: 'What is the capital city of Maharashtra?' });
    console.log('✓ AI:', JSON.stringify(aiRes.data, null, 2));

    console.log('\n✅ All tests passed!');
  } catch (error: any) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

testAPIs();
