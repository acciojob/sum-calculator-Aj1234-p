
import React, { useEffect, useState } from "react";
import './../styles/App.css';

const App = () => {
  let [val,setVal] = useState(0);
  let [sum,setSum] = useState(0);
  useEffect(()=>{
     function recalculateSum(){
       return new Promise(resolve=>{
          sum+=val;
          resolve(sum);
       })
     }
     recalculateSum()
     .then((data)=>{
      setSum(data);
     })
  },[val]);
  function handleValue(e){
    setVal(parseInt(e.target.value));
  }
  return (
    <div>
        {/* Do not remove the main div */}
        <input type="number" value={val} onChange={handleValue}/>
        <p>Sum: {sum}</p>
    </div>
  )
}

export default App
