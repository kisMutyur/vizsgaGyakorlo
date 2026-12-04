import { NavLink } from "react-router-dom";

export default function navbar(){
    const linkStyle = ({ isActive }: { isActive: boolean }) => ({ 
        marginRight: '15px', 
        textDecoration: 'none', 
        fontWeight: isActive ? 'bold' : 'normal', 
        color: isActive ? '#0284c7' : '#333', 
      });

return (
    <nav style={{ marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}> 
    <NavLink to="/bolygok" end style={linkStyle}> 
      összes bolygó  
    </NavLink> 
    <NavLink to="/bolygohozzaadas" style={linkStyle}> 
      bolygó hozzáadása
    </NavLink> 
  </nav> 
);}
