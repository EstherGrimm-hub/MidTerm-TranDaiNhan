const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
    try {
        const { search, category } = req.query; 
        let query = {};
        if (category) query.category = category;
        if (search) query.name = { $regex: search, $options: 'i' }; 
        const products = await Product.find(query);
        res.status(200).json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Lỗi server khi lấy dữ liệu." });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "No product found." });
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: "Invalid ID or server error." });
    }
};

exports.createProduct = async (req, res) => {
    try {
        const product = new Product(req.body);
        const savedProduct = await product.save(); 
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(400).json({ message: "Error while adding product. Please check your data.", error: error.message });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true } 
        );
        
        if (!updatedProduct) return res.status(404).json({ message: "No product found." });
        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(400).json({ message: "Error while updating product.", error: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) return res.status(404).json({ message: "No product found." });
        res.status(200).json({ message: "Product deleted successfully." });
    } catch (error) {
        res.status(500).json({ message: "Error while deleting product." });
    }
};