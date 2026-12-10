import express from "express"
const app = express();


const PORT = process.env.PORT || 9000;

app.get("/home",(req,res)=>{
    res.send("welcome to Home page");
})

app.get("/about", (req,res)=>{
    res.send("We are engineers!")
})

app.listen(PORT,()=>{
    console.log(`Server is started on port ${PORT}`);
})