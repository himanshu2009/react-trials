import React, { useEffect, useState } from 'react'

const Hook1 = () => {

    const [count,setCount]=useState(0);


    useEffect(()=>{
        console.log("component mounted")
    })
  return (
    <div>
    <button onClick={()=>setCount(count+1)}>increment</button>
  </div>
  )
}


 export default Hook1




// const Hook1 = () => {
//   const [count, setCount] = useState(0);

//   console.log("Component rendered");

//   return (
//     <div>
//       <p>{count}</p>
//       <button onClick={() => setCount(count + 1)}>Increase</button>
//     </div>
//   );
// };

//  export default Hook1
