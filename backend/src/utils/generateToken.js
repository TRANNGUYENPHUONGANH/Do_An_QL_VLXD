const jwt = require("jsonwebtoken");
const jwtConfig = require("../config/jwt");

module.exports = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, jwtConfig.secret, {
    expiresIn: jwtConfig.expiresIn,
  });
};
