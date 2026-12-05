const mongoose = require("mongoose");

const conn = mongoose.connect("mongodb://localhost:27017/Pharmacy")

if (conn) {
    console.log("Database connected ");
}
else{
    console.log("Database Cannot Connected");
}