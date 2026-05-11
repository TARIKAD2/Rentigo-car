async function testFormData() {
  const FormData = require('form-data');
  const fetch = require('node-fetch'); // node fetch if needed? Actually in node 22 fetch is native, but FormData might be web API FormData
  
  try {
    const regRes = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Owner 6',
        email: 'testowner6@test.com',
        password: 'password123',
        role: 'owner'
      })
    });
    
    const regData = await regRes.json();
    const token = regData.token;

    // 2. Create car using FormData
    const formData = new FormData();
    formData.append('brand', 'Dacia');
    formData.append('model', 'Logan');
    formData.append('year', '2022');
    formData.append('pricePerDay', '350');
    formData.append('category', 'Economic');
    formData.append('fuelType', 'Gasoline');
    formData.append('transmission', 'Manual');
    formData.append('seats', '5');
    formData.append('image', 'https://images.unsplash.com/photo-1533473359');
    formData.append('location', 'Casablanca');

    const createRes = await fetch('http://localhost:5000/api/cars', {
      method: 'POST',
      headers: { 
        Authorization: `Bearer ${token}` 
      },
      body: formData // in node 22 native fetch, FormData is supported and auto-sets correct headers
    });

    const createdCar = await createRes.json();
    console.log('Car created via FormData:', createdCar);
  } catch (err) {
    console.error('Network Error:', err.message);
  }
}

testFormData();
