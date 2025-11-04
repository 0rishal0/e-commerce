import React,{useState} from "react";
import axios from "axios";


function Login(){

    const [username,setusername]=useState("");
    const [password,setpassword]=useState("");
    const [message,setmessage]=useState("");

    const handleLogin=async(e)=> {
        e.preventDefault();
        
        try{
            const response=await axios.post("http://127.0.0.1:8000/login/",{
                "username":username,
                "password":password,
            });

            const accesToken=response.data.access;
            const refreshToken=response.data.refresh;
            localStorage.setItem("token", accesToken);
            localStorage.setItem("refresh",refreshToken);
            setmessage("you logged in successfully!");
            console.log("access token:",accesToken);

        } catch (error){
            console.error(error);
            setmessage("login failed!");

        }
        
    };
          return(
            <div>
                <h2>Login</h2>
                <form onSubmit={handleLogin}>
                   <input type="text" placeholder="username" onChange={(e)=>setusername(e.target.value)} required/>
                   <input type="password" placeholder="password" onChange={(e)=>setpassword(e.target.value)} required/>
                   <button type="submit">login</button>
                </form>
                <p>{message}</p>
            </div>
        );
     

}
export default Login;
