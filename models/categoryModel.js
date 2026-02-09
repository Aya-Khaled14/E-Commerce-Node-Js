const mongoose = require("mongoose");

//1- create Schema
const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Category required"],
    unique: [true,"category must be unique"],
    minlength: [3,"Too short category name"],
    maxlength: [32, "Too long category name"],
  },
  // any space put insted of it { - } ---> A and b = A-and-b
  //بديل للـ ID
  //ساعات مش عايزة تعرض الـ IDs للمستخدمين → يبقى الـ slug بديل كويس.
  slug: {
    type: String, 
    lowercase: true,  
   }, 
  image: String, 
},

{timestamps: true}); // timestamps-> add 2 filed in db document to this object --> created at and updated at


// set image URL
const setImageURL = (doc) => {
  if (doc.image) {
    const imageUrl = `${process.env.BASE_URL}/categories/${doc.image}`;
    doc.image = imageUrl;
  }
};
// findOne, findAll and update
categorySchema.post('init', (doc) => {
  setImageURL(doc);
});
// create
categorySchema.post('save', (doc) => {
  setImageURL(doc);
});



//2-create model--> convert sechema to model to make on it CRUD opreations
const CategoryModel = mongoose.model("Category", categorySchema);

module.exports = CategoryModel;