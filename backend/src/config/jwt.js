const jwt = require("jsonwebtoken");

const SECRET_KEY = "SECRET_123"; // sau này cho vào .env

exports.generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    SECRET_KEY,
    { expiresIn: "1d" },
  );
};

exports.verifyToken = (token) => {
  return jwt.verify(token, SECRET_KEY);
};
