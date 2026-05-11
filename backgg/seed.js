const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Car = require('./models/Car');
const User = require('./models/User');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Car.deleteMany();
    await User.deleteMany();

    // Create Admin
    const admin = await User.create({
      name: 'Super Admin',
      email: 'admin@rentigo.com',
      password: 'adminpassword123',
      role: 'admin'
    });

    // Create Regular User
    const user = await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: 'password123',
      role: 'user'
    });

    // Create Owner
    const owner = await User.create({
      name: 'Car Owner',
      email: 'owner@rentigo.com',
      password: 'ownerpassword123',
      role: 'owner'
    });

    const MOCK_CARS = [
      {
        owner: owner._id,
        brand: 'Mercedes-Benz',
        model: 'C200',
        year: 2023,
        pricePerDay: 450,
        category: 'Luxury',
        fuelType: 'Diesel',
        transmission: 'Auto',
        seats: 5,
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800',
        description: 'Découvrez le luxe et le confort avec cette élégante Mercedes-Benz C200.',
        location: 'Casablanca',
        available: true
      },
      {
        owner: owner._id,
        brand: 'Dacia',
        model: 'Logan',
        year: 2022,
        pricePerDay: 180,
        category: 'Economy',
        fuelType: 'Essence',
        transmission: 'Manuelle',
        seats: 5,
        image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
        description: 'Fiable et économique, la Dacia Logan est parfaite pour vos déplacements quotidiens.',
        location: 'Marrakech',
        available: true
      },
      {
        owner: owner._id,
        brand: 'Volkswagen',
        model: 'Golf 8',
        year: 2023,
        pricePerDay: 320,
        category: 'Compact',
        fuelType: 'Diesel',
        transmission: 'Auto',
        seats: 5,
        image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
        description: 'La Volkswagen Golf 8 est une référence dans sa catégorie.',
        location: 'Fès',
        available: true
      }
    ];

    await Car.insertMany(MOCK_CARS);

    console.log('Admin Account: admin@rentigo.com / adminpassword123');
    console.log('Owner Account: owner@rentigo.com / ownerpassword123');
    console.log('User Account: user@example.com / password123');
    console.log('Data Imported successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
