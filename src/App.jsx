import css from "./app.module.css";

import "./App.css";

import Display from "./components/Display";
import ButtonsContainer from "./components/ButtonContainer";
import { useState } from "react";

function App() {

  let [calVal, setCalVal ]= useState("");

  const handelOnClick = (buttonName) =>{
    console.log(buttonName)
    if(buttonName == "C"){
      setCalVal("");

    }else if(buttonName == "="){
      const result = eval(calVal);
       setCalVal(result);

    }else{

      const newDisplay = calVal + buttonName;

    setCalVal(newDisplay);
    }

    
  }

  
  return (
    <div className={css.main}>
      <div className={css.calculator}>
        <Display displayValue={calVal}></Display>
        <ButtonsContainer handelOnClick={handelOnClick}></ButtonsContainer>
      </div>
    </div>
  );

  return;
}

export default App;
