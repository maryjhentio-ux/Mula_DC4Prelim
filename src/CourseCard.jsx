import {useState} from 'react'

function App(){

    const [count, setCount] = useState(0);
    
    const increment = () => setCount(count +1);
     const decrement = () => setCount(count -1);

     return(
        <div>
            <p> Count: {count}</p>
            <button onClick={increment}>+</button>
             <button onClick={decrement}>+</button>

             <button onClick={() => setCount(0)}>Reset</button>

             <p>Increment by Ten: ...</p>

        </div>
     )
}

export default App