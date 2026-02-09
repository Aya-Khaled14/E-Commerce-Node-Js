//1- core modules in node js not need to install
const path = require("path"); 


//2- مكتبات installed by npm should install them first
//express → مكتبة بتسهّل إنشاء Web Server وRoutes.
const express = require("express");
//app = express() → بترجع Object بنبني عليه السيرفر
const morgan = require("morgan");
//dotenv → مكتبة بتخلينا نقرأ المتغيرات اللي في ملف config.env.
const dotenv = require("dotenv");

const cors = require("cors"); //مكتبة بتسمح لطلبات من دومينات مختلفة (Cross-Origin Resource Sharing). 

const compression = require("compression"); //مكتبة بتضغط الـ Responses لتقليل حجم البيانات المرسلة للعميل، مما يحسن سرعة التحميل.  

//3- files created by me
//ده بيقرأ القيم اللي في ملف config.env زي:
dotenv.config({ path: "config.env" });
const globalError = require("./middlewares/errorMiddlware");
const ApiError = require("./utils/apiError.js");
const dbconnection = require("./config/database");

// Routes
// const categoryRoute = require("./Routes/categoryRoute.js");
// const subCategoryRoute = require("./Routes/subCategoryRoute.js");
// const brandRoute = require("./Routes/brandRoute.js");
// const productRoute = require("./Routes/productRoute.js");
// const userRoute = require("./Routes/userRoute.js");
// const authRoute = require("./Routes/authRoute.js"); 
// const reviewRoute = require("./Routes/reviewRoute.js");
// const wishlistRoute = require("./Routes/wishlistRoute.js"); 
// const addressRoute = require("./Routes/addressRoute.js");
// const couponRoute = require("./Routes/couponRoute.js");

const mountRoutes = require("./Routes/index.js");

// start application
const app = express();
app.use(cors()); // Enable CORS for all routes
app.options(/.*/, cors()); // Enable pre-flight across-the-board


//connect to database
dbconnection();



//middlewares
// Middleware بيخلي السيرفر يفهم JSON body اللي جاي من Postman/Frontend.
app.use(express.json());

//to access image from browser by take end point 
//http://localhost:8000/categories/category-06230c88-99c5-42a3-8d58-d3f1e23005d2-1757630318490.jpeg
app.use(express.static(path.join(__dirname, 'uploads'))); // to access image statically

//logger(morgan)
//morgan: request logger : mean any request send should log through this middleware first
//with any request morgan print (type: state time_of_req)
if (process.env.NODE_ENV === "development") {
  //شغال بس لو NODE_ENV=development (يعني مش في production).
  app.use(morgan("dev")); //يطبع في الكونسول كل Request (النوع + المسار + الوقت).
  console.log(`node: ${process.env.NODE_ENV}`);
}

// mount = use Route
mountRoutes(app);
// app.use("/api/v1/categories", categoryRoute);
// app.use("/api/v1/subcategories", subCategoryRoute);
// app.use("/api/v1/brands", brandRoute);
// app.use('/api/v1/products', productRoute);
// app.use('/api/v1/users', userRoute);
// app.use('/api/v1/auth', authRoute); 
// app.use('/api/v1/reviews', reviewRoute); 
// app.use('/api/v1/wishlist', wishlistRoute);
// app.use('/api/v1/addresses', addressRoute); 
// app.use('/api/v1/coupons', couponRoute);

 

//any route unhandlled
app.use((req, res, next) => {
  // const err = new Error(`Can't find this route: ${req.originalUrl}`);
  // next(err);
  next(new ApiError(`can't find this route: ${req.originalUrl}`, 400));
});

//Global error hadling middlerware for expressss errors onlyyyyyyyyyyyyyyyyy
//need to pass errors to it
//by passing 4 parameters express understand that this is error handling middllerware
//this catch any error happen i (asynchandler) mean ruturn from express and return it as json not error code
//Global error handling middleware
app.use(globalError);

const PORT = process.env.PORT || 8000;
//return server
const server = app.listen(PORT, () => {
  console.log(`App Running on port ${PORT}`);
});


//handle rejections (async) outside express
// Listen for any unhandled promise rejections (not express)(as Db connection promise) in the app
process.on("unhandledRejection", (err) => {
  // Log the error details to the console
  console.error(`UnhandledRejection Errors: ${err.name} | ${err.message}`);
  server.close(() => { 
    console.error(`Shutting down ....`);
      // Exit the process with failure code (1)
  // This is done to avoid keeping the app running in an unstable state
    process.exit(1);
  });
});
