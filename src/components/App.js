import { useEffect, useState } from "react";

const App = () => {
  const [val,setVal] = useState(0);
  const [sum,setSum] = useState(0);
  
  useEffect(()=>{
     let ignore = false;
     async function recalculateSum(){
         const added = await new Promise((resolve)=> setTimeout(()=> resolve(val),500));
         if(!ignore) setSum((prev)=> prev+added);
      }
        recalculateSum();
        return ()=> {ignore:true};
  },[val]);

  function handleValue(e){
    setVal(parseInt(e.target.value));
  }
  return (
    <div>
        <input type="number" value={val} onChange={handleValue}/>
        <p>Sum: {sum}</p>
    </div>
  )
}

export default App;



