"use client"

import React, { useState } from 'react'
import { LuActivity } from 'react-icons/lu';
import { BiHomeAlt } from 'react-icons/bi';
import { LuUsers } from 'react-icons/lu';
import { LuClipboardList } from 'react-icons/lu';
import { LuDumbbell } from 'react-icons/lu';
import Link from 'next/link';
import './Sidebar.css'

const Sidebar = () => {
    
    const [menu , setMenu] = useState('home');
    const style = {
        color: "rgb(99, 75, 230)"
    }

  return (
    <aside className='sidebar'>
      <span className='logo'>
       <LuActivity size={42}/>
      </span>
      <ul className="sidebar_ul">
        <li onClick={() => setMenu('home')}  className={`${menu === 'home' ? 'active': ''}`}><Link href='/'> <BiHomeAlt className='side_img' size={40} style={menu === 'home' ? { color: "rgb(99, 75, 230)" } : { color: "#f3f3f3" }}/></Link></li>
        <li onClick={() => setMenu('users')} className={`${menu === 'users' ? 'active': ''}`}><Link href="/gymn/users"><LuUsers className='side_img' style={menu === 'users' ? { color: "rgb(99, 75, 230)" } : { color: "#f3f3f3" }} size={40}/></Link></li>
        <li onClick={() => setMenu('dashboard')} className={`${menu === 'dashboard' ? 'active': ''}`}><Link href="/gymn/dashboard"><LuDumbbell className='side_img' size={40} style={menu === 'dashboard' ? { color: "rgb(99, 75, 230)" } : { color: "#f3f3f3" }}/></Link></li>
        <li onClick={() => setMenu('tasks')} className={`${menu === 'tasks' ? 'active': ''}`}><Link href="/gymn/tasks"><LuClipboardList className='side_img' size={40} style={menu === 'tasks' ? { color: "rgb(99, 75, 230)" } : { color: "#f3f3f3" }}/></Link></li>
      </ul>
    </aside>
  )
}

export default Sidebar
