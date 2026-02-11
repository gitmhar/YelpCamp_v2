const User = require("../models/users");
const jwt = require("jsonwebtoken");

module.exports.registration = async (req, res) => {
  try {
    const { email, username, password } = req.body;
    const user = new User({ email, username });
    const registeredUser = await User.register(user, password);

    const token = jwt.sign(
      {
        id: registeredUser._id,
        username: registeredUser.username,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    // Cookie!
    res.cookie("token", token, {
      httpOnly: true, // Prevents JavaScript from reading the cookie
      secure: process.env.NODE_ENV === "production", // Only sends over HTTPS in production
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax", // Helps prevent CSRF attacks
      maxAge: 7 * 24 * 60 * 60 * 1000, 
    });

    res.status(201).json({
      success: true,
      message: "Welcome to Yelp Camp!",
      token,
      user: {
        id: registeredUser._id,
        username: registeredUser.username,
        email: registeredUser.email,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid username or password" });
    }

    const valid = await user.authenticate(password);
    if (!valid) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid username or password" });
    }

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.cookie("token", token, {
      httpOnly: true, // Prevents JavaScript from reading the cookie
      secure: process.env.NODE_ENV === "production", // Only sends over HTTPS in production
      sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax", // Helps prevent CSRF attacks
      maxAge: 7 * 24 * 60 * 60 * 1000, 
    });

    res.status(200).json({
      success: true,
      message: `Welcome back, ${user.username}`,
      user: {
        id: user._id,
        username: user.username,
      },
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports.logout = (req, res, next) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Lax",
  });
  res.status(200).json({ success: true, message: "Logout successfully!" });
};
