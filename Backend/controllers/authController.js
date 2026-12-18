import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

// Shape of the user object sent to the frontend (never includes the password)
const userPayload = (user, withToken = false) => {
  const data = {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt
  };
  if (withToken) data.token = generateToken(user._id);
  return data;
};

// @route POST /api/auth/register  (public)
export const registerUser = async (req, res, next) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (name.length < 2) {
      res.status(400);
      throw new Error('Name must be at least 2 characters');
    }
    if (!EMAIL_REGEX.test(email)) {
      res.status(400);
      throw new Error('Please enter a valid email address');
    }
    if (password.length < 6) {
      res.status(400);
      throw new Error('Password must be at least 6 characters');
    }

    if (await User.findOne({ email })) {
      res.status(400);
      throw new Error('An account with this email already exists');
    }

    // Role is always "user" here. Admins are created by the seeder only.
    const user = await User.create({ name, email, password });

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: userPayload(user, true)
    });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/auth/login  (public)
export const loginUser = async (req, res, next) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!email || !password) {
      res.status(400);
      throw new Error('Please provide email and password');
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      res.status(401);
      throw new Error('Invalid email or password');
    }

    res.json({ success: true, message: 'Login successful', data: userPayload(user, true) });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/auth/me  (private)
export const getMe = async (req, res, next) => {
  try {
    res.json({ success: true, data: userPayload(req.user) });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/auth/me  (private) - update name and optionally the password
export const updateMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('+password');
    const { name, currentPassword, newPassword } = req.body;

    if (name !== undefined) {
      const cleanName = String(name).trim();
      if (cleanName.length < 2) {
        res.status(400);
        throw new Error('Name must be at least 2 characters');
      }
      user.name = cleanName;
    }

    if (newPassword) {
      if (String(newPassword).length < 6) {
        res.status(400);
        throw new Error('New password must be at least 6 characters');
      }
      if (!currentPassword || !(await user.comparePassword(String(currentPassword)))) {
        res.status(400);
        throw new Error('Current password is incorrect');
      }
      user.password = String(newPassword);
    }

    await user.save();
    res.json({ success: true, message: 'Profile updated', data: userPayload(user) });
  } catch (error) {
    next(error);
  }
};
