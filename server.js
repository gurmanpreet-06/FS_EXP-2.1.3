const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect("mongodb://127.0.0.1:27017/ecommerceDB")
.then(async () => {

  console.log("MongoDB Connected");

  const product = new Product({
    name: "Premium Headphones",
    category: "Electronics",
    variants: [
      {
        sku: "HP-BL-001",
        color: "Black",
        price: 199.99,
        stock: 15
      },
      {
        sku: "HP-WH-001",
        color: "White",
        price: 209.99,
        stock: 8
      }
    ],
    reviews: [
      {
        userId: "65f4a8b7c1e6a8c1f4b8c7d1",
        rating: 5,
        comment: "Excellent sound quality"
      }
    ],
    avgRating: 5
  });

  await product.save();

  console.log("Product inserted");

})
.catch(err => console.log(err));