import React, {useState} from 'react'
import CustomButton from './CustomButton'


const Increment = ({count, setCount}) => {
  const handleIncrement = () => {
    setCount(count + 1); 
}

    //const [count, setCount] = useState(0);
  return (
    <CustomButton 
    text = "Increment"
    onClick={handleIncrement}/>
  )
}

export default Increment