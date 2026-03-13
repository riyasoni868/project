let express = require("express");
let cors = require("cors");
let mongoose = require("mongoose");
let bcrypt = require("bcrypt");
let jwt = require("jsonwebtoken")
let app = express();
let  JWT_SECRET = ",NOJOIJ&@0i^^%@&(&&@($)"
let cookieParse =  require("cookie-parser")
app.use(cookieParse())

// app.use(cors(
//   { 
//     origin : "*" , 
//     credentials : true
//   }
// ));

app.use(cors({
  origin: "http://localhost:5173",  // frontend origin
  credentials: true                 // allow cookies
}));
app.use(express.json());

let contactSchema = mongoose.Schema({
  name: { type: String },
  lastName: { type: String },
  email: { type: String },
  sub: { type: String },
  msg: { type: String },
});
let Contacts = mongoose.model("contact", contactSchema);

app.post("/", async (req, res) => {
  let data = req.body;

  try {
    await Contacts.create(data);
    res.status(200).json({ msg: "data Save !" });
  } catch (error) {
    console.log(error);
  }
});

app.get("/api/viewcontact", async (req, res) => {
  try {
    let data = await Contacts.find();
    res.status(200).json({ data });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "server Error !" });
  }
});

app.get("/api/deleteContact/:id", async (req, res) => {
  let _id = req.params.id;
  try {
    await Contacts.findOneAndDelete(_id);
    res.status(200).json({ msg: "Contact Deleted ! " });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "server Error !" });
  }
});

// Blog Section code

let blogSchema = mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  imagePath: { type: String, required: true },
  postBy: { type: String, required: true },
  postOn: { type: Date, default: Date.now() },
});
let Blogs = mongoose.model("blog", blogSchema);

app.post("/api/addBlog", async (req, res) => {
  let data = req.body;
  try {
    await Blogs.create(data);
    res.status(200).json({ msg: "Add blog !" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error !" });
  }
});

app.get("/api/allBlog", async (req, res) => {
  try {
    let allBlog = await Blogs.find();
    res.status(200).json({ allBlog });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error !" });
  }
});

app.get("/api/deleteBlog/:id", async (req, res) => {
  let _id = req.params.id;
  try {
    await Blogs.findOneAndDelete(_id);
    res.status(200).json({ msg: " Blog Deleted !" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error !" });
  }
});

app.get("/api/getBlogById/:id", async (req, res) => {
  try {
    let _id = req.params.id;
    let data = await Blogs.findById(_id);
    res.status(200).json(data);
  } catch (error) {
    res.status(400).json({ msg: "Blog not found ! " });
    console.log(error);
  }
});


app.put("/api/updateBlog/:id", async (req, res) => {
  let _id = req.params.id;
  let data = req.body;
  try {
    let updateBlog = await Blogs.findByIdAndUpdate(_id, data, { new: true });
    if (updateBlog) {
      return res.status(200).json({ msg: "blog Update !" });
    }
  } catch (error) {
    res.status(500).json({ msg: "Server Error !" });
    console.log(error);
  }
});

let signSchema = mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: { type: String },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    require: true,
  },
});
let Sign = mongoose.model("sign", signSchema);

app.post("/api/sign", async (req, res) => {
  let data = req.body;
  try {
    let salt = await bcrypt.genSalt();
    let newPassword = await bcrypt.hash(data.password, salt);
    data.password = newPassword;
    let newUser = await Sign.create(data);
    if (newUser) res.status(200).json({ msg: "Account Created !" });
  } catch (error) {
    if (error.code == 11000) {
      return res.status(500).json({ msg: "Email All ready in Work  !" });
    }
    res.status(500).json({ msg: "Server Error !" });
  }
});

app.post("/api/login", async (req, res) => {
  let loginData = req.body;
 
  try {
    let find = await Sign.findOne({ email: loginData.email });
    if (!find) {
      return res.status(401).json({ msg: "User not Found !" });
    }

    let match = await bcrypt.compare(loginData.password, find.password);
    if (!match) {
      return res.status(401).json({ msg: "email or password not match !" });
    }

    let token =  jwt.sign({_id : find._id} , JWT_SECRET)
    console.log(token)
    res.cookie('itJWT' , token , {
      httpOnly : true ,
      maxAge : 24* 60* 60 * 1000
    })
   
    res.status(200).json({ msg: "user Login" , userID : find._id });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error !" });
  }
});

app.get("/api/checkToken" , (req ,res ) =>{
  let token =   req.cookies.itJWT
 
  
  if (!token) {
    return  res.status(400).json({msg : " invalid Token !"})
  }

  try{
    let data =   jwt.verify(token , JWT_SECRET)
    if(data){
      return  res.status(200).json({msg : " Token verify !"})
    }else{
      return  res.status(400).json({msg : " invalid Token !"})
    }
  }catch(error){
    console.log(error)
    res.status(500).json({ msg: "Server Error !" });
      }
})


app.get('/logout', async (req, res) => {
    const token = req.cookies.itJWT 
    if (token) {
        res.clearCookie('itJWT')
        res.status(202).json({msg : "ok"})
    }
    else {
        res.status(401).json({ error: 'you don not have any token to logout' })
    }
})



const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  gender: { type: String, required: true },
  motherName: { type: String },
  fatherName: { type: String },
  course: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  date: { type: String, required: true },
  timeSlot: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model("Booking", bookingSchema);
app.post("/api/bookings", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json({ success: true, message: "Booking saved!", data: booking });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});


app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE - Remove a booking
app.delete("api/bookings/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Booking deleted!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get("/api/bookings/count", async (req, res) => {
  try {
    const bookingCount = await Booking.countDocuments();
    const blogCount = await Blogs.countDocuments();
    const contactCount = await Contacts.countDocuments();

    res.json({ success: true, count :{bookingCount ,blogCount , contactCount}});
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
mongoose
  .connect("mongodb://127.0.0.1:27017/itWebsite")
  .then(() => {
    app.listen(4000, () => {
      console.log("server Start ", 4000);
    });
  })
  .catch((err) => {
    console.log(err);
  });
  app.delete("/api/bookings/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.json({ success: false });
  }
});



