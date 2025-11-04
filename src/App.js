import { useState } from 'react';

export default function App(){
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");

  const handleSubmit=(e)=>{
    e.preventDefault();
    alert("Logged in");
  }

  return(
    <div style={{padding:40}}>
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <br/><br/>
        <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <br/><br/>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}