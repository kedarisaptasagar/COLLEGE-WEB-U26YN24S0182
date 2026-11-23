import React, { useEffect, useState } from "react";

export default function Allstd(){

    const [students,setStudents]=useState([])

    const getData=async()=>{
       const resp=await fetch("http://localhost:3000/std")
       const data=await resp.json()
       setStudents(data)
    }
   
    return(
        <div>
            <button onClick={getData}>Get Data</button>
            {students.map((student)=>(
                <h4 key={student.id}>
                    {student.id}-{student.name}
                </h4>
               ))
            }

        </div>
    )
}