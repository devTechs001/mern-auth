const User = require('../models/User');
const jwt = require('jsonwebtoken');
const config = require('../database/config');

//@desc Register a new user
//@ route POST/api/auth/register
//@access public

exports.register = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        //check if user exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({
                success: false,
                message: 'User already exists',
            });
        }

        //create user
        const user = await User.create({ name, email, password });

        //generate token
        const token = jwt.sign({ id: user._id }, config.jwtSecret, {
            expiresIn: config.jwtExpiresIn,
        });

        res.status(201).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt,
            },
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || 'Server Error',
        });
    }

};

//@desc Login user
//@route POST api/auth/login
//@access public

exports.login = async (req, res, next) => {
    const { email, password } = req.body;

    try {
        //check for user

        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email',
            });
        }

        //check password
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid Password',
            });
        }

        //generate token
        const token = jwt.sign({ id: user._id }, config.jwtSecret, {
            expiresIn: config.jwtExpiresIn,
        });

        res.status(200).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt,
            }
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || 'Server Error',
        });
    }
}
