import { Request, Response } from 'express';
import Favorite from '../models/Favorite';
import Blog from '../models/Blog';
import { AuthRequest } from '../middleware/auth';

export const addToFavorites = async (req: AuthRequest, res: Response) => {
  try {
    const { blogId } = req.body;
    const userId = req.user!._id;

    // Check if blog exists
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    // Check if already favorited
    const existingFavorite = await Favorite.findOne({
      user: userId,
      blog: blogId
    });

    if (existingFavorite) {
      return res.status(400).json({ message: 'Blog already in favorites' });
    }

    const favorite = new Favorite({
      user: userId,
      blog: blogId
    });

    await favorite.save();

    res.status(201).json({
      message: 'Blog added to favorites',
      favorite
    });
  } catch (error) {
    console.error('Add to favorites error:', error);
    res.status(500).json({ message: 'Server error while adding to favorites' });
  }
};

export const removeFromFavorites = async (req: AuthRequest, res: Response) => {
  try {
    const { blogId } = req.params;
    const userId = req.user!._id;

    const favorite = await Favorite.findOneAndDelete({
      user: userId,
      blog: blogId
    });

    if (!favorite) {
      return res.status(404).json({ message: 'Favorite not found' });
    }

    res.json({ message: 'Blog removed from favorites' });
  } catch (error) {
    console.error('Remove from favorites error:', error);
    res.status(500).json({ message: 'Server error while removing from favorites' });
  }
};

export const getUserFavorites = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!._id;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const skip = (page - 1) * limit;

    const favorites = await Favorite.find({ user: userId })
      .populate({
        path: 'blog',
        populate: [
          { path: 'category', select: 'name slug' },
          { path: 'author', select: 'username' }
        ]
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Favorite.countDocuments({ user: userId });

    const blogs = favorites.map(fav => fav.blog).filter(blog => blog !== null);

    res.json({
      blogs,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalFavorites: total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({ message: 'Server error while fetching favorites' });
  }
};

export const checkFavoriteStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { blogId } = req.params;
    const userId = req.user!._id;

    const favorite = await Favorite.findOne({
      user: userId,
      blog: blogId
    });

    res.json({ isFavorite: !!favorite });
  } catch (error) {
    console.error('Check favorite status error:', error);
    res.status(500).json({ message: 'Server error while checking favorite status' });
  }
};

export const getFavoriteStats = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!._id;
    
    const totalFavorites = await Favorite.countDocuments({ user: userId });
    
    res.json({ totalFavorites });
  } catch (error) {
    console.error('Get favorite stats error:', error);
    res.status(500).json({ message: 'Server error while fetching favorite stats' });
  }
};
