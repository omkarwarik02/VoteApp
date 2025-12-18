const { registerUser, loginUser } = require("../services/authService");

// Register
async function registerController(req, res) {
  try {
    const { Username, email, password } = req.body;
    const user = await registerUser(Username, email, password);

    return res.status(201).json({
      message: "User registered Successfully",
      user,
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// Login
async function loginController(req, res) {
  try {
    const { email, password } = req.body;
    const { user, token } = await loginUser(email, password);

    return res.status(200).json({
      message: "Login Successful",
      user,
      token,
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

module.exports = {
  registerController,
  loginController
};
