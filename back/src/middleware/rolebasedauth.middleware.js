const roleBasedAuth = (role) => (req, res, next) => {
  if (!req.user?.role) {
    return res.status(400).json({
      msg: "unauthorized",
    });
  }

  if (!req.user.role.includes(role)) {
    return res.status(400).json({
      msg: "access denied",
    });
  }
  next();
};

module.exports = roleBasedAuth;
