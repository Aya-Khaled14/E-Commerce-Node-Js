const { check, body } = require("express-validator");
const validatorMiddleware = require('../../middlewares/validatorMiddleware');
const productModel = require("../../models/productModel");

exports.addProductToWishlistValidator=[

    check('productId')
    .notEmpty()
    .withMessage('whislest must be belong to a product')
    .isMongoId()
    .withMessage('Invalid ID formate')
    .custom((productId) =>
      productModel.findById(productId).then((product) => {
        if (!product) {
          return Promise.reject(
            new Error(`No category for this id: ${productId}`)
          );
        }
      })
    ),
    validatorMiddleware,

]