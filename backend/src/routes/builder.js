const express=require("express");

const router=express.Router();

const supabase=require("../supabase");



router.post("/",async(req,res)=>{


const result=
await supabase
.from("builder_builds")
.insert(req.body)
.select();



if(result.error)

return res.status(400)
.json(result.error);



res.json(result.data);


});


module.exports=router;