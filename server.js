const express = require("express");
const path = require("path");
const passport = require("passport");
const session = require("express-session");

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: "your key",
    resave: false,
    saveUninitialized: false
  })
);

app.use(passport.initialize());
app.use(passport.session());

const passportConfig = require("./config/passport");
passportConfig(passport);

const route = require("./routes/route");
app.use("/", route);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
