import React,{useState} from "react";
import axios from "axios";

function Register(){
    const [username,setusername]=useState("");
    const [password,setpassword]=useState("");
    const [email,setemail]=useState("");
    const [message,setmessage]=useState("");

    const handleRegistration=async(e)=>{
        e.preventDefault()
        try{
            const response=await axios.post("hhttp://127.0.0.1:8000/register/",{
                "username":username,
                "password":password,
                "email":email,
            });

            console.log("response:",response.data);
            setmessage("you registerd successfully!");
        

        }catch (error){
            console.error("error:",error.response?.data||error.message);
            setmessage("registration failed!");
        }
    }
    return(
        <div>
            <h2>registration</h2>
            <form onSubmit={handleRegistration}>
                <input type="text" placeholder="username" onChange={(e)=>setusername(e.target.value)} required/>
                <input type="password" placeholder="password" onChange={(e)=>setpassword(e.target.value)} required/>
                <input type="email" placeholder="email" onChange={(e)=>setemail(e.target.value)} required/>
                <button type="submit">register</button>
                <p>{message}</p>
            </form>
        </div>
    );
    
}
export default Register;