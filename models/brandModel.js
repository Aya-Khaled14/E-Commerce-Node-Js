const mongoose = require("mongoose");

//1- create Schema
const brandSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Brand required"],
    unique: [true,"Brand must be unique"],
    minlength: [3,"Too short Brand name"],
    maxlength: [32, "Too long Brand name"],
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
//2-create model--> convert sechema to model to make on it CRUD opreations
// const BrandModel = mongoose.model("Brand", brandSchema);

// module.exports = BrandModel;

//to set image url when i get it from db
const setImageURL = (doc) => {//i need to set image name in db but in response i need url this image 
  if (doc.image) {//which in body (image )
    const imageUrl = `${process.env.BASE_URL}/brands/${doc.image}`;
    doc.image = imageUrl;
  }
};
// findOne, findAll and update
brandSchema.post('init', (doc) => {
  setImageURL(doc);
});

// create
brandSchema.post('save', (doc) => {
  setImageURL(doc);
});
module.exports = mongoose.model("Brand", brandSchema);

