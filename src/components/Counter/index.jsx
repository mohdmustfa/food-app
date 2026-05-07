import React, {useState} from "react";
function Counter (){
    const [count, setCount] = useState(0);

    function handleInc(){
        setCount(count + 1);
    }
    function handleDec(){
        setCount(count - 1);
    }
    function handleRes(){
        setCount(0);
    }
    return (
        <>
         <h1>Counter: {count}</h1>
         <button className="btn p-2 bg-blue-500 text-white cursor-pointer" onClick={handleInc}>+</button>
         <button className="btn p-2 bg-red-500 text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" disabled={count=== 0} onClick={handleDec}>-</button>
         <button className="btn p-2 bg-gray-800 text-white cursor-pointer" onClick={handleRes}>reset</button>
        </>
    )
}
export default Counter;