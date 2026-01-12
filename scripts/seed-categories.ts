import connectToDatabase from '../lib/db';
import Category from '../lib/models/category';
import { categoryData } from '../lib/category-data';

const seedCategories = async () => {
  try {
    await connectToDatabase();
    console.log('Connected to DB');

    // Clear existing categories (optional, be careful in prod)
    // await Category.deleteMany({}); 

    for (const key in categoryData) {
      const cat = categoryData[key];
      const existing = await Category.findOne({ slug: cat.slug });
      
      if (!existing) {
        await Category.create(cat);
        console.log(`Created category: ${cat.title}`);
      } else {
        console.log(`Category exists: ${cat.title}`);
      }
    }

    console.log('All categories seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding categories:', error);
    process.exit(1);
  }
};

seedCategories();
