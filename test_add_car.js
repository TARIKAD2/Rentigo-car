async function testCarCreate() {
  try {
    // 1. Register owner
    const regRes = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Owner 5',
        email: 'testowner5@test.com',
        password: 'password123',
        role: 'owner'
      })
    });
    
    if (!regRes.ok) {
        const error = await regRes.json();
        console.error('Registration error:', regRes.status, error);
        return;
    }

    const regData = await regRes.json();
    const token = regData.token;
    console.log('Token created successfully');

    // 2. Create car
    const carData = {
      brand: 'Dacia',
      model: 'Logan',
      year: 2022,
      pricePerDay: 350,
      category: 'Economic',
      fuelType: 'Gasoline',
      transmission: 'Manual',
      seats: 5,
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bd?q=80&w=800',
      description: 'Nice car',
      location: 'Casablanca',
      available: true
    };

    const createRes = await fetch('http://localhost:5000/api/cars', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify(carData)
    });

    if (!createRes.ok) {
        const error = await createRes.json();
        console.error('Car creation error:', createRes.status, error);
        return;
    }

    const createdCar = await createRes.json();
    console.log('Car created successfully:', createdCar);
  } catch (err) {
    console.error('Network Error:', err.message);
  }
}

testCarCreate();
