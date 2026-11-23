import React,{useState} from "react";
import Allstd from "./Allstd";
export default function Contact(){
    const [id,setId]=useState("")
    const [name,setName]=useState("")

    const saveData=async(e)=>{
        e.preventDefault()
        try{
            const responce=await fetch("http://localhost:3000/std",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    id:id,
                    name:name
                })
            });
            const data=await responce.json()
            alert("Data Saved")
        }
        catch(error){
             alert("Data Not Saved")
        }
    }
    return(
        <div>
            <h2>Student Information</h2>
            <form onSubmit={saveData}>
                <input type="number" placeholder="Enter Id" value={id}
                onChange={(e)=>setId(e.target.value)}/>
                <br/>
                <input type="text" placeholder="Enter Name" value={name}
                onChange={(e)=>setName(e.target.value)}/><br/>

                <button type="submit">Save</button>


            </form>
            <Allstd/>

        </div>
    )
}