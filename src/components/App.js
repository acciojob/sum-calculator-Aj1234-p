import { useEffect, useState } from "react";
function App(){
  const [valArr,setValArr] = useState([]);
  const [sum,setSum] = useState(0);
  useEffect(()=>{
    async function recalculateSum(){
       const data = await new Promise((resolve)=> {
        const newSum = 0;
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
    setValArr(prev => [...prev,parseInt(e.target.value)]);
  }
  return (
    <div>
        <input type="number" value={val} onChange={handleValue}/>
        <p>Sum: {sum}</p>
    </div>
  )
}
export default App;