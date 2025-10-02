const express=require('express');
const router=express.Router(); //mini instance of express
const Product=require('../models/Product');


//to show all the products


// router.get("/", async (req, res) => {
//     let products = await Product.find({});
//     res.render("products/index", { products });
// });

router.get('/products',async(req,res)=>{
    let products = await Product.find({});



    res.render('products/index',{products });
})

//to show the form for new product
router.get('/products/new',(req,res)=>{
    res.render('products/new');
});

//to create a new product
router.post('/products',async(req,res)=>{
    //res.redirect('/products');
    //console.log(req.body);
    let {name,price,desc,img}=req.body; 
    await Product.create({name,price,desc,img});
     res.redirect('/products');
})//destructuring the req.body object
    // let product=new Product({
    //     name:name, 
    //     price:price,
    //     desc:desc,
    //     img:img 
    // });

//to show a particular product
router.get('/products/:id',async(req,res)=>{
    let {id}=req.params;
    let foundProduct =await Product.findById(id);
    res.render('products/show',{foundProduct});
});

//to show the form to edit a particular product
router.get('/products/:id/edit',async(req,res)=>{
    let {id}=req.params;
    let foundProduct =await Product.findById(id);
    res.render('products/edit',{foundProduct});
});

//to update a particular product
router.patch('/products/:id',async(req,res)=>{
    let {id}=req.params;
    let {name,price,desc,img}=req.body; 
    await Product.findByIdAndUpdate(id,{name,price,desc,img});
    res.redirect(`/products/${id}`);
});

//to delete a particular product
router.delete('/products/:id',async(req,res)=>{
    let {id}=req.params;
    await Product.findByIdAndDelete(id);
    res.redirect('/products');
});
module.exports=router;



 