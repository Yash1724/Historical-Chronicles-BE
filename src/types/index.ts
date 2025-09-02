export interface User {
  _id?: string;
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'editor';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Category {
  _id?: string;
  name: string;
  slug: string;
  description?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Blog {
  _id?: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: string | Category;
  tags: string[];
  featuredImage?: string;
  images?: string[];
  status: 'draft' | 'published';
  author: string | User;
  publishedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

import { Request } from 'express';

export interface AuthRequest extends Request {
  user?: User;
}
