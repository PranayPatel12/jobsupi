// Seed script. Run with: node src/controllers/seedController.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const connectDB = require('../config/db');
const Role = require('../models/Role');
const Roadmap = require('../models/Roadmap');
const Job = require('../models/Job');

async function seed() {
  try {
    await connectDB();
    console.log('Seeding DB...');
    await Role.deleteMany({});
    await Roadmap.deleteMany({});
    await Job.deleteMany({});

    const roles = [
      {
        key: 'delivery_exec',
        title: 'Delivery Executive',
        requiredSkills: ['driving'],
        niceToHave: ['navigation', 'customer service'],
        minEducation: 'none',
        personality: ['independent'] ,
        description: 'Deliver packages using two-wheeler or four-wheeler.'
      },
      {
        key: 'warehouse_helper',
        title: 'Warehouse Helper',
        requiredSkills: ['lifting', 'basic inventory'],
        niceToHave: ['forklift'],
        minEducation: 'none',
        personality: ['organized'],
        description: 'Assist in warehouse operations.'
      },
      {
        key: 'sales_assoc',
        title: 'Sales Associate',
        requiredSkills: ['communication', 'sales'],
        niceToHave: ['negotiation'],
        minEducation: '10th',
        personality: ['outgoing'],
        description: 'Customer-facing sales role.'
      },
      {
        key: 'kitchen_staff',
        title: 'Kitchen Staff',
        requiredSkills: ['cooking', 'hygiene'],
        niceToHave: ['food prep'],
        minEducation: 'none',
        personality: ['team-player'],
        description: 'Assist in food preparation.'
      }
    ];

    for (const r of roles) await Role.create(r);

    const roadmaps = [
      {
        roleKey: 'delivery_exec',
        steps: [
          'Learn basic road safety rules',
          'Get a valid driving license',
          'Practice navigation with Google Maps/Waze',
          'Learn customer communication basics',
          'Register with delivery platforms'
        ]
      },
      {
        roleKey: 'warehouse_helper',
        steps: ['Understand packing & stacking basics', 'Learn inventory counting', 'Practice safe lifting techniques']
      },
      {
        roleKey: 'sales_assoc',
        steps: ['Learn product basics', 'Practice cold calling and pitching', 'Understand billing & POS basics']
      },
      {
        roleKey: 'kitchen_staff',
        steps: ['Food safety basics', 'Knife handling and prep', 'Basic cooking techniques']
      }
    ];

    for (const r of roadmaps) await Roadmap.create(r);

    const jobs = [
      { roleKey: 'delivery_exec', title: 'Delivery Exec - Zepto', company: 'Zepto', location: 'Hyderabad', salary: '18k + incentives', description: 'Two-wheeler delivery' },
      { roleKey: 'delivery_exec', title: 'Rider - Swiggy', company: 'Swiggy', location: 'Hyderabad', salary: '16k-20k', description: 'Food delivery' },
      { roleKey: 'warehouse_helper', title: 'Warehouse Helper', company: 'Flipkart', location: 'Bengaluru', salary: '12k-15k', description: 'Warehouse operations' },
      { roleKey: 'sales_assoc', title: 'Sales Associate', company: 'Local Retail', location: 'Hyderabad', salary: '12k-20k', description: 'In-store sales' },
      { roleKey: 'kitchen_staff', title: 'Kitchen Helper', company: 'Cloud Kitchen', location: 'Hyderabad', salary: '10k-14k', description: 'Food prep' }
    ];

    for (const j of jobs) await Job.create(j);

    console.log('Seed complete.');
    process.exit(0);
  } catch (err) {
    console.error('Seed error', err);
    process.exit(1);
  }
}

if (require.main === module) {
  seed();
}

module.exports = { seed };
