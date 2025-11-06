"use client";

import Navbar from '@/component/Navbar/Navbar'
import { AppContext, AppContextType } from '@/context/context'
import React, { useContext } from 'react'
import { FaPlus } from 'react-icons/fa'
import { LuUsers } from 'react-icons/lu'
import { IoMdNotificationsOutline } from 'react-icons/io';
import TopCart from '@/component/TopCart/TopCart';
import { IconType } from 'react-icons';
import { IoTrendingUp } from 'react-icons/io5';
import './users.css'

const users = () => {

  type topCartContentsType = {
    content : string,
    num : number | Date,
    IoTrendingup? : IconType,
    percent? : string,
    LuUsers : IconType,
  }

  const topCartContents : topCartContentsType[] = [
    {
      content : "Athletes Tracked",
      num : 127,
      LuUsers : LuUsers,
    },
    {
      content : "Goals Achieved",
      num : 127,
      percent : "Last 30 days",
      LuUsers : LuUsers,
    },
    {
      content : "Next Workout",
      num : new Date("Oct 18, 2024"),
      percent : "Floor Exercise",
      LuUsers : LuUsers,
    }
  ]

  const {setShowPalet} = useContext(AppContext) as AppContextType
  return (
    <div className='home'>
      <Navbar
        content = {'Team Roster'}
        UserIcon={LuUsers} 
      >
        <div className='search'> <input type="search" placeholder='Search athletes...'/> </div>
        <button onClick={() => setShowPalet(true)} className='addAthlete'> <FaPlus/> <p>Add New Athlete</p> </button>
      </Navbar>
      <hr />
      <div className='home_main'>
        <div className="home_main_top">
          {
            topCartContents.map((item , index) => {
              return (
                <TopCart
                  key={index}
                  content = {item.content}
                  num = {item.num}
                  IoTrendingup = {item.IoTrendingup}
                  percent = {item.percent}
                  LuUsers = {item.LuUsers}
                />
              )
            })
          }   
        </div>
      </div>
      <div className='user_main_center'>
        <div className='user_main_linear_graph graph'>

        </div>
        <div className="user_main_chartGraph graph">

        </div>
      </div>
    </div>
  )
}

export default users
