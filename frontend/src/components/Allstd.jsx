
import React, { useState } from "react";

export default function Allstd(){

    const [students,setStudents]=useState([]);
    const [token,setToken]=useState("");
    const [showInput,setShowInput]=useState(false);

    const getData=async()=>{

      const resp=await fetch("http://localhost:3000/std",{
    headers:{
        Authorization:`Bearer ${token}`
    }
})

const data=await resp.json()

if(!resp.ok){
    alert(data)
}
else{
    setStudents(data)
}
       
    }
   
    return(
        <div>
            <button onClick={()=>setShowInput(true)}>
                Get Data
            </button>

            {showInput && (
                <div>
                    <input
                        type="text"
                        placeholder="Enter Admin Token"
                        value={token}
                        onChange={(e)=>setToken(e.target.value)}
                    />

                    <button onClick={getData}>
                        Submit Token
                    </button>
                </div>
            )}
            
            {students.map((student)=>(
                <h4 key={student.id}>
                    {student.id}-{student.name}
                </h4>
            ))}

        </div>
    )
}
