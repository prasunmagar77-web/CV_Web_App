const orderModel = require("../MODULES/order.model");
const OrdersModel = require("../MODULES/order.model");
const crypto = require("crypto");

const getAlloders = async  () => {
  const res = await OrdersModel.find();
  return res;
}

const getorderbyid = async (id) => {
    const res = await OrdersModel.findById(id);
    return res;
};

const createorder = async (data,user) => {
    let orderNumber = crypto.randomUUID();
    let shippingAddress = user.address;
    if(data?.shippingAddress){
        shippingAddress = data.shippingAddress;
    }
    const res = await orderModel.create({...data, user: user.id, orderNumber});
    return res;

};

const updateorder = async (id,data) => {
    const res = await orderModel.findByIdAndUpdate({id},data,{
        returnDocument:"after",
        runValidators: true
    })
};

const deleteorder = async (id) => {
    const res = await orderModel.findByIdAndDelete(id);
    return res;
};

module.exports = {getAlloders, getorderbyid, createorder, updateorder, deleteorder}