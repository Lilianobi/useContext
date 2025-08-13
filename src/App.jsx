import { useState } from 'react';
import './App.css';
import Increment from './components/increment';
import Decrement from './components/Decrement';
import Reset from './components/reset';
import CounterContextProvider from './counter';

let count = 0;
function App() {
  const [count, setCount] = useState(0);

  return (
    
    <div className=' bg-purple-300 h-full'>
      <h1 className='text-amber-700 text-4xl text-shadow-gray-400 font-extrabold text-center py-4 place-items-center '>COUNTER: {count}</h1>
     <div className='flex gap-6 justify-center'>
      <CounterContextProvider>
         <Increment count={count} setCount={setCount}/>
         <Decrement count={count} setCount={setCount}/>
         <Reset count={count} setCount={setCount}/>
      </CounterContextProvider>
    
     </div>
     
     </div>
  )
}

export default App;
