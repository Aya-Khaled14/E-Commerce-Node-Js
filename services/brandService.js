const { v4: uuidv4 } = require('uuid');
const sharp = require("sharp"); 
const asyncHandler = require("express-async-handler") 
const { uploadSingleImage } = require("../middlewares/uploadImageMiddleware");

const factory = require('./handlersFactory');
const Brand = require("../models/brandModel.js");


// @desc    Post category
// @route   Post/api/v1/categories
// @access  Private
//single file upload
exports.uploadBrandImage = uploadSingleImage('image')

//resize image not save in individual middleware as multiple arguments take 
//image processing
exports.resizeImage = asyncHandler (async(req, res, next) => {
  const filename = `brand-${uuidv4()}-${Date.now()}.jpeg`;

  await sharp(req.file.buffer)
    .resize(600, 600)
    .toFormat('jpeg')
    .jpeg({ quality: 90 })
    .toFile(`uploads/brands/${filename}`);

    //save image in body to save it in database
     req.body.image = filename;
  next();
});

// @desc    Get list of brands
// @route   GET /api/v1/brands
// @access  Public
exports.getBrands = factory.getAll(Brand);
// asyncHandler(async (req, res) => {
//     // Build query
//     const documentscount = await Brand.countDocuments();  
//     const apiFeatures = new ApiFeatures(Brand.find(), req.query)
//       .paginate(documentscount)
//       .filter()
//       .search()
//       .limitFields()
//       .sort();
//     // Execute query
//     const { mongooseQuery, paginationResult } = apiFeatures;
//     const brands = await mongooseQuery; 

//   res.status(200).json({ results: brands.length, paginationResult, data: brands });
// });

// @desc    Get specific brand by id
// @route   GET /api/v1/brands/:id
// @access  public
exports.getBrand = factory.getOne(Brand);
// asyncHandler(async (req, res, next) => {
//   const { id } = req.params;
//   const brand = await Brand.findById(id);

//   if (!brand) {
//     // res.status(404).json({ msg: `No brand for this id ${id}` });
//       return next(new ApiError(`No brand for this id ${id}` ,404));

//   }
//   res.status(200).json({ data: brand });
// });

// @desc    Create brand
// @route   POST /api/v1/brands
// @access  Private
exports.createBrand = factory.createOne(Brand);
// asyncHandler(async (req, res) => {
//   const {name} = req.body;
//   //async - await - asyncHandler to catch error
//   const brand = await Brand.create({ name, slug: slugify(name) });
//   res.status(201).json({ data: brand });
//   //by promise
//   // brandModel.create({ name, slug: slugify(name) })
//   //   .then((brand) => res.status(201).json({ data: brand }))
//   //   .catch((err) => res.status(400).send(err));
// });

// @desc    update specific brand
// @route   PUT /api/v1/brands /:id
// @access  Private
exports.updateBrand = factory.updateOne(Brand);

// asyncHandler(async (req, res,next) => {
//   const brand = await Brand.findByIdAndUpdate(
//     req.params.id, //filter => find it by why => {id in database = id will send in params}
//     req.body,
//     //in validator put it ==>//{ name, slug: slugify(name) }, //what will update it {name : name} and it is thw same name so {name} only enough
//     { new: true } //options=> retun brand after update it if no it return it befr update it
//   );
//   if (!brand) {
//     //error generated vy class ApiError then globalError middlware catch it to send it as json
//       return next(new ApiError(`No document for this id ${req.params.id}` ,404));
//   }
//   res.status(200).json({ data: brand });
// });

// @desc    delete specific  brand
// @route   DELETE /api/v1/brands/:id
// @access  Private
exports.deleteBrand = factory.deleteOne(Brand);
// asyncHandler(async (req, res,next) => {
//   const { id } = req.params; // take from url /:id not query (&=5) this is query params
//    const brand = await Brand.findByIdAndDelete(id);
//   if (!brand) {
//       return next(new ApiError(`No brand for this id ${id}` ,404));
//   } 
//   res.status(204).json(`delete sucssfully`); //204 delete succufully
// });
