const express = require("express");
const app = express();
app.use(express.json());
const PORT = 3045;
app.get("/",(req, res)=> {
    res.send("Welcome to my first product API")
})
let products = [
    {
        id: "Item1",
        name:"car",
        price: 3000000
    },
    {
        id: "Item2",
name: "phone",
price: 800000
    },
  {
        id: "Item3",
name: "laptop",
price: 5000000
    },
      {
        id: "Item4",
name: "mouse",
price: 15000
    }

]
app.get("/products", (req, res) => {
    res.json(products);
    
});
app.get("/products/:id",(req,res)=> {
    const product=products.find(
        product=> product.id === req.params.id
    );
    if(!product){
        return
        res.status(404).json({
            message: "product not found"
        });
    }
    res.json(product)
}
);
app.post("/products", (req, res)=> {
    const newProduct = req.body
    products.push(newProduct);
    res.status(201).json({
        message: "product created successfully",
        product: newProduct
    });
});

app.put("/products/:id",(req,res)=>{
    const product = products.find(
        product =>product.id === req.params.id
    );
    if(!product){
        return res.status(404).json({
            message:"product not found"
        });
    }
    product.name =req.body.name;
       product.price =req.body.price; 
       res.json({
        message: "product updated successfully",
        product: product
       });
});
app.delete("/products/:id",(req, res)=>{
    const productIndex =products.findIndex(
        product=> product.id===req.params.id
    );
    if (productIndex=== -1){
        return res.status(404).json({
            message: "product not found"
        });
    }
    products.splice(productIndex,1);
    res.json({
        message: "product deleted successfully"
    });
});
app.listen (PORT, () =>{
    console.log(`Server is running on port ${PORT}`);
});