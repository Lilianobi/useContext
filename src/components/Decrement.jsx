import React, {useState} from 'react'
import CustomButton from './CustomButton'


let count = 0

const Decrement = ({count, setCount}) => {
  const handleDecrement = () => {
    setCount (count- 1);
}
    //const [count, setCount] = useState(0);
  return (
    <CustomButton
    text = "Decrement"
    onClick={handleDecrement}/>
  )
}

export default Decrement