
import './App.css'

import Button from "./components/button.jsx";
import Profile from "./components/profile.jsx";
import {useState} from "react";


const App = () => {
    const [count , setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
    }

    return(
        <>
            <h2>Functional Arrow components</h2>

            <Button count={count} onClick={handleClick}/>
            <Button count={count} onClick={handleClick}/>


        </>

    )
}

export default App
