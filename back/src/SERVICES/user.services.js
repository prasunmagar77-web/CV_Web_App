const AuthModel = require("../MODULES/auth.modules");

async function create(data){
   const res = await AuthModel.create({...data});
   return res;
}


async function getUser() {
  const res = await AuthModel.find();
  return res;
}



async function getUserbyId(id) {
  const result = await AuthModel.findById(id);
  return result;
}



async function updateUser(id, data) {
  let res = await AuthModel.findByIdAndUpdate({ _id: id }, data, {
    returnDocument: "after",
  });
  return res;
}



async function deleteUser(id) {
  return await AuthModel.findByIdAndDelete(id);
}



module.exports = { create, getUser, getUserbyId, updateUser, deleteUser };
