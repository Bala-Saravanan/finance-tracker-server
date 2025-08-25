const express = require("express");
const { registerUser } = require("../controllers/auth.controller");

const router = express.Router();

router.post("/signup", registerUser);
// router.post("/login", loginUser);
// router.post("/logout", logoutUser);

module.exports = router;
