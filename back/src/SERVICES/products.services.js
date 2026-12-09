const ProductModel = require("../MODULES/products.modules");

async function create(data) {
  const res = await ProductModel.create({ ...data });
  return res;
}

async function getProducts() {
  const data = await ProductModel.find();
  return data;
}

async function getProductsById(id){
    const res = await ProductModel.findById(id);
    return  res;
}

async function updatedProducts(id,data){
   const res = await ProductModel.findByIdAndUpdate({id},data,{
   returnDocument:"after"
   });
   return res;
}

async function deleteProducts(id){
   const res = await ProductModel.findOneAndDelete(id);
   return res;
};

module.exports = { create, getProducts, getProductsById, updatedProducts, deleteProducts };