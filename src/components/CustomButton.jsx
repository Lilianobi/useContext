import React from 'react'

const CustomButton = ({text, onClick}) => {
  return (
    <button className='bg-blue-600 p-2 cursor-pointer text-white hover:bg-gray-500' onClick={onClick}>{text}</button>
  )
}

export default CustomButton;