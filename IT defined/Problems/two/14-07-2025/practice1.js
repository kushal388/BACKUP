
// async function myfetch(){
//     const data = await fetch("https://fakestoreapi.com/products")
//     console.log(await data.json());
    
// }
// myfetch()


// async function myfetch(){
//     try{
//     const data = await fetch("https://fakestoreapi.com/products")
//     console.log(await data.json());
//     }
//     catch(err){
//         console.log(err);
        
//     }
    
// }
// myfetch()

// async function myfetch() {
//   try {
//     const data = await fetch("https://fakestoreapi.com/products");

//     if(!data.ok){
//         throw new Error(" failed to fetch")
//     }

//     console.log(await data.json());
//   } catch (err) {
//     console.log(err.message); // logs network or parsing error
//   }
// }

// myfetch();



// function myPromise(){
//     return new Promise((resolve,reject)=>{
       
//         setTimeout(()=>{
//              let test = true;

//         if(test){
//             resolve("test is reslved!!")
//         }else{
//             reject("test have error")
//         }
//         },2000)
//     })
// }

// myPromise().then(data => console.log(data))
//         .catch(error => console.log(error))


// function myfetch(){
//     return new Promise((resolve, reject)=> {
//          fetch("https://fakestoreapi.com/products/category/jewelery")
//          .then(data =>  { retrun data.json())
//          .catch(re)
//     )}


// function myfetch(){
//     return new Promise((resolve, reject)=> {
//         fetch("https://fakestoreapi.com/products")
//         .then(data => resolve(data.json()))
//         .catch(error => reject(error))

//     })
// }
// myfetch().then(data => console.log(data))
//         .catch(error => console.log(error))

// function myfunction(){
//     return new Promise((resolve, reject)=> {
//         fetch("https://fakestoreapi.com/products")
//         .then(response => {
//             if(!response.ok){
//                 throw new Error("failed to fetch")
//             }
//             return response.json()
//         })
//         .then(data =>resolve(data))
//         .catch(error => reject(error))
 
//     })
// }

// myfunction().then(result => console.log(result))
//             .catch(error => console.log(error.message))

// without new promise
// function myfunction(){
//      fetch("https://fakestoreapi.com/products")
//      .then(response => {
//         if(!response.ok){
//             throw new Error("failed to fethc the data ")
//         }
//         return response.json()
//      })
//      .then(data => console.log(data))
//      .catch(error => console.log(error.message))

     
// }

// myfunction()


// async

// async function myfetch(){
//     const result = await fetch("https://fakestoreapi.com/products")
//     console.log ( await result.json())

// }
// myfetch()

// async function myfetch(){
//     const data = await  fetch("https://fakestoreapi.com/products/1")
//     // console.log(data);
    
//     const result =  await data.json()
//     console.log(result);
    
// }
// myfetch()


async function myfetch2(id) {
    try{
        const response = await fetch(`https://fakestoreapi.com/products/${id}`)
        if(!response.ok){
            throw new Error("some problem")
        }
        const data = await response.json()
        console.log(data)
    }
    catch(error){
        console.log(error.message)
    
    }
}
myfetch2(2)


// async function myfetch2(id) {
//   try {
//     const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    
//     if (!response.ok) {
//       throw new Error("Some problem");
//     }

//     const data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.log(error.message);
//   }
// }

// myfetch2(2);
