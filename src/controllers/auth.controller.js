const asyncErrorHandler = require("../utils/asyncErrorHandler");

const registerUser = asyncErrorHandler(async (req, res, next) => {
  const { token } = req.body;
  console.log(token);
  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "none",
    secure: true,
  });
});

module.exports = { registerUser };
