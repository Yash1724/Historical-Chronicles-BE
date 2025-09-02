import { Request, Response } from "express";
import User from "../models/User";

// Get all pending user registrations
export const getPendingUsers = async (req: Request, res: Response) => {
  try {
    const pendingUsers = await User.find({ status: 'pending' })
      .select('-password')
      .sort({ createdAt: -1 });

    res.json({
      message: "Pending users retrieved successfully",
      users: pendingUsers,
    });
  } catch (error) {
    console.error("Get pending users error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all users with filtering
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const { status, role, page = 1, limit = 10 } = req.query;
    const filter: any = {};
    
    if (status) filter.status = status;
    if (role) filter.role = role;

    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(Number(limit) * 1)
      .skip((Number(page) - 1) * Number(limit));

    const total = await User.countDocuments(filter);

    res.json({
      message: "Users retrieved successfully",
      users,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error("Get all users error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Approve user registration
export const approveUser = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const adminUser = (req as any).user;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.status !== 'pending') {
      return res.status(400).json({ message: "User is not in pending status" });
    }

    user.status = 'active';
    user.approvedBy = adminUser._id;
    user.approvedAt = new Date();
    await user.save();

    res.json({
      message: "User approved successfully",
      user: {
        id: user._id,
        username: user.username,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    });
  } catch (error) {
    console.error("Approve user error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Reject user registration
export const rejectUser = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const { reason } = req.body;
    const adminUser = (req as any).user;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.status !== 'pending') {
      return res.status(400).json({ message: "User is not in pending status" });
    }

    user.status = 'rejected';
    user.rejectedBy = adminUser._id;
    user.rejectedAt = new Date();
    user.rejectionReason = reason || '';
    await user.save();

    res.json({
      message: "User rejected successfully",
      user: {
        id: user._id,
        username: user.username,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        rejectionReason: user.rejectionReason,
      },
    });
  } catch (error) {
    console.error("Reject user error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Deactivate user account
export const deactivateUser = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const adminUser = (req as any).user;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === 'admin') {
      return res.status(403).json({ message: "Cannot deactivate admin users" });
    }

    user.status = 'inactive';
    await user.save();

    res.json({
      message: "User deactivated successfully",
      user: {
        id: user._id,
        username: user.username,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    });
  } catch (error) {
    console.error("Deactivate user error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Reactivate user account
export const reactivateUser = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.status !== 'inactive') {
      return res.status(400).json({ message: "User is not inactive" });
    }

    user.status = 'active';
    await user.save();

    res.json({
      message: "User reactivated successfully",
      user: {
        id: user._id,
        username: user.username,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    });
  } catch (error) {
    console.error("Reactivate user error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// User self-deactivation
export const selfDeactivate = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;

    if (user.role === 'admin') {
      return res.status(403).json({ message: "Admin users cannot self-deactivate" });
    }

    user.status = 'inactive';
    await user.save();

    res.json({
      message: "Account deactivated successfully",
      user: {
        id: user._id,
        username: user.username,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    });
  } catch (error) {
    console.error("Self deactivate error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
