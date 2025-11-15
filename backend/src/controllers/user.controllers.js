import User from '../models/user.models.js';
import bcrypt from 'bcryptjs';

// ====================== SIGNUP ======================
export const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 8);

    // Create new user
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ message: 'Signup successful', userId: newUser._id });
  } catch (err) {
    res.status(500).json({ message: 'Error creating user' });
  }
};

// ====================== LOGIN ======================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Incorrect password' });
    }

    res.status(200).json({ 
      message: 'Login successful', 
      userId: user._id 
    });
  } catch (err) {
    res.status(500).json({ message: 'Error logging in' });
  }
};

// ====================== CHANGE PASSWORD ======================
export const changePassword = async (req, res) => {
  try {
    const { userId, oldPassword, newPassword } = req.body;

    // Find user by ID
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if old password is correct
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Old password is incorrect' });
    }

    // Validate new password
    if (!newPassword || newPassword.length < 1) {
      return res.status(400).json({ message: 'Password must be at least one character' });
    }

    // Hash and update new password
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedNewPassword;
    await user.save();

    res.status(200).json({ 
      success: true,
      message: 'Password changed successfully' 
    });
  } catch (err) {
    console.error('Password change error:', err);
    res.status(500).json({ 
      success: false,
      message: 'Error changing password',
      error: err.message 
    });
  }
};

// ====================== LOGOUT ======================
export const logout = (req, res) => {
  res.status(200).json({ message: 'Logged out successfully' });
};

// ====================== GET USER BY ID ======================
export const getUserById = async (req, res) => {
  try {
    const userId = req.params.id;

    // Find user by ID and select only username & email
    const user = await User.findById(userId).select('username email');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      username: user.username,
      email: user.email
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching user details' });
  }
};
