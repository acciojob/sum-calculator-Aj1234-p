// import { useEffect, useState } from "react";

// const App = () => {
//   const [val,setVal] = useState(0);
//   const [sum,setSum] = useState(0);
  
//   useEffect(()=>{
//      let ignore = false;
//      async function recalculateSum(){
//          const added = await new Promise((resolve)=> setTimeout(()=> resolve(val),500));
//          if(!ignore) setSum((prev)=> prev+added);
//       }
//         recalculateSum();
//         return ()=> {ignore=true};
//   },[val]);

//   function handleValue(e){
//     setVal(parseInt(e.target.value));
//   }
//   return (
//     <div>
//         <input type="number" value={val} onChange={handleValue}/>
//         <p>Sum: {sum}</p>
//     </div>
//   )
// }

// export default App;



import { useEffect, useState } from "react";
function App(){
  const [val,setVal] = useState(0);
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
       setValArr(data)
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