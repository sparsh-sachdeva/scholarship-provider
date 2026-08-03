const {user,scholarship} = require('../models/models.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');

async function registerUser(req, res) {
    try{
        if(!req.body.name || !req.body.email || !req.body.password){
            return res.status(400).json({ message: 'Please include all fields' });
        }
        const newUser = await user.create({
            name: req.body.name,
            email: req.body.email,
            password: await bcrypt.hash(req.body.password, 10),
            role: 'user'
        });
        res.status(201).json({ message: `User ${newUser.name} registered successfully` });
    }
    catch(error){
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
}

async function loginUser(req, res) {
    try {
        const User = await user.findOne({ email: req.body.email });
        if (!User) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const isMatch = await bcrypt.compare(req.body.password, User.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }
        const refreshToken = generateRefreshToken(User);
        const accessToken = generateAccessToken(User);
        User.refreshToken = refreshToken;
        await User.save({ validateBeforeSave: false });
        const options = {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
        };
        return res
        .status(200)
        .cookie('refreshToken', refreshToken, options)
        .cookie('accessToken', accessToken, options)
        .json({ message: 'Logged in successfully', accessToken, refreshToken });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function getProfile(req, res) {
    try {
        const User = await user.findById(req.user.id);
        if (!User) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.status(200).json({ User });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function getAdminDetails(req, res) {
    try {
        const adminUser = await user.findById(req.user.id).select('-password -refreshToken');
        if (!adminUser) {
            return res.status(404).json({ message: 'Admin not found' });
        }
        return res.status(200).json({ admin: adminUser });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function getAllUsers(req, res) {
    try {
        const users = await user.find().select('-password -refreshToken').sort({ name: 1 });
        return res.status(200).json({ users });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function refreshAccessToken(req, res) {
    const { refreshToken } = req.body || req.cookies;
    if (!refreshToken) {
        return res.status(401).json({ message: 'No refresh token provided' });
    }
    try {
        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
        const User = await user.findById(decoded.id);
        if (!User || User.refreshToken !== refreshToken) {
            return res.status(403).json({ message: 'Invalid refresh token' });
        }
        const newAccessToken = generateAccessToken(User);

        return res
        .status(200)
        .cookie('accessToken', newAccessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
        })
        .json({ accessToken: newAccessToken });
    } catch (error) {
        console.error(error);
        return res.status(403).json({ message: 'Invalid refresh token' });
    }
}

async function logoutUser(req, res) {
    try {
        const User = await user.findById(req.user.id);
        if (!User) {
            return res.status(404).json({ message: 'User not found' });
        }
        User.refreshToken = null;
        await User.save({ validateBeforeSave: false });
        res.clearCookie('refreshToken');
        res.clearCookie('accessToken');
        return res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function promoteUserToAdmin(req, res) {
    try {
        const User = await user.findById(req.params.id);
        if (!User) {
            return res.status(404).json({ message: 'User not found' });
        }
        User.role = 'admin';
        await User.save({ validateBeforeSave: false });
        return res.status(200).json({ message: `User ${User.name} promoted to admin` });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

async function demoteAdminToUser(req, res) {
    try {
        const User = await user.findById(req.params.id);
        if (!User) {
            return res.status(404).json({ message: 'User not found' });
        }
        User.role = 'user';
        await User.save({ validateBeforeSave: false });
        return res.status(200).json({ message: `Admin ${User.name} demoted to user` });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
}

function generateAccessToken(user) {
    return jwt.sign({ id: user._id, role: user.role }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });
}
function generateRefreshToken(user) {
    return jwt.sign({ id: user._id, role: user.role }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
}

module.exports = { registerUser, loginUser, getProfile, getAdminDetails, getAllUsers, refreshAccessToken, logoutUser, promoteUserToAdmin, demoteAdminToUser };
