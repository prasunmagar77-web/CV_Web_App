const AuthModels = require("../MODULES/auth.modules");
const bcrypt = require("bcrypt");

const login = async (data) => {
  const user = await AuthModels.findOne({ email: data.email });
  if (!user) {
    throw {
      msg: "user not found....!",
    };
  }
  const isPassword = await bcrypt.compare(data.password, user.password);

  if (!isPassword) {
    throw {
      msg: "invalid credintals",
    };
  }
  return {
    _id: user.id,
    name: user.name,
    email: user.email,
  };
};

const register = async (data) => {
  const passwordHashing = await bcrypt.hash(data.password, 10);
  const user = await AuthModels.create({
    name: data.name,
    email: data.email,
    password: passwordHashing,
  });

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    password: user.password
  }
};

module.exports = { login, register };
