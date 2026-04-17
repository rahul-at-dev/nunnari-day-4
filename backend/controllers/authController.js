const jwt = require("jsonwebtoken");

const SECRET_KEY = "mysecretkey";

// Dummy user
const user = {
  id: 1,
  email: "rahul@gmail.com",
  password: "1234"
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  // Check credentials
  if (email === user.email && password === user.password) {

    const token = jwt.sign(
      { id: user.id, email: user.email },
      SECRET_KEY,
      { expiresIn: "1h" }
    );

    return res.json({ token });

  } else {
    return res.status(401).json({ message: "Invalid credentials" });
  }
};