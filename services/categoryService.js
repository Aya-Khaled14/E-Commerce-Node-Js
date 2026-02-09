const { v4: uuidv4 } = require('uuid');
const sharp = require("sharp");

const asyncHandler = require("express-async-handler") 
const factory = require('./handlersFactory');
const Category = require("../models/categoryModel");
const { uploadSingleImage } = require("../middlewares/uploadImageMiddleware");


// @desc    Post category
// @route   Post/api/v1/categories
// @access  Private
//single file upload
exports.uploadCategoryImage = uploadSingleImage('image')

//resize image not save in individual middleware as multiple arguments take 
//image processing
exports.resizeImage = asyncHandler(async (req, res, next) => {
  const filename = `category-${uuidv4()}-${Date.now()}.jpeg`;

  if (req.file) {
    await sharp(req.file.buffer)
      .resize(600, 600)
      .toFormat('jpeg')
      .jpeg({ quality: 95 })
      .toFile(`uploads/categories/${filename}`);

    // Save image into our db
    req.body.image = filename;
  }

  next();
});


// @desc    Get list of categories
// @route   GET /api/v1/categories
// @access  Public
exports.getCategories = factory.getAll(Category);
// asyncHandler(async (req, res) => {
//     // Build query
//     const documentscount = await Category.countDocuments();  
//     const apiFeatures = new ApiFeatures(Category.find(), req.query)
//       .paginate(documentscount)
//       .filter()
//       .search()
//       .limitFields()
//       .sort();
//     // Execute query
//     const { mongooseQuery, paginationResult } = apiFeatures;
//     const categories = await mongooseQuery; 

//   res.status(200).json({ results: categories.length, paginationResult, data: categories });
// });

// @desc    Get specific category by id
// @route   GET /api/v1/categories/:id
// @access  public
exports.getCategory = factory.getOne(Category);
// asyncHandler(async (req, res, next) => {
//   const { id } = req.params;
//   const category = await Category.findById(id);

//   if (!category) {
//     // res.status(404).json({ msg: `No category for this id ${id}` });
//       return next(new ApiError(`No category for this id ${id}` ,404));

//   }
//   res.status(200).json({ data: category });
// });

// @desc    Create category
// @route   POST /api/v1/categories
// @access  Private/ admin-manager
exports.createCategory =  factory.createOne(Category);
// asyncHandler(async (req, res) => {
//   const {name} = req.body;
//   //async - await - asyncHandler to catch error
//   const category = await Category.create({ name, slug: slugify(name) });
//   res.status(201).json({ data: category });
//   //by promise
//   // CategoryModel.create({ name, slug: slugify(name) })
//   //   .then((category) => res.status(201).json({ data: category }))
//   //   .catch((err) => res.status(400).send(err));
// });

// @desc    update specific category
// @route   PUT /api/v1/categories/:id
// @access  Private / admin-manager
exports.updateCategory = factory.updateOne(Category);
// asyncHandler(async (req, res,next) => {
//   const { id } = req.params; // take from url /:id not query (&=5) this is query params
//   const { name } = req.body; // ths query params of id and name  is the same name of the object so {id} not id = id
//   const category = await Category.findOneAndUpdate(
//     { _id: id }, //filter => find it by why => {id in database = id will send in params}
//     { name, slug: slugify(name) }, //what will update it {name : name} and it is thw same name so {name} only enough
//     { new: true } //options=> retun category after update it if no it return it befr update it
//   );
//   if (!category) {
//     //error generated vy class ApiError then globalError middlware catch it to send it as json
//       return next(new ApiError(`No category for this id ${id}` ,404));
//   }
//   res.status(200).json({ data: category });
// });



// @desc    delete specific category
// @route   DELETE /api/v1/categories/:id
// @access  Private/ admin-manager
exports.deleteCategory = factory.deleteOne(Category);
// asyncHandler(async (req, res,next) => {
//   const { id } = req.params; // take from url /:id not query (&=5) this is query params
//   const category = await Category.findByIdAndDelete(id);
//   if (!category) {
//       return next(new ApiError(`No category for this id ${id}` ,404));
//   } 
//   res.status(204).json(`delete sucssfully`); //204 delete succufully
// });
