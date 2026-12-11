import Homepage from "./types/HomePage";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hozzaadasegyuttes from "./types/hozzaadasEgyuttes";

export default function app()
{
  return (
    <BrowserRouter> 
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}> 
        <Routes> 
          <Route path="/" element={<Homepage />} />
          <Route path="*" element={<h1>404 – Az oldal nem található</h1>} /> 
          <Route path="/hozzaadasegyuttes" element={<Hozzaadasegyuttes/>} /> 

        </Routes> 
      </div> 
    </BrowserRouter>
  )
}