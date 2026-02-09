const factory = require('./handlersFactory');
const SubCategory = require("../models/subCategoryModel");

exports.setCategoryIdToBody = (req, res, next) => {
  // Nested route
  if (!req.body.category) req.body.category = req.params.categoryId;
  next();
};

// Nested route
// GET /api/v1/categories/:categoryId/subcategories
exports.createFilterObj = (req, res, next) => {
  let filterObject = {};
  if (req.params.categoryId) filterObject = { category: req.params.categoryId };
  req.filterObj = filterObject;
  next();
};

// @desc    Get list of subcategories
// @route   GET /api/v1/subcategories
// @access  Public
exports.getSubCategories = factory.getAll(SubCategory);
//  asyncHandler(async (req, res) => {
//   // Build query
//   const documentscount = await SubCategory.countDocuments();  
//   const apiFeatures = new ApiFeatures(SubCategory.find(), req.query)
//     .paginate(documentscount)
//     .filter()
//     .search()
//     .limitFields()
//     .sort();
//   // Execute query
//   const { mongooseQuery, paginationResult } = apiFeatures;
//   const subCategories = await mongooseQuery;
//   res
//     .status(200)
//     .json({ results: subCategories.length, paginationResult, data: subCategories });
// });

// @desc    Get specific subcategory by id
// @route   GET /api/v1/subCategories/:id
// @access  public
exports.getSubCategory = factory.getOne(SubCategory);
// asyncHandler(async (req, res, next) => {
//   const { id } = req.params;
//   const subCategory = await SubCategory.findById(id)
// //   .populate({
// //     path: "category",
// //     select: "name -_id",
// //   });
//   if (!SubCategory) {
//     // res.status(404).json({ msg: `No category for this id ${id}` });
//     return next(new ApiError(`No subCategory for this id ${id}`, 404));
//   }
//   res.status(200).json({ data: subCategory });
// });


// @desc    Create subCategory
// @route   POST  /api/v1/subcategories
// @access  Private
exports.createSubCategory =  factory.createOne(SubCategory);
//  asyncHandler(async (req, res) => {
//   // Nested route
//   if (!req.body.category) req.body.category = req.params.categoryId;
//   const { name, category } = req.body;
//   const subCategory = await SubCategory.create({
//     name,
//     slug: slugify(name),
//     category,
//   });
//   res.status(201).json({ data: subCategory });
// });


// @desc    Update specific subcategory
// @route   PUT /api/v1/subcategories/:id
// @access  Private
exports.updateSubCategory = factory.updateOne(SubCategory);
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


// @desc    Delete specific subCategory
// @route   DELETE /api/v1/subcategories/:id
// @access  Private
exports.deleteSubCategory = factory.deleteOne(SubCategory);
// asyncHandler(async (req, res, next) => {
//   const { id } = req.params;
//   const subCategory = await SubCategory.findByIdAndDelete(id);

//   if (!subCategory) {
//     return next(new ApiError(`No subcategory for this id ${id}`, 404));
//   }
//   res.status(204).send();
// });
