// Insert demo services into MongoDB for MobFix
// Run `npm run seed-services` from the backend directory.

require('dotenv').config();
const mongoose = require('mongoose');
const Service = require('../models/Service');

const sampleServices = [
  {
    title: 'Screen Replacement',
    description: 'Replace cracked or shattered screens with OEM-quality parts.',
    price: 79,
    category: 'Screen',
    platform: 'All',
    estimatedTime: '45 minutes',
    warranty: '90 days',
    rating: 4.6,
    imageUrl: '/assets/images/screen-replacement.svg'
  },
  {
    title: 'Battery Replacement',
    description: 'Replace aged batteries to restore capacity and battery life.',
    price: 49,
    category: 'Battery',
    platform: 'All',
    estimatedTime: '30 minutes',
    warranty: '90 days',
    rating: 4.5,
    imageUrl: '/assets/images/battery-replacement.svg'
  },
  {
    title: 'Charging Port Repair',
    description: 'Fix loose or damaged charging ports so your device charges reliably.',
    price: 59,
    category: 'Charging',
    platform: 'All',
    estimatedTime: '40 minutes',
    warranty: '90 days',
    rating: 4.4,
    imageUrl: '/assets/images/charging-port-repair.svg'
  },
  {
    title: 'Water Damage Repair',
    description: 'Diagnostic and repair after liquid exposure (success varies).',
    price: 99,
    category: 'Other',
    platform: 'All',
    estimatedTime: '2 hours',
    warranty: '30 days',
    rating: 4.0,
    imageUrl: '/assets/images/water-damage-repair.svg'
  },
  {
    title: 'Camera Repair',
    description: 'Repair or replace faulty front/rear cameras for clear photos.',
    price: 69,
    category: 'Camera',
    platform: 'All',
    estimatedTime: '35 minutes',
    warranty: '90 days',
    rating: 4.3,
    imageUrl: '/assets/images/camera-repair.svg'
  },
  {
    title: 'Software Issues',
    description: 'OS reinstall, malware removal, and troubleshooting software bugs.',
    price: 39,
    category: 'Software',
    platform: 'All',
    estimatedTime: '1 hour',
    warranty: '30 days',
    rating: 4.2,
    imageUrl: '/assets/images/software-issues.svg'
  }
];

async function seed() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI must be set as an environment variable.');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB.');
    const created = [];
    for (const s of sampleServices) {
      const serviceName = s.title || s.serviceName;
      const exists = await Service.findOne({ serviceName }).exec();
      if (exists) {
        console.log('Already exists:', serviceName);
        continue;
      }
      // Map to backend Service schema
      const payload = {
        serviceName,
        description: s.description || '',
        price: s.price || 0,
        category: s.category,
        platform: s.platform,
        estimatedTime: s.estimatedTime,
        warranty: s.warranty,
        rating: s.rating,
        imageUrl: s.imageUrl,
      };
      const doc = new Service(payload);
      await doc.save();
      created.push(serviceName);
      console.log('Inserted:', serviceName);
    }
    console.log('Done. Inserted:', created.length);
  } catch (err) {
    console.error('Error seeding services:', err.message || err);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

seed();
