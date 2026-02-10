// Edge case and error handling tests
import axios, { AxiosError } from 'axios';

const BASE_URL = 'http://localhost:5000';

async function testEdgeCases() {
  console.log('Testing Edge Cases and Error Handling...\n');
  let passed = 0;
  let failed = 0;

  // Test helper
  const test = async (name: string, fn: () => Promise<void>) => {
    try {
      await fn();
      console.log(`✓ ${name}`);
      passed++;
    } catch (error: any) {
      console.error(`✗ ${name}`);
      console.error(`  Error: ${error.message}\n`);
      failed++;
    }
  };

  // 1. Multiple keys in request (should fail)
  await test('Multiple keys rejection', async () => {
    try {
      await axios.post(`${BASE_URL}/bfhl`, { fibonacci: 5, prime: [2, 3] });
      throw new Error('Should have rejected multiple keys');
    } catch (error: any) {
      if (error.response?.status === 400 && !error.response?.data?.is_success) {
        return; // Expected
      }
      throw error;
    }
  });

  // 2. Empty request body
  await test('Empty request body', async () => {
    try {
      await axios.post(`${BASE_URL}/bfhl`, {});
      throw new Error('Should have rejected empty body');
    } catch (error: any) {
      if (error.response?.status === 400 && !error.response?.data?.is_success) {
        return;
      }
      throw error;
    }
  });

  // 3. Invalid key
  await test('Invalid operation key', async () => {
    try {
      await axios.post(`${BASE_URL}/bfhl`, { invalid: 5 });
      throw new Error('Should have rejected invalid key');
    } catch (error: any) {
      if (error.response?.status === 400 && !error.response?.data?.is_success) {
        return;
      }
      throw error;
    }
  });

  // 4. Fibonacci with negative number
  await test('Fibonacci with negative input', async () => {
    try {
      await axios.post(`${BASE_URL}/bfhl`, { fibonacci: -5 });
      throw new Error('Should reject negative Fibonacci');
    } catch (error: any) {
      if (error.response?.status === 400 && !error.response?.data?.is_success) {
        return; // Expected
      }
      throw error;
    }
  });

  // 5. Fibonacci with zero
  await test('Fibonacci with zero', async () => {
    const res = await axios.post(`${BASE_URL}/bfhl`, { fibonacci: 0 });
    if (!res.data.is_success || res.data.data.length !== 0) {
      throw new Error('Should return empty array for zero');
    }
  });

  // 6. Fibonacci with 1
  await test('Fibonacci with 1', async () => {
    const res = await axios.post(`${BASE_URL}/bfhl`, { fibonacci: 1 });
    if (!res.data.is_success || JSON.stringify(res.data.data) !== '[0]') {
      throw new Error('Should return [0] for 1');
    }
  });

  // 7. Prime with empty array
  await test('Prime with empty array', async () => {
    const res = await axios.post(`${BASE_URL}/bfhl`, { prime: [] });
    if (!res.data.is_success || res.data.data.length !== 0) {
      throw new Error('Should return empty array');
    }
  });

  // 8. Prime with negative numbers
  await test('Prime with negative numbers', async () => {
    const res = await axios.post(`${BASE_URL}/bfhl`, { prime: [-5, -2, 0, 1, 2] });
    if (!res.data.is_success || JSON.stringify(res.data.data) !== '[2]') {
      throw new Error('Should only return [2]');
    }
  });

  // 9. Prime with large numbers
  await test('Prime with large numbers', async () => {
    const res = await axios.post(`${BASE_URL}/bfhl`, { prime: [97, 100, 101] });
    if (!res.data.is_success || JSON.stringify(res.data.data) !== '[97,101]') {
      throw new Error('Should return [97, 101]');
    }
  });

  // 10. LCM with empty array (should fail validation)
  await test('LCM with empty array', async () => {
    try {
      await axios.post(`${BASE_URL}/bfhl`, { lcm: [] });
      throw new Error('Should have rejected empty array');
    } catch (error: any) {
      if (error.response?.status === 400 && !error.response?.data?.is_success) {
        return;
      }
      throw error;
    }
  });

  // 11. LCM with single number
  await test('LCM with single number', async () => {
    const res = await axios.post(`${BASE_URL}/bfhl`, { lcm: [42] });
    if (!res.data.is_success || res.data.data !== 42) {
      throw new Error('Should return the number itself');
    }
  });

  // 12. LCM with zeros (should fail validation - positive only)
  await test('LCM with zero', async () => {
    try {
      await axios.post(`${BASE_URL}/bfhl`, { lcm: [0, 5] });
      throw new Error('Should reject zero in LCM');
    } catch (error: any) {
      if (error.response?.status === 400 && !error.response?.data?.is_success) {
        return;
      }
      throw error;
    }
  });

  // 13. HCF with single number
  await test('HCF with single number', async () => {
    const res = await axios.post(`${BASE_URL}/bfhl`, { hcf: [42] });
    if (!res.data.is_success || res.data.data !== 42) {
      throw new Error('Should return the number itself');
    }
  });

  // 14. HCF with coprime numbers
  await test('HCF with coprime numbers', async () => {
    const res = await axios.post(`${BASE_URL}/bfhl`, { hcf: [13, 17] });
    if (!res.data.is_success || res.data.data !== 1) {
      throw new Error('Should return 1 for coprime numbers');
    }
  });

  // 15. AI with empty string (should fail validation)
  await test('AI with empty string', async () => {
    try {
      await axios.post(`${BASE_URL}/bfhl`, { AI: '' });
      throw new Error('Should reject empty string');
    } catch (error: any) {
      if (error.response?.status === 400 && !error.response?.data?.is_success) {
        return;
      }
      throw error;
    }
  });

  // 16. AI with unknown question
  await test('AI with unknown question', async () => {
    const res = await axios.post(`${BASE_URL}/bfhl`, { AI: 'Random unknown question?' });
    if (!res.data.is_success || typeof res.data.data !== 'string') {
      throw new Error('Should return a string response');
    }
  });

  // 17. Invalid HTTP method on /bfhl
  await test('GET on /bfhl (should be POST only)', async () => {
    try {
      await axios.get(`${BASE_URL}/bfhl`);
      throw new Error('Should reject GET method');
    } catch (error: any) {
      if (error.response?.status === 404) {
        return;
      }
      throw error;
    }
  });

  // 18. Invalid endpoint
  await test('Invalid endpoint 404', async () => {
    try {
      await axios.get(`${BASE_URL}/invalid`);
      throw new Error('Should return 404');
    } catch (error: any) {
      if (error.response?.status === 404 && !error.response?.data?.is_success) {
        return;
      }
      throw error;
    }
  });

  // 19. POST on /health (should work with GET)
  await test('POST on /health', async () => {
    try {
      await axios.post(`${BASE_URL}/health`);
      throw new Error('Should reject POST on health');
    } catch (error: any) {
      if (error.response?.status === 404) {
        return;
      }
      throw error;
    }
  });

  // 20. Response structure validation
  await test('Response structure consistency', async () => {
    const res = await axios.get(`${BASE_URL}/health`);
    if (!res.data.hasOwnProperty('is_success') || 
        !res.data.hasOwnProperty('official_email') ||
        res.data.is_success !== true) {
      throw new Error('Response structure invalid');
    }
  });

  // 21. Type validation - fibonacci with string
  await test('Fibonacci with string (type error)', async () => {
    try {
      await axios.post(`${BASE_URL}/bfhl`, { fibonacci: "seven" });
      throw new Error('Should reject string instead of number');
    } catch (error: any) {
      if (error.response?.status === 400 && !error.response?.data?.is_success) {
        return;
      }
      throw error;
    }
  });

  // 22. Type validation - prime with non-array
  await test('Prime with non-array', async () => {
    try {
      await axios.post(`${BASE_URL}/bfhl`, { prime: 5 });
      throw new Error('Should reject non-array');
    } catch (error: any) {
      if (error.response?.status === 400 && !error.response?.data?.is_success) {
        return;
      }
      throw error;
    }
  });

  // 23. Large Fibonacci number
  await test('Fibonacci with large number', async () => {
    const res = await axios.post(`${BASE_URL}/bfhl`, { fibonacci: 20 });
    if (!res.data.is_success || res.data.data.length !== 20) {
      throw new Error('Should handle large Fibonacci');
    }
  });

  console.log(`\n${'='.repeat(50)}`);
  console.log(`Results: ${passed} passed, ${failed} failed`);
  console.log(`${'='.repeat(50)}`);
  
  if (failed === 0) {
    console.log('✅ All edge case tests passed!');
  } else {
    console.log('❌ Some tests failed');
  }
}

testEdgeCases();
