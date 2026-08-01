const express =require ("express");
const app= express();
const path=require("path");
const mongoose=require("mongoose");
const chat=require("./models/chat.js");
const methodOverride=require("method-override");
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
main()
.then(()=>{
    console.log("connection sucessfull");
})
    .catch((err)=> console.log(err));
async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

//index route
app.get("/chats",async(req,res)=>{
     let chats = await chat.find();
     console.log(chats);
     res.render("index.ejs",{chats});
});
//new route
app.get("/chats/new",(req,res)=>{
    res.render("new.ejs");
});
//create route
app.post("/chats",(req,res) =>{
    let {from,to,msg}=req.body;
    let newChat=new chat({
        from: from,
        to: to,
        msg: msg,
        created_at:new Date()
    });
    newChat.save().then(res =>{
        console.log("chat was saved")})
        .catch(err =>{
            console.log(err);
        });
    res.redirect("/chats");
});
//EDIT ROUTE
app.get("/chats/:id/edit",async(req,res)=>{
    let{id}=req.params;
     let foundchat = await chat.findById(id);
    res.render("edit.ejs",{chat: foundchat});
});
//UPDATE ROUTE
app.put("/chats/:id",async(req,res)=>{
    let{id}=req.params;
    let{ msg:newmsg}=req.body;
    console.log(newmsg);
    let updatedchat= await chat.findByIdAndUpdate(id,{msg: newmsg},{runValidators:true,new:true});
      console.log(updatedchat);
      res. redirect("/chats");
});
//destroy route
app.delete("/chats/:id",async(req,res)=>{
    let {id}=req.params;
    let deletedChat= await chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
});

let chat1=new chat({
    form:"Abhinav",
    to:"Akshat",
    msg:"send me your exam sheets",
    created_at:new Date()
});
chat1.save().then((res)=>{
    console.log(res);
});
app.get("/",(req,res)=>{
    res.send("root is working");
});

app.listen(8080,()=>{
    console.log("server is listening on port 8080");
});