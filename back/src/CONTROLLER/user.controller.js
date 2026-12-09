const UserServices = require("../SERVICES/user.services");
const uploadMultipleFiles = require("../utils/fileUpload");

async function CREATE(req, res) {
  try {
    const data = req.body;
    const uploader = await uploadMultipleFiles(req.files);
    data.images = uploader.map((r) => r.secure_url);
    const result = await UserServices.create(data);

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      msg: `there is an error ${error}`,
    });
  }
}

async function GET(req, res) {
  try {
    const result = await UserServices.getUser();
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
  }
}

async function GETUSERBYID(req, res) {
  const { id } = req.params;
  const result = await UserServices.getUserbyId(id);

  res.status(200).json({
    result,
  });
}

async function UPDATEUSER(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;
    const user = await UserServices.updateUser(id, data);

    res.status(200).json({
      msg: "user is successfylly updated....",
      user,
    });
  } catch (error) {
    console.log(error);
  }
}

async function DELETE(req, res) {
  const { id } = req.params;
  const data = req.body;
  const result = await UserServices.deleteUser(id);

  res.status(200).json({
    msg: `user is successfylly deleted...${id}`,
  });
}

module.exports = { CREATE, GET, GETUSERBYID, UPDATEUSER, DELETE };
