import connectToDatabase from '../lib/db';
import User from '../lib/models/user';
import bcrypt from 'bcryptjs';

const seedAdmin = async () => {
  try {
    await connectToDatabase();
    console.log('Connected to DB');

    const adminEmail = 'admin@example.com';
    const adminPassword = 'adminpassword'; // Change this in production!

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      console.log('Admin user already exists');
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    const adminUser = await User.create({
      name: 'Admin User',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
      image: '',
      address: 'Admin HQ',
    });

    console.log('Admin user created successfully:', adminUser.email);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();
