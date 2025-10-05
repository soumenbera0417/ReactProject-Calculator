import css from "./ButtonContainer.module.css"

const buttonsContainer = () =>{
  const buttonNames = ["C", "()", "%", "/", "7", "8","9","X", "4", "5", "6","-", "1","2","3","+","0", "00",".","="]

  return <div className={css.buttonsContainer}>
    {buttonNames.map((name) => (<button className={css.button}>{name}</button>) )}
        
        
      </div>
}
export default buttonsContainer;