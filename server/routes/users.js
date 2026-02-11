const express = require("express");
const rateLimit = require("express-rate-limit");
const router = express.Router();
const passport = require("passport");
const { registrationSchema, loginSchema } = require("../schemas/schemas");
const { validateUser, restoreUser } = require("../middleware/validation");
const auth = require("../controllers/auth");

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes cooldown
  max: 5, // Limit each IP to 5 login requests per 'window'
  message: {
    message: "Too many login attempts, please try again after 15 minutes",
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

router.post(
  "/registration",
  authLimiter,
  validateUser(registrationSchema),
  auth.registration,
);

router.get("/check-auth", restoreUser, (req, res) => {
  if (req.user) {
    return res.status(200).json({ success: true, user: req.user });
  }

  res.status(200).json({
    success: true,
    user: null,
  });
});

router.post(
  "/login",
  authLimiter,
  validateUser(loginSchema),
  passport.authenticate("local", { session: false }),
  auth.login,
);

router.post("/logout", auth.logout);

module.exports = router;
