
import { useEffect, useState } from "react";
function App(){
  const [val,setVal] = useState(0);
  const [valArr,setValArr] = useState([]);
  const [sum,setSum] = useState(0);
  useEffect(()=>{
    async function recalculateSum(){
       const data = await new Promise((resolve)=> {
        let newSum = 0;
         for(let i=0;i<valArr.length;i++) {
           newSum+=valArr[i];
         }
         resolve(newSum);
       })
       setSum(data);
    }
    recalculateSum();
  },[valArr]);
  function handleValue(e){
    console.log("input array ",valArr);
    setVal(parseInt(e.target.value))
    setValArr(prev => [...prev,val]);
  }
  return (
    <div>
        <input type="number" value={val} onChange={handleValue}/>
        <p>Sum: {sum}</p>
    </div>
  )
}
export default App;