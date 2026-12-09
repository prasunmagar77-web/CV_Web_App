const ProductsServices = require("../SERVICES/products.services");
const uploadMultipleFiles = require("../utils/fileUpload");

async function CREATE(req, res) {
  try {
    const data = req.body;
    const uploader = await uploadMultipleFiles(req.files);
    data.images = uploader.map((r) => r.secure_url);
    const result = await ProductsServices.create(data);

    res.status(200).json({
      msg: "product is successfully created....",
      result,
    });
  } catch (error) {
    console.log(error);
  }
}

async function GETPRODUCTS(req, res) {
  try {
    const data = await ProductsServices.getProducts();

    res.status(200).json(data);
  } catch (error) {
    console.log(error);
  }
}

async function GETBYID(req, res) {
  try {
    const data = req.body;
    const { id } = req.params;
    const result = await ProductsServices.getProductsById(id, body);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      msg: `${error}`,
    });
  }
}

async function UPDATEPRODUCTS(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;
    const result = await ProductsServices.updatedProducts(id, data);
    res.status(200).json({
      msg: "user is successfully updated....",
      result
    });
  } catch (error) {
    res.status(400).json({
      msg: `there is an ${error}`,
    });
  }
}

async function DELETEPRODUCTS(req,res){
   try {
    const {id} = req.params;
   const result = await ProductsServices.deleteProducts(id);

   res.status(200).json({
    msg:`product is successfully deleted....${id}`
   });
   } catch (error) {
    res.status(400).json({
      msg:`there is an error: ${error}`
    })
   }
}

module.exports = { CREATE, GETPRODUCTS, GETBYID, UPDATEPRODUCTS, DELETEPRODUCTS };
