import React from "react";
import { Link } from "react-router-dom";


function Navbar(){
    return(
        <nav>
            <div className="flex gap-5 justify-end p-3 bg-blue-500 text-white">
        <Link to="/">Calculator</Link>

        <Link to="/agecalculator">Age Calculator</Link>

        <Link to="/tempconverter">Temperature</Link>

        <Link to="/hoisting">Hoisting</Link>

        <Link to="/object">Object</Link>
      </div>
        </nav>
    )
}

export default Navbar;