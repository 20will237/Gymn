"use client";

import React from 'react'
import "./Navbar.css"
import { IconType } from 'react-icons';

interface NavBarProps {
    content : string;
    UserIcon : IconType;
    children : React.ReactNode;
}


const Navbar : React.FC<NavBarProps> = ({ content ,  UserIcon, children } : NavBarProps) => {
  return (
    <div className="home_top">
        <div className="home_top_left">
          <span style={{color: "rgb(99, 75, 230)"}}><UserIcon size={30}/></span>
          <h3>{content}</h3>
        </div>
        <div className="home_top_right">
          {children}
        </div>
    </div>
  )
}

export default Navbar
