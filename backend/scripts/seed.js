import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Student from '../models/Student.js';
import User from '../models/User.js';
import LectureSlot from '../models/LectureSlot.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sanjivani-erp');
    console.log('✅ Connected to MongoDB');

    // Clear existing data (optional - comment out if you want to keep existing data)
    // await Student.deleteMany({});
    // await User.deleteMany({});
    // await LectureSlot.deleteMany({});

    // Seed Lecture Slots
    await LectureSlot.initializeSlots();
    console.log('✅ Lecture slots initialized');

    // Seed Students
    const students = [
      {
        prn: '2125UMLF1031',
        name: 'Snehal Patange',
        department: 'Computer Engineering',
        year: '2025',
        division: 'A',
        parentName: 'Parent of Snehal Patange',
        parentMobile: '+917219297072',
        studentGmail: 'snehal.patange_25uml@sanjivani.edu.in',
        studentWhatsapp: '+917219297072',
        isActive: true,
      },
      {
        prn: '2125UMLM1015',
        name: 'Bhagwat Dhonde',
        department: 'Computer Engineering',
        year: '2025',
        division: 'A',
        parentName: 'Parent of Bhagwat Dhonde',
        parentMobile: '+919226763415',
        studentGmail: 'bhagwat.dhonde_25uml@sanjivani.edu.in',
        studentWhatsapp: '+919226763415',
        isActive: true,
      },
      {
        prn: '2125UMLM1063',
        name: 'Aditya Paithankar',
        department: 'Computer Engineering',
        year: '2025',
        division: 'A',
        parentName: 'Parent of Aditya Paithankar',
        parentMobile: '+919226877510',
        studentGmail: 'aditya.paithankar_25uml@sanjivani.edu.in',
        studentWhatsapp: '+919226877510',
        isActive: true,
      },
      {
        prn: '2125UMLF1024',
        name: 'Manas Shinde',
        department: 'Computer Engineering',
        year: '2025',
        division: 'A',
        parentName: 'Parent of Manas Shinde',
        parentMobile: '+919921633411',
        studentGmail: 'manas.shinde_25uml@sanjivani.edu.in',
        studentWhatsapp: '+919921633411',
        isActive: true,
      },
    ];

    for (const studentData of students) {
      const existing = await Student.findOne({ prn: studentData.prn });
      if (!existing) {
        await Student.create(studentData);
        console.log(`✅ Created student: ${studentData.name}`);
      } else {
        console.log(`⏭️  Student already exists: ${studentData.name}`);
      }
    }

    // Seed Users
    const users = [
      {
        email: 'teacher@sanjivani.edu.in',
        password: 'teacher123',
        role: 'TEACHER',
      },
      {
        email: 'admin@sanjivani.edu.in',
        password: 'admin123',
        role: 'ADMIN',
      },
    ];

    for (const userData of users) {
      const existing = await User.findOne({ email: userData.email });
      if (!existing) {
        await User.create(userData);
        console.log(`✅ Created user: ${userData.email} (${userData.role})`);
      } else {
        console.log(`⏭️  User already exists: ${userData.email}`);
      }
    }

    console.log('\n✅ Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedData();

