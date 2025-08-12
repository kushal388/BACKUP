import { useState } from 'react'
import useCurrencyInfo from './hooks/useCurrencyinfo'
import InputBox from './components/InputBox'
import './App.css'

function App() {
  const [amount, setAmount] = useState(0)  // input amount
  const [from,setFrom] = useState("usd")    // from
  const [to,setTo] = useState("inr")        // to
  const[convertedAmount, setConvertedAmount] = useState(0) //converted amount after convert



  const currencyInfo = useCurrencyInfo(from)   //by taking the input value which we give in from [input] we call the function useCurrencyInfo
  const options = Object.keys(currencyInfo) // to generate all the key  of the return data by useCurrencyInfo(from)
  /*
        Actually useCurrencyInfo return Data that will be in object format (key value pairs)
        we wanted to key 
  */



        const swap = () => {
            setFrom(to)
            setTo(from)
            setConvertedAmount(amount)
            setAmount(convertedAmount)
          }

  
    /*
        to converet the amount we just have to multiple  with useCurrencyInfo that we placed in currencyInfo
        and which needs to be converted that will take from To [ amount * currencyInfo[to] ]

        const currencyInfo = useCurrencyInfo(from)

        to round of 2 digits after decimal round * 100/100

    */
    const convert = () => {
    setConvertedAmount(Math.round((amount * currencyInfo[to]) * 100)/100)

  }



  return (
    <div
        className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat w"
        style={{backgroundImage : `url(https://images.pexels.com/photos/164527/pexels-photo-164527.jpeg?auto=compress&cs=tinysrgb&w=600)`}}
    >
        <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-600 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        convert()   // onsubmit the amount will convert
                       
                    }}
                >

                    {/* first inputbox */}
                    <div className="w-full mb-2">
                        <InputBox
                            label="From"
                            amount={amount}          
                            currencyOptions={options}    // passing the keys  i.e usd,inr
                            onCurrencyChange={(currency) => setFrom(currency)}
                            selectedCurrency={from}
                            onAmountChange={(amount) => setAmount(amount)}
                            
                        />
                    </div>

                    {/*swap */}
                    <div className="relative w-full h-0.5">
                        <button
                            type="button"
                            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                            onClick={swap}
                             >
                            swap
                        </button>
                    </div>

                    
                    {/* second inputbox */}
                    <div className="w-full mt-1 mb-4">
                        <InputBox
                            label="To"
                            amount={convertedAmount} 
                            currencyOptions={options}
                            onCurrencyChange={(currency) => setTo(currency)}
                            selectedCurrency={to}
                            amountDisable
                            
                        />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                        Convert {from.toUpperCase()} to {to.toUpperCase()}
                    </button>
                </form>
            </div>
        </div>
    </div>
);
}

export default App







