async function testOwnerCRUD() {
  const FormData = require('form-data');
  // Built-in fetch will be used if available in node 22, 
  // but for reliable FormData with files, let's just test JSON for update,
  // and we've verified FormData already in `test_form.js`, we can also test standard data.

  try {
    console.log('--- STARTING CRUD TEST ---');

    // 1. Create User
    const regRes = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'CRUD Tester',
        email: `crudtester_${Date.now()}@test.com`,
        password: 'password123',
        role: 'owner'
      })
    });
    
    if (!regRes.ok) {
        console.error('Registration failed:', await regRes.json());
        return;
    }
    const { token } = await regRes.json();
    console.log('✅ Registered owner successfully.');

    // 2. CREATE Car
    console.log('\nTesting CREATE Car...');
    const carData = {
      brand: 'Peugeot',
      model: '208',
      year: 2021,
      pricePerDay: 400,
      category: 'Citadine',
      fuelType: 'Diesel',
      transmission: 'Manual',
      seats: 5,
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2',
      location: 'Rabat',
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
        throw new Error(`Create failed: ${await createRes.text()}`);
    }
    const createdCar = await createRes.json();
    const carId = createdCar.data._id;
    console.log(`✅ Car Created successfully! ID: ${carId}`);

    // 3. READ Cars (Owner endpoint)
    console.log('\nTesting READ Cars (Owner)...');
    const readRes = await fetch('http://localhost:5000/api/owner/cars', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const readData = await readRes.json();
    if (readData.data.some(c => c._id === carId)) {
        console.log(`✅ Successfully read owner cars. Count: ${readData.count}`);
    } else {
        throw new Error('Newly created car not found in owner cars list.');
    }

    // 4. UPDATE Car
    console.log('\nTesting UPDATE Car...');
    const updateRes = await fetch(`http://localhost:5000/api/cars/${carId}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify({ pricePerDay: 450, available: false })
    });
    
    if (!updateRes.ok) throw new Error(`Update failed: ${await updateRes.text()}`);
    const updatedCar = await updateRes.json();
    if (updatedCar.data.pricePerDay === 450 && updatedCar.data.available === false) {
        console.log('✅ Car updated successfully!');
    } else {
        throw new Error('Car updated, but values did not change.');
    }

    // 5. DELETE Car
    console.log('\nTesting DELETE Car...');
    const deleteRes = await fetch(`http://localhost:5000/api/cars/${carId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    
    if (!deleteRes.ok) throw new Error(`Delete failed: ${await deleteRes.text()}`);
    console.log('✅ Car deleted successfully!');

    // Verify deletion
    const verifyRes = await fetch('http://localhost:5000/api/owner/cars', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const verifyData = await verifyRes.json();
    if (!verifyData.data.some(c => c._id === carId)) {
        console.log('\n🎉 ALL CRUD OPERATIONS PASSED SUCCESSFULLY! 🎉');
    } else {
        throw new Error('Deleted car still exists in database!');
    }

  } catch (err) {
    console.error(`\n❌ ERROR: ${err.message}`);
  }
}

testOwnerCRUD();
