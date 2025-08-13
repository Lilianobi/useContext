import React, {useState} from 'react'
import CustomButton from './CustomButton'



//let count =0
const Reset = ({count, setCount}) => {
  const handleReset = () => {
    setCount(0) ;
}
   // const [count, setCount] = useState(0);
  return (
    <CustomButton
    text = "Reset"
    count = {count}
    //setCount = 
    onClick = {handleReset}/>
  )
}

export default Reset;