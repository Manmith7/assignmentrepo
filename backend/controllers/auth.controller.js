import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/auth.model.js';

const isValidEmail = (email) => /^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);


export const registerUser = async (req, res) => {
  try {
    const { name, dob, email, password } = req.body;

    if (!name || !dob || !email || !password)
      return res.status(400).json({ message: 'All fields are required' });
    if(!isValidEmail(email)){
        return res.status(400).json({ message: 'Invalid email format' });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      dob,
      email,
      password: hashedPassword,
    });

    await user.save();

    const payload = { id: user._id, email: user.email, name: user.name, dob: user.dob};
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({ token, user: payload });
  } catch (error) {
    console.error('Register Error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: 'Invalid credentials' });

    const payload = { id: user._id, email: user.email, name: user.name, dob: user.dob};
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(200).json({ token, user: payload });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
