const jwt = require("jsonwebtoken");

const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const envPassword = process.env.ADMIN_PASSWORD;

    if (!envEmail || !envPassword) {
      return res.status(500).json({
        message: "Admin credentials are not configured in backend .env",
      });
    }

    if (
      !email ||
      !password ||
      email.trim().toLowerCase() !== envEmail ||
      password !== envPassword
    ) {
      return res.status(401).json({ message: "Invalid Gmail or password" });
    }

    const token = jwt.sign(
      { email: envEmail, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      token,
      admin: { email: envEmail },
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error during login" });
  }
};

module.exports = { loginAdmin };