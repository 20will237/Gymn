"use client"

import { LuUser, LuUsers } from 'react-icons/lu';
import { IoTrendingUp } from 'react-icons/io5';
import './Home.css'
import Navbar from '@/component/Navbar/Navbar';
import { IoMdNotificationsOutline } from 'react-icons/io';
import { AiOutlineUser } from 'react-icons/ai';
import { BiPlus } from 'react-icons/bi';
import TopCart from '@/component/TopCart/TopCart';
import { IconType } from 'react-icons';
import BottomCart from '@/component/BottomCart/BottomCart';

export default function Home() {

  type topCartContentsType = {
    content : string,
    num : number,
    IoTrendingup : IconType,
    percent : string,
    LuUsers : IconType,
  }

  const topCartContents : topCartContentsType[] = [
    {
      content : "Athletes Tracked",
      num : 127,
      IoTrendingup : IoTrendingUp,
      percent : "+12% from last month",
      LuUsers : LuUsers,
    },
    {
      content : "Athletes Tracked",
      num : 127,
      IoTrendingup : IoTrendingUp,
      percent : "+12% from last month",
      LuUsers : LuUsers,
    },
    {
      content : "Athletes Tracked",
      num : 127,
      IoTrendingup : IoTrendingUp,
      percent : "+12% from last month",
      LuUsers : LuUsers,
    }
  ]

  return (
    <div className="home">
      <Navbar
        content = {'SkillVault Dashboard'}
        UserIcon={LuUser} 
      >
        <IoMdNotificationsOutline size={32}/>
        <span style={{background: "rgb(99, 75, 230)", color: "#f3f3f3", padding: "6px 8px", borderRadius: "50%"}}><AiOutlineUser size={20}/></span>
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
        <div className='home_main_center'>
          <div className='home_main_linear_graph graph'>

          </div>
          <div className="home_main_chartGraph graph">

          </div>
        </div>
        <BottomCart 
          actions = {"Quick Actions"}
          BiPlu = {BiPlus}
          content = {"Add New Athlete"}
        />
      </div>
    </div>
  );
}
