const User_DB = require("../model/User_model");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


// Register

const user_register = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const check_email = await User_DB.exists({ email });
        if (check_email) {
            return res.status(409).json({
                success: false,
                message: 'User with this email already exists',
            });
        };
        const hashedpassword = await bcrypt.hash(password, 12);
        const User_data = {
            username,
            email,
            password: hashedpassword,
        };
        const User = await User_DB.create(User_data);
        return res.status(201).json({
            success: true,
            message: 'Registered Successfully'
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Some error occured'
        });
    };
};


//Login 

const user_login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const checkUser = await User_DB.findOne({ email });
        if (!checkUser) {
            return res.status(404).json({
                success: false,
                message: "User doesn't exists! Please register first..",
            });
        };
        const check_pass = await bcrypt.compare(password, checkUser.password);
        if (!check_pass) {
            return res.status(401).json({
                success: false,
                message: "Incorrect password! Please try again..",
            });
        };
        const token = jwt.sign({ id: checkUser._id, role: checkUser.role, email: checkUser.email }, "CLIENT_SECRET_KEY", { expiresIn: '60m' });
        if (!token) {
            return res.status(500).json({
                success: false,
                message: "Some error occured",
            });
        };
        return res.cookie('token', token, { httpOnly: true, secure: false }).status(200).json({
            success: true,
            message: 'Logged in successfully',
            user: {
                email: checkUser.email,
                role: checkUser.role,
                id: checkUser._id
            }
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Some error occured'
        });
    };
};


// Logout 

const user_logout = (req, res) => {
    return res.clearCookie('token').status(200).json({
        success: true,
        message: "Logged Out successfull!",
    })
};


// auth middleware

const authMiddle = async (req, res, next) => {
    const token = req.cookies.token;
    console.log(token)
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorised User!!'
        });
    };
    try {
        const decoded = jwt.verify(token,"CLIENT_SECRET_KEY");
        req.user = decoded;
        next();
    } catch (error) {
        console.log(error);
        res.status(401).json({
            success: false,
            message: 'Unauthorised User!!'
        });
    }
};

module.exports = {
    user_register,
    user_login,
    user_logout,
    authMiddle
}