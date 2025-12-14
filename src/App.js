import { useState } from "react";
import './App.css';

function App() {
  return (
    <div className="App">
      <TipCalculator/>
    </div>
  );
}

function TipCalculator(){
  const [bill, setBill]=useState("");
  const [percentage1, setPercentage1]=useState(0);
  const [percentage2, setPercentage2]=useState(0);

  const tip = bill * ((percentage1 + percentage2) / 2 / 100);

  function handleReset(){
    setBill("");
    setPercentage1(0);
    setPercentage2(0);
  }

  return(
    <div className="App">
      <BillInput bill={bill} onSetBill={setBill}/>
      <SelectPercetage percentage={percentage1} onSelect={setPercentage1}>How did you like the service?</SelectPercetage>
      <SelectPercetage percentage={percentage2} onSelect={setPercentage2}>how did your friends like the service?</SelectPercetage>
      {bill > 0 && (
        <>
      <Output bill={bill} tip={tip}/>
      <Reset onReset={handleReset}/></>
      )};
    </div>
  )
}

function BillInput({bill, onSetBill}){
  return(
    <div className="bill-input">
      <label>How much was the bill?</label>
      <input type="text" placeholder="Bill value" value={bill} onChange={e=>onSetBill(Number(e.target.value))} />
    </div>
  )
}

function SelectPercetage({children, percentage, onSelect}){
  return(
    <div>
      <p>{children}</p>
      <select value={percentage} onChange={e=>onSelect(Number(e.target.value))}>
        <option value='0'>Dissatisfied (0%)</option>
        <option value='5'>It was okay (5%)</option>
        <option value='10'>It was good (10%)</option>
        <option value='20'>Abssolutely amazing! (20%)</option>
      </select>
    </div>
  )

}

function Output({bill ,tip}){
  return(
   <div>
       <h3>You pay {bill+tip} (${bill} + ${tip} tip)</h3>;
   </div>
  )

}
function Reset({onReset}){
  return(
    <div>
         <button onClick={onReset}>Reset</button>;
    </div>
  )

}
export default App;






