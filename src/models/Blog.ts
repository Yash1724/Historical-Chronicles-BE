import mongoose, { Schema, Document } from 'mongoose';

export interface IPhoto {
  id: string;
  url: string;
  caption?: string;
}

export interface IBlog extends Document {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: mongoose.Types.ObjectId;
  tags: string[];
  featuredImage?: string;
  images?: string[];
  gallery?: IPhoto[];
  status: 'draft' | 'published';
  author: mongoose.Types.ObjectId;
  publishedAt?: Date;
}

const BlogSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  excerpt: {
    type: String,
    required: true,
    maxlength: 300
  },
  category: {
    type: Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  featuredImage: {
    type: String
  },
  images: [{
    type: String
  }],
  gallery: [{
    id: {
      type: String,
      required: true
    },
    url: {
      type: String,
      required: true
    },
    caption: {
      type: String
    }
  }],
  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'draft'
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  publishedAt: {
    type: Date
  }
}, {
  timestamps: true
});

BlogSchema.pre<IBlog>('save', function(next) {
  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

export default mongoose.model<IBlog>('Blog', BlogSchema);
