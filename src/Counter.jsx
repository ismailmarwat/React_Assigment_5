import './App.css'
import { useState } from 'react'

const Counter = () => {
    const[count,setCount]=useState(0)

    let handleIncrease=()=>{
        setCount(count+1)
    }
    let handleDecrease=()=>{

        if(count>0){
            setCount(count-1)
        }

    }

  return (
    <div  className="counterContainer">
        <div className="CounterAdd">
            {count}
        </div>
        <div className='Countbtn'>
            <button  className="increase" onClick={handleIncrease}>Increase</button>
            <button  className="decrease" onClick={handleDecrease}>Decrease</button>
        </div>
    </div>
  )
}

export default Counter