import { useMemo, useState } from "react";

const App = () => {
  const [val,setVal] = useState(0);
  const [sum,setSum] = useState(0);
  useMemo(()=>{
     function recalculateSum(){
       return new Promise(resolve=>{
          resolve(sum);
       })
     }
     recalculateSum()
     .then((data)=>{
      setSum(data+val);
     })
     console.log("renders");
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

export default App;