

const express = require("express")
const cors = require("cors")

const app = express()
app.use(express.urlencoded({extended:false}))
app.use(express.json())
app.use(cors())
const {Client}=require("pg")

const client=new Client({
    port:5432,
    host:"localhost",
    password:"root",
    database:"collegeweb",
    user:"postgres"
})
client.connect();


app.get("/std",async(req,resp)=>{
    const data=await client.query("select *from student");

    resp.json(data.rows)
})

app.post("/std",async(req,resp)=>{
    const{id,name}=req.body;
    await client.query("insert into student values($1,$2)",[id,name])
    resp.status(201).json("Data Saved")
    
})

app.delete("/std/:id",async(req,resp)=>{
    const id=req.params.id;
try{
 await client.query("delete from student where id=$1",[id])
 resp.status(200).json("Data Deleted")
}
catch(error){
resp.status(404),json("Invalid Id")
}
})


app.listen(3000, () => {
    console.log("Server Started")
})