import { NavLink } from "react-router-dom";

export default function Navbar()
{
    return(
        <nav style={{ marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
            <NavLink to="/">
            kezdőoldal
            </NavLink>
            <NavLink to="/hozzaadasegyuttes">
            Együttesek adatainak feltöltése
            </NavLink>
        </nav>
    
    )  
}