import { useState } from "react"




export const useCounter = (initialValue: number=10) => {

    const [counter,setcounter] = useState(initialValue);

    const handleAdd = () => {
        setcounter(counter + 1)
  }
  
    const handleSub = () => {
        setcounter( (antiguo) => antiguo - 1)
  }

    const handleReset = () =>{
        setcounter(initialValue)
  }


  return {
    //Properties
    counter,
    //Methods / Actions
    handleAdd,
    handleSub,
    handleReset,
  }
}
