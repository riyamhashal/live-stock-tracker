// import React, { useState } from 'react';
// import './style.css';

// function App() {
//   // useState for storing input stock name (like TCS)
//   const [stockName, setStockName] = useState("");

//   // useState for storing input stock price
//   const [stockPrice, setStockPrice] = useState("");

//   // useState for storing list of all added stocks
//   const [stocks, setStocks] = useState([]);

//   // Function to handle Add Stock button click
//   const handleAddStock = () => {
//     // If inputs are empty, do nothing
//     if (stockName.trim() === "" || stockPrice.trim() === "") return;

//     // Create a new stock object
//     const newStock = {
//       name: stockName.toUpperCase(),            // Convert stock name to uppercase (for neat display)
//       price: parseFloat(stockPrice),            // Convert string to number
//     };

//     // Add new stock to the stocks array using spread operator
//     setStocks([...stocks, newStock]);

//     // Clear the input fields
//     setStockName("");
//     setStockPrice("");
//   };

//   return (
//     <div className="App">
//       <h1>📈 Mini Stock Tracker</h1>

//       {/* Input for stock name */}
//       <input
//         type="text"
//         placeholder="Stock Name (e.g. TCS)"
//         value={stockName}
//         onChange={(e) => setStockName(e.target.value)}
//       />

//       {/* Input for stock price */}
//       <input
//         type="number"
//         placeholder="Price"
//         value={stockPrice}
//         onChange={(e) => setStockPrice(e.target.value)}
//       />

//       {/* Button to add stock */}
//       <button onClick={handleAddStock}>Add Stock</button>

//       {/* List of added stocks */}
//       <div className="stock-list">
//         <h2>Tracked Stocks</h2>
//         <ul>
//           {stocks.map((stock, index) => (
//             <li key={index}>
//               {stock.name}: ₹{stock.price}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }

// export default App;

import axios from 'axios'
import React, { useEffect, useState } from 'react'


const App = () => {
  let [stock,setStock]=useState([])
  
    //fake data api
  let fetchPrice=()=>{
    let sampleStock=[
      {name:"TCS",price:(Math.random()*1000+2000).toFixed(2),time: new Date().toLocaleTimeString()},
      {name:"INFY",price:(Math.random()*1000+500).toFixed(2),time: new Date().toLocaleTimeString()}, 
      {name:"RELIANCE",price:(Math.random()*1000+100).toFixed(2),time: new Date().toLocaleTimeString()},
      {name:"WIPRO",price:(Math.random()*1000+200).toFixed(2),time: new Date().toLocaleTimeString()},
    ] 
   setStock(sampleStock)
  
  }
  

  useEffect(()=>{
    fetchPrice();
    let interval=setInterval(fetchPrice,3000)
    return ()=> clearInterval(interval)
  },[])

  return (
    <div className='container'>
      <h1> 📊 Live Stock Prices</h1>
      <table>
        <thead>
          <tr>
            <th>Stock</th>
            <th>Price (₹)</th>
             <th>Time</th>
          </tr>
        </thead>
        <tbody>{stock.map((stock,index)=>(
          <tr key={index}>
           <td>{stock.name}</td>
           <td>{stock.price}</td>
           <td>{stock.time}</td>
          </tr>
        ))}
        </tbody>
       
      </table>
    </div>
  )
}

export default App