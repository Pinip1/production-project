import { useState } from "react";
import classes from "./Counter.module.scss";

const Counter = () => {
    const [value, setValue] = useState(0);
    const Increment = () => setValue(p => p + 1);
    
    return (
        <div>
            <h1>
                {value}
            </h1>
            <button className={classes.button} onClick={Increment}>
                Increment
            </button>
        </div>
    )
}

export default Counter;