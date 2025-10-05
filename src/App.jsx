import css from "./app.module.css";

import "./App.css";

import Display from "./components/Display";
import ButtonsContainer from "./components/ButtonContainer";

function App() {

  
  return (
    <div className={css.main}>
      <div className={css.calculator}>
        <Display></Display>
        <ButtonsContainer></ButtonsContainer>
      </div>
    </div>
  );

  return;
}

export default App;
