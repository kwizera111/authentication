const express = require("express");
const router = express.Router();
const passport = require("passport");
const path = require("path");
const { registerUser, dashboard } = require("../controllers/userController");


router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);

    if (!user) {
    "Login failed";
      return res.redirect("/login");
      
    }

    req.logIn(user, err => {
      if (err) return next(err);

      return res.redirect("/dashboard");
    });
  })(req, res, next);
});


router.get("/dashboard", dashboard);


router.post("/register", registerUser);
router.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/login.html"));
});
router.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/register.html"));
});

module.exports = router;
