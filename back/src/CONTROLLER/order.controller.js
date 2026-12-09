const OrderServices = require("../SERVICES/order.services");

const GETORDER = async (req, res) => {
  try {
    const result = await OrderServices.getAlloders();

    res.status(200).json({
      msg: "all oders are fetched",
      result,
    });
  } catch (error) {
    res.status(400).json({
      msg: `there is an error: ${error}`,
    });
  }
};

const GETORDERBYID = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await OrderServices.getorderbyid(id);
    res.status(200).json({
      msg: "user id is successfully fetched",
      result,
    });
  } catch (error) {
    res.status(400).json({
      msg: `there is an error: ${error}`,
    });
  }
};

const CREATEORDER = async (req, res) => {
  try {
    const data = req.body;
    const result = await OrderServices.createorder(data, req.user.id);

    res.status(200).json({
      msg: "order is successflly created ",
      result,
    });
  } catch (error) {
    res.status(400).json({
      msg: `there is an error ${error}`,
    });
  }
};

const UPDATEORDER = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const result = await OrderServices.updateorder(id, data);
    res.status(200).json({
      msg: "order is successfully updated...",
      result,
    });
  } catch (error) {
    res.status(400).json({
      msg: `there is an error ${error}`,
    });
  }
};

const DELETEORDER = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await OrderServices.deleteorder(id);

    res.status(200).json({
      msg: `order is successfully deleted ${id}`,
    });
  } catch (error) {
    res.status(400).json({
        msg:`${error}`
    })
  }
};

module.exports = {
  GETORDER,
  GETORDERBYID,
  CREATEORDER,
  UPDATEORDER,
  DELETEORDER,
};
