const asyncHandler = require('express-async-handler');
const { v4: uuidv4 } = require('uuid');
const sharp = require('sharp');

const { uploadMixOfImages } = require('../middlewares/uploadImageMiddleware');
const factory = require('./handlersFactory');
const Product = require('../models/productModel');

exports.uploadProductImages = uploadMixOfImages([
  {
    name: 'imageCover',
    maxCount: 1,
  },
  {
    name: 'images',
    maxCount: 5,
  },
]);

exports.resizeProductImages = asyncHandler(async (req, res, next) => {
  // console.log(req.files);
  //1- Image processing for imageCover
  if (req.files.imageCover) {
    const imageCoverFileName = `product-${uuidv4()}-${Date.now()}-cover.jpeg`;

    await sharp(req.files.imageCover[0].buffer)
      .resize(2000, 1333)
      .toFormat('jpeg')
      .jpeg({ quality: 95 })
      .toFile(`uploads/products/${imageCoverFileName}`);

    // Save image into our db
    req.body.imageCover = imageCoverFileName;
  }
  //2- Image processing for images
  if (req.files.images) {
    req.body.images = [];
    await Promise.all(
      req.files.images.map(async (img, index) => {
        const imageName = `product-${uuidv4()}-${Date.now()}-${index + 1}.jpeg`;

        await sharp(img.buffer)
          .resize(2000, 1333)
          .toFormat('jpeg')
          .jpeg({ quality: 95 })
          .toFile(`uploads/products/${imageName}`);

        // Save image into our db
        req.body.images.push(imageName);
      })
    );

    next();
  }
}); 

// @desc    Get list of products
// @route   GET /api/v1/products
// @access  Public
exports.getProducts = factory.getAll(Product, "Products");
// asyncHandler(async (req, res, next) => {
//   // Build query
//   const documentscount = await Product.countDocuments();
//   const apiFeatures = new ApiFeatures(Product.find(), req.query)
//     .paginate(documentscount)
//     .filter()
//     .search("Products")
//     .limitFields()
//     .sort();
//   // Execute query
//   const { mongooseQuery, paginationResult } = apiFeatures;
//   const products = await mongooseQuery;
//   res
//     .status(200)
//     .json({ results: products.length, paginationResult, data: products });
// });

// @desc    Get specific product by id
// @route   GET /api/v1/products/:id
// @access  public
exports.getProduct = factory.getOne(Product);
// asyncHandler(async (req, res, next) => {
//   const { id } = req.params;
//   const product = await Product.findById(id);

//   if (!product) {
//     return next(new ApiError(`No product for this id ${id}`, 404));
//   }
//   res.status(200).json({ data: product });
// });

// @desc    Create product
// @route   POST /api/v1/products
// @access  Private
exports.createProduct = factory.createOne(Product);
// asyncHandler(async (req, res) => {
//   req.body.slug = slugify(req.body.title);
//   const product = await Product.create(req.body);
//   res.status(201).json({ data: product });
// });

// @desc    update specific product
// @route   PUT /api/v1/products/:id
// @access  Private
exports.updateProduct = factory.updateOne(Product);
// asyncHandler(async (req, res, next) => {
//   const { id } = req.params;
//   if (req.body.title) {
//     req.body.slug = slugify(req.body.title);
//   }
//   const product = await Product.findOneAndUpdate({ _id: id }, req.body, {
//     new: true,
//   });

//   if (!product) {
//     return next(new ApiError(`No product for this id ${id}`, 404));
//   }
//   res.status(200).json({ data: product });
// });

// @desc    delete specific product
// @route   DELETE /api/v1/products/:id
// @access  Private
exports.deleteProduct = factory.deleteOne(Product);
// asyncHandler(async (req, res, next) => {
//   const { id } = req.params;
//   const product = await Product.findByIdAndDelete(id);
//   if (!product) {
//     return next(new ApiError(`No product for this id ${id}`, 404));
//   }
//   res.status(204).json(`delete sucssfully`);
// });
