import css from "./ButtonContainer.module.css"

const buttonsContainer = ({handelOnClick}) =>{
  const buttonNames = ["C", "(", ")", "/", "7", "8","9","*", "4", "5", "6","-", "1","2","3","+","=", "0",".","%"]

  return <div className={css.buttonsContainer}>
    {buttonNames.map((name) => (<button className={css.button} 
    key={name}
    
    onClick={()=>{handelOnClick(name)}}
    
    >
      {name}</button>) )}
        
        
      </div>
}
export default buttonsContainer;