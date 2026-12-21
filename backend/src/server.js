require("dotenv").config();

const express=require("express");
const cors=require("cors");


const app=express();


app.use(cors());

app.use(express.json());


const supabase=require("./supabase");
const {createAuthRoutes}=require("./routes/auth");
const bookings=require("./routes/bookings");
const builder=require("./routes/builder");


app.use("/api/auth",createAuthRoutes({supabase}));

app.use("/api/bookings",bookings);

app.use("/api/builder",builder);



app.get("/",(req,res)=>{

res.send("KTM Backend Running");

});


app.listen(5500,()=>{

console.log(
"Server running on port 5500"
);

});