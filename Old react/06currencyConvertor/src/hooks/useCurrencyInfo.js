import { useEffect, useState } from "react";

// creating custom hooks (parameter) if nescessary
// its return some data , we are calling API 
//when someone fetch the API we need to use this hook so  better option is useEffect()

function useCurrencyInfo(currency){
    const[data,setData] = useState({})
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res)=> res.json())
        .then((res)=> setData(res[currency]))
        //console.log(data);
    },[currency])
    // we need to run when currency is changed so given in dependecy
    //console.log(data);
    return data
}


export default useCurrencyInfo;


