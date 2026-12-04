import { BrowserRouter, Routes, Route } from 'react-router-dom'; 
import Bolygok from './types/bolygok'; 
import Bolygotorles from './types/bolygotorles'; 
import Hozzaadas from './types/hozzadas'; 
 
export default function App() { 
  return ( 
    <BrowserRouter> 
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}> 
        <Routes> 
          <Route path="/" element={<Bolygok />} /> 
          <Route path="/bolygok" element={<Bolygotorles />} /> 
          <Route path="/bolygohozzaadas" element={<Hozzaadas />} /> 
          <Route path="*" element={<h1>404 – Az oldal nem található</h1>} /> 
        </Routes> 
      </div> 
    </BrowserRouter> 
  ); 
} 