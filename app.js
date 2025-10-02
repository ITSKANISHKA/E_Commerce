const express=require("express");
const path=require("path");
const app=express();
const mongoose=require('mongoose');
const seedDB=require("./seed");
const productRoutes=require('./routes/product');
const ejsMate=require('ejs-mate');
const reviewRoutes=require('./routes/review');

app.use(express.urlencoded({extended:true})); 
app.use(express.json());

const methodOverride=require('method-override');







mongoose.connect('mongodb://127.0.0.1:27017/shopping')
.then(()=>{
    console.log("Connected to MongoDB");
})
.catch((err)=>{
    console.log("Error connecting to MongoDB")
    console.log(err);
})



//seeding database
// seedDB();
app.use(methodOverride('_method')); // also before routes
app.use(productRoutes);


// app.use('/',productRoutes);

// app.use(productRoutes);  //so her incoming request will go to product routes

app.engine('ejs',ejsMate);
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"./views")); //views folder

app.use(express.static(path.join(__dirname,"public")));
// app.use(express.urlencoded({extended:true})); //to parse the body of the request
// app.use(methodOverride('_method')); //to use put and delete methods in forms


// app.use((req, res, next) => {
//   console.log(req.method, req.url);
//   next();
// });
// const productRoutes = require('./route/product'); 
// app.use(productRoutes);


// app.use('/reviews',reviewRoutes);
app.use(reviewRoutes);




app.listen(8080,(req,res)=>{
    console.log("Server started at 8080");
})