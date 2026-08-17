import React from 'react'
import {X} from 'lucide-react'
const Card = (props) => {
  
  return (
    <div>
      <div className= "relative note px-3 py-4 pt-12  shadow-xs text-black w-[222px] h-[330px] rounded-2xl mr-2 mt-2   overflow-hidden bg-no-repeat bg-[center_calc(50%+8px)] bg-[size:180%] bg-[url('/images/notpad.png')] ">
        <div  onClick={() => props.deleteTask(props.idx)}  className=' absolute top-9  right-1 bg-red-700 text-white w-6 h-6 flex justify-center items-center p-1  cursor-pointer rounded-full'><X size={40}  /></div>
        <h1 className='text-2xl font-semibold text-black mb-4 text-blue-900 capitalize ' >{props.title}</h1>
        <p className='text-md overflow-y-auto pr-1 h-[210px]  [scrollbar-width:none] [&::-webkit-scrollbar]:hidden  text-black overflow-auto'>{props.text}</p>
      </div>
    </div>
  )
}

export default Card
