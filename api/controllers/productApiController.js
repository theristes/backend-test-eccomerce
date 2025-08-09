const Product = require('../models/productModel');
const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');
const ErrorHandler = require('../utils/errorHandler');

exports.getAllProducts = asyncErrorHandler(async (req, res, next) => {
    const filter = {};
  
    if (req.query.category) {
      filter.category = req.query.category;
    }
  
    const products = await Product.find(filter);
  
    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  });
  


exports.getProductById = asyncErrorHandler(async (req, res, next) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        return next(new ErrorHandler('Product not found', 404));
    }

    res.status(200).json({
        success: true,
        product
    });
});




exports.createProduct = asyncErrorHandler(async (req, res, next) => {
    const { name, price, category, description, cuttedPrice, brand, user } = req.body;

    // Basic validation
    if (!name || !price || !category) {
        return next(new ErrorHandler('Name, price, and category are required', 400));
    }

    // Handle images if provided, else set empty
    let imagesLink = [];
    if (req.body.images) {
        const images = Array.isArray(req.body.images) ? req.body.images : [req.body.images];
        for (let img of images) {
            // If already a URL, skip upload
            if (img.startsWith('http')) {
                imagesLink.push({ public_id: 'dummy_public_id', url: img });
            } else {
                const result = await cloudinary.v2.uploader.upload(img, { folder: "products" });
                imagesLink.push({ public_id: result.public_id, url: result.secure_url });
            }
        }
    }


    const productData = {
        name,
        price,
        category,
        description: description || "",
        cuttedPrice: cuttedPrice || price, // fallback
        brand: {
            name:  brand.name || "Default Brand",
            logo: brand.logo || {
                public_id: "dummy_brand_logo_id",
                url: "https://via.placeholder.com/150"
            }
        },
        images: imagesLink,
        user: user || "000000000000000000000000", // dummy ObjectId
        specifications: Array.isArray(req.body.specifications) ? req.body.specifications : []
    };


    const product = await Product.create(productData);

    res.status(201).json({
        success: true,
        product
    });
});
