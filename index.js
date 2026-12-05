const express = require("express");
const db = require("./connection");
const bodyparser = require("body-parser");
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt");
const cors = require("cors");
const UserModel = require("./Models/UserModel");
const MedicienModel = require("./Models/MedicineModel");
const AddcomplainModel = require("./Models/AddcomplainModel");
const SubmitorderModel = require("./Models/SubmitorderModel");

db
const app = express()
app.use(bodyparser.json())
app.use(cors())


app.get("/" , (req , res)=>{
    res.send("Dummy api called")
})

app.post("/login" , async (req, res)=>{
    try{
        const email = req.body.email;
        const password = req.body.password;
        const finduser = await UserModel.findOne({email : email});
        if (finduser){
            const comparepassword = await bcrypt.compare(password, finduser.password);
            if (comparepassword) {
                res.send({
                    massage : "User login",
                    roll : finduser.role
                })
            }
            else{
                res.send({
                    message : "Incorrect Password"
                })
            }
        }

        else{
            res.send({
                message : "User Not Found"
            })
        }
    }
    catch(err){
        res.send(err);
    }
})

app.post("/register" , async (req , res)=>{
    try{
        const password = req.body.password;
        const saltround = 10;
        const newpassword = await bcrypt.hash(password , saltround)
        const data = UserModel({
            name: req.body.name, 
            email: req.body.email, 
            contact: req.body.contact, 
            password: newpassword,
            role: req.body.role
        })
        await data.save();
        res.send("User Register Successfully")
    }
    catch(err){
        res.send(err);
    }
})

app.post("/add_medicien" , async(req , res)=>{
    try{
        const data = new MedicienModel(req.body);
        await data.save();
        res.send("Medicien Add Successfully")
    }
    catch(err){
        res.send(err)
    }
})

app.get("/view_medicien" , async(req , res)=>{
    try{
        const data = await MedicienModel.find()
        res.send(data)
    }
    catch(err){
        res.send(err);
    }
})

app.post("/register_complain" , async (req , res)=>{
    try{
        const data = new AddcomplainModel(req.body);
        await data.save();
        res.send("Your Complain Added Successfully")
    }
    catch(err){
        res.send(err);
    }
})

app.get("/view_complain" , async(req , res)=>{
    try{
        const data = await AddcomplainModel.find()
        res.send(data)
    }
    catch(err){
        res.send(err)
    };
})


app.post("/place_order", async (req, res) => {
    try {

        const {
            customerName,
            contactNumber,
            medicineName,
            email,
            quantity,
            price,
            address,
            city,
            paymentMethod,
            notes
        } = req.body;

        if (!customerName || !email || !contactNumber || !medicineName ||
            !quantity || price === undefined || !address || !city) {

            return res.status(400).send("Please fill all required fields");
        }

        const totalPrice = quantity * price;

        const data = new SubmitorderModel({

            customerName,
            contactNumber,
            medicineName,
            email,
            quantity,
            price,
            totalPrice,
            address,
            city,
            paymentMethod,
            notes

        });

        await data.save();

        res.send({
            message: "Your Order Placed Successfully",
            order: data
        });

    }
    catch (err) {
        res.status(500).send(err.message);
    }
});


app.get("/view_orders", async (req, res) => {
    try {

        const data = await SubmitorderModel.find();

        res.send(data);

    }
    catch (err) {
        res.send(err);
    }
});


app.post("/reply_complain", async (req, res) => {
    try {

        const { id, reply } = req.body;

        const data = await AddcomplainModel.findByIdAndUpdate(
            id,
            {
                reply: reply,
                replyDate: new Date(),
                complainStatus: "Replied"
            },
            { new: true }
        );

        if (!data) {
            return res.status(404).send("Complaint Not Found");
        }

        res.send("Reply Sent Successfully");

    }
    catch (err) {
        res.status(500).send(err.message);
    }
});

app.get("/view_reply_on_complain/:id", async (req, res) => {
    try {

        const data = await AddcomplainModel.findById(req.params.id);

        if (!data) {
            return res.status(404).send("Complaint Not Found");
        }

        res.send({
            customerName: data.customerName,
            complain: data.complain,
            reply: data.reply,
            complainStatus: data.complainStatus,
            replyDate: data.replyDate
        });

    }
    catch (err) {
        res.status(500).send(err.message);
    }
});



app.post("/search_product", async (req, res) => {
    try {

        const { search } = req.body;

        if (!search || !search.trim()) {
            return res.status(400).send("Please enter product name");
        }

        const data = await MedicienModel.find({
            name: {
                $regex: search.trim(),
                $options: "i"
            },
            
        });

        res.send(data);

    }
    catch (err) {
        res.status(500).send(err.message);
    }
});


app.listen(3050);