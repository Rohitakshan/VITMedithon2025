import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div className="container">
      <h1 style={{textAlign:'center'}}>Blockchain Health DApp</h1>
      <div style={{display:'flex', gap:20, justifyContent:'center', marginTop:30}}>
        <Link to="/patient"><button style={{padding:'12px 24px', borderRadius:10, background:'linear-gradient(90deg,#06b6d4,#7c3aed)', color:'#fff', border:'none', boxShadow:'0 6px 20px rgba(0,0,0,0.12)'}}>Patient Portal</button></Link>
        <Link to="/doctor"><button style={{padding:'12px 24px', borderRadius:10, background:'linear-gradient(90deg,#ef4444,#f97316)', color:'#fff', border:'none', boxShadow:'0 6px 20px rgba(0,0,0,0.12)'}}>Doctor Portal</button></Link>
      </div>
      <p style={{textAlign:'center', marginTop:20, color:'#444'}}>Frontend + Hardhat backend (local) — MetaMask required</p>
    </div>
  )
}
