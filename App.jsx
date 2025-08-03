// import React from 'react'
// import './App.css'
// import { useState } from 'react';

// function App() {

//   const [color, setColor] = useState('Red')
//   const changeColor = ()=>{
//     setColor('Blue');
//     // console.log(color);
//   }
//   return (
//     <div>
//       <h1>My favorite color is {color}!</h1>
//       <button onClick={changeColor}>Blue</button>
//     </div>
//   )
// }

// export default App


//.........................EXAMPLE(2)..............................

// import React, { useState } from 'react'

// function App() {

//   const [car, setCar] = useState({
//     brand:"Ferrari",
//     model:"Roma",
//     color:"Red",
//     year:"2023"
//   });

//   const updateColor = ()=>{
//     setCar((prev)=>{
//       return {...prev, color:"Blue"}
//     });
//   }

//   return (
//     <div>
//       <h1>My {car.brand}</h1>
//       <h2>It is a {car.color} {car.model} from {car.year}</h2>
//       <button onClick={updateColor}>Blue</button>
//     </div>
//   )
// } 

// export default App


// ......................EXAMPLE (3)........................

// import React from 'react'
// import { useState } from 'react'

// function App() {

//   const [count, setCount] = useState(0)
//   const increaseCount = ()=>{
//     setCount(count+1);
//   }

//   return (

//     <>
//       <h1>Count:{count}</h1>
//       <button onClick={increaseCount}>Increase</button>
//     </>
//   )
// }

// export default App



// ......................EXAMPLE (4).....................

import React, { useState } from 'react'

function App() {

  const [count, setCount] = useState(0)
  const increaseCount = ()=>{
    setCount(count => count+1)
    setCount(count => count+1)
    setCount(count => count+1)
    setCount(count => count+1)
  }
  
  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={increaseCount}>Increase</button>
    </div>
  )
}

export default App


