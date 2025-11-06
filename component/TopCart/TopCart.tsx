"use client"

import React from 'react'
import './TopCart.css'
import { IconType } from 'react-icons'

interface TopCartContentType {
    content : string,
    num : number | Date,
    IoTrendingup? : IconType,
    percent? : string,
    LuUsers : IconType,
}

const TopCart = ({content , num, IoTrendingup, percent, LuUsers} : TopCartContentType) => {
  return (
        <div className="top_cart">
            <div className="top_cart_left">
              <p>{content}</p>
              <span>{num instanceof Date ? num.toLocaleDateString() : num}</span>
              <p style={{color: "green"}}> {IoTrendingup && <IoTrendingup/> } {percent}</p>
            </div>
            <span>
              <LuUsers/>
            </span>
        </div>
  )
}

export default TopCart
