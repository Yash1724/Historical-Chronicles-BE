import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { validationResult } from "express-validator";
import User from "../models/User";

const generateToken = (userId: string): string => {
  const jwtSecret = process.env.JWT_SECRET || "fallback-secret";
  return jwt.sign({ userId }, jwtSecret, { expiresIn: "7d" });
};

export const register = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, name, email, password, role, profileImage, bio, phone, location, website, contactNumber, birthdate, address } = req.body;
    console.log("🚀 ~ register ~ role:", role);

    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User with this email or username already exists",
      });
    }

    const user = new User({
      username,
      name,
      email,
      password,
      role: role || "user",
      status: 'pending', // All new registrations require admin approval
      profileImage: profileImage || '',
      bio: bio || '',
      phone: phone || '',
      location: location || '',
      website: website || '',
      contactNumber: contactNumber || '',
      birthdate: birthdate ? new Date(birthdate) : undefined,
      address: address || ''
    });

    await user.save();

    const token = generateToken(user._id);

    res.status(201).json({
      message: "Registration successful! Your account is pending admin approval.",
      user: {
        id: user._id,
        username: user.username,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        profileImage: user.profileImage,
        bio: user.bio,
        phone: user.phone,
        location: user.location,
        website: user.website,
        contactNumber: user.contactNumber,
        birthdate: user.birthdate,
        address: user.address,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error during registration" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Check if user account is approved
    if (user.status !== 'active') {
      let message = "Your account is not active.";
      if (user.status === 'pending') {
        message = "Your account is pending admin approval.";
      } else if (user.status === 'rejected') {
        message = `Your account has been rejected. ${user.rejectionReason || ''}`;
      } else if (user.status === 'inactive') {
        message = "Your account has been deactivated.";
      }
      return res.status(403).json({ message });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user._id);

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        profileImage: user.profileImage,
        bio: user.bio,
        phone: user.phone,
        location: user.location,
        website: user.website,
        contactNumber: user.contactNumber,
        birthdate: user.birthdate,
        address: user.address,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error during login" });
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    res.json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Profile error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
