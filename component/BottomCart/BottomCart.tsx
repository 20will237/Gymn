import React from 'react'
import './BottomCart.css'
import { IconType } from 'react-icons'

const BottomCart = ({actions, BiPlu, content} : {actions : string, BiPlu: IconType, content: string}) => {


  return (
        <div className='home_bottom'>
          <span>{actions}</span>
          <div className='home_bottom_btns'>
            <button className='addAthlete'> <BiPlu/> {content}</button>
            <button className='addAthlete'> <BiPlu/> {content}</button>
            <button className='addAthlete'> <BiPlu/> {content}</button>
          </div>
        </div>
  )
}

export default BottomCart
