import productModel from '../models/productModels.js'
import { cloudinary} from '../config/cloudinary.js';

const addProduct = async (req, res) => {
  try {
    const { name, price, description, category } = req.body;
    let imageUrl = "";

    // Upload to Cloudinary if image file exists
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "image",
        folder: "menuItems", // optional folder
      });
      imageUrl = result.secure_url;
    } else {
      imageUrl = "https://via.placeholder.com/150"; // fallback
    }

    const productData = {
      name,
      description,
      category,
      price: Number(price),
      image: imageUrl,
      date: Date.now(),
    };

    const product = new productModel(productData);
    await product.save();

    res.json({ success: true, message: "✅ Product added successfully", product });
  } catch (error) {
    console.error("Add Product Error:", error);
    res.status(500).json({ success: false, message: "❌ Failed to add product", error: error.message });
  }
};

const listProducts = async (req,res) => {

    try{
        const products = await productModel.find({})
        res.json({ success:true, products})
    }catch (error){
        console.log(error)
        res.json({success:false, message: error.message})
    }
}

// backend route (controller)
 const removeProduct = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ success: false, message: "Product ID missing" });

    const product = await productModel.findById(id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    await productModel.findByIdAndDelete(id);
    res.json({ success: true, message: "🗑️ Product removed successfully" });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ success: false, message: "Server error: " + error.message });
  }
};


const singleProduct = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, product });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};


export { addProduct,listProducts,removeProduct,singleProduct}