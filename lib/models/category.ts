import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICategory extends Document {
  slug: string;
  title: string;
  description: string;
  bannerImage: string;
  subcategories: string[];
  skillTags: string[];
  ageRanges: string[];
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema: Schema<ICategory> = new Schema(
  {
    slug: {
      type: String,
      required: [true, 'Please provide a slug'],
      unique: true,
      trim: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
    },
    bannerImage: {
      type: String,
      default: '',
    },
    subcategories: {
      type: [String],
      default: [],
    },
    skillTags: {
      type: [String],
      default: [],
    },
    ageRanges: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

const Category: Model<ICategory> = mongoose.models.Category || mongoose.model<ICategory>('Category', CategorySchema);

export default Category;
