"use client";

export default function Footer() {
  return (
    <footer style={{
      borderTop:"1px solid #e5e7eb",marginTop:16,
      paddingTop:14,display:"flex",
      justifyContent:"space-between",alignItems:"center",
      fontSize:11.5,color:"#9ca3af"
    }}>
      <span>© 2025 MY SOFTAKE PLC. All rights reserved.</span>
      <div style={{display:"flex",gap:14}}>
        <a href="#" style={{color:"#9ca3af",textDecoration:"none"}}>Terms of Service</a>
        <a href="#" style={{color:"#9ca3af",textDecoration:"none"}}>Privacy Policy</a>
      </div>
    </footer>
  );
}
