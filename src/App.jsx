import { useState } from "react";
import Keypad from "./components/Keypad";
import Display from "./components/Display";

function App(){
  const [currentValue, setCurrentValue] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [history, setHistory] = useState("");
  const [waitingForNewValue, setwaitingForNewValue] = useState(false);

  return(
    <div className="calculator">
        <Display
            history={history}
            value={currentValue}
        />
        <Keypad
            onButtonClick={handleButtonClick}
        />
    </div>
);

}

export default App;