import react from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CalculatorPage from './pages/CalculatorPage';
import AgecalculatorPage from './pages/AgecalculatorPage';
import HoistingpracticePage from './pages/HoistingpracticePage';
import ObjectdestructuringPage from './pages/ObjectdestructuringPage';
import TempconverterPage from './pages/TempconverterPage';

import Navbar from "./components/Navbar";


function App(){
  return(
        <BrowserRouter>
         <Navbar/>
          <Routes>
            <Route path="/" element={<CalculatorPage/>} />
            <Route path="/agecalculator" element={<AgecalculatorPage/>} />
              <Route path="/tempconverter" element={<TempconverterPage/>} />
            <Route path="/hoisting" element={<HoistingpracticePage/>} />
            <Route path="/object" element={<ObjectdestructuringPage/>}/>
          
          </Routes>
        
        </BrowserRouter>
  )
}

export default App;