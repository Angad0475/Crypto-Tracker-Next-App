import React from "react";
import "./Navbar.css"
import logo from "../../assets/logo.jpg"
import arrow from "../../assets/arrow_icon.png";
const Navbar = () => {
    return (
        <div className="navbar">
            <h2><img src={logo} alt="" width={30} height={30}></img>{" "}Cryptocy</h2>
    
            <div className="nav-right">
                <select>
                    <option value="usd">USD</option>
                    <option value="eur">EUR</option>
                    <option value="inr">INR</option>
                </select>
                <button>Sign up <img src={arrow} alt=""/></button>
            </div>
        </div>
    )
}
export default Navbar;