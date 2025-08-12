import React,{useId} from 'react'


function InputBox({
  label,  // from and to
  amount,            // amount that will give as input
  onAmountChange,      // when amount changes  we need to change the state also will use usestate
  onCurrencyChange,       // currency type change in dropdown
  currencyOptions = [],         //  dropdown selecting something if nothing  defauly empty array 
  selectedCurrency = "usd",        
  amountDisable = false,       // we cant change 
  currencyDisable = false,     // we cant change

  className = "",

}) {

  const amountInputId =useId() // give unique value
 
  /*
  useId = useid hook that helps to generate unique ID that cann be pass to accessabaility attributes

  */

  return (

      <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}> 
          <div className="w-1/2">
              <label htmlFor={amountInputId} className="text-black/40 mb-2 inline-block">
                  {label}
              </label>
              <input
                  id={amountInputId}
                  className="outline-none w-full bg-transparent py-1.5"
                  type="number"
                  placeholder="Amount"
                  disabled={amountDisable}
                  value={amount}
                  onChange={(e)=> onAmountChange && onAmountChange(Number(e.target.value))} 
                  //this means onAmountChange check if there  it will move
                 // event.target.value  always return in string so wrapping in to Number
              />
          </div>
          <div className="w-1/2 flex flex-wrap justify-end text-right">
              <p className="text-black/40 mb-2 w-full">Currency Type</p>
              <select
                  className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"  
                  value={selectedCurrency}
                  onChange={(e)=> onCurrencyChange && onCurrencyChange(e.target.value)} //{/*this means onCurrencyChangewill check if there  it will move   */} 
                  disabled = {currencyDisable}
              >
                  
                      
                      {currencyOptions.map((currency) => ( 
                        <option key ={currency} value={currency}>
                          {currency}
                      </option>

                      ))}
              
              </select>
          </div>
      </div>
  );
}

export default InputBox;


/* 
event.target.value  always return in string so wrapping in to numbers

*/

