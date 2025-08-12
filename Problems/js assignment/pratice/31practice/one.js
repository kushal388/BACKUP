//  1)
/*
let arr = [10,20,30,50,6,75,34,33]

let max = arr[0]
let min = arr[0]


for(let i=0 ; i< arr.length ;i++){
    if(arr[i] > max){
        max = arr[i]
    }
    else if(arr[i]< min){
        min  = arr[i]
    }
}

console.log(max);
console.log(min);
*/


/*
let arr = [10,6,8,5,3,4,1]

// console.log(arr.sort());
// let sort1 = arr.sort((a, b) => a - b);
let sort2 = arr.sort((a,b)=>  b-a)
// console.log(sort1);
console.log(sort2);


// for(let i =0 ; i< arr.length-1 ; i++){
  
//     for(let j=0; j< arr.length-i-1 ; j++){
//         if(arr[j]> arr[j+1]){
//             let temp = arr[j];
//             arr[j] = arr[j+1]
//             arr[j+1] = temp
//         }

//     }
   
    
// }

//  console.log(arr);

*/

/*  
// 4 
let arr =[10,20,10,4,5,7,3,4,5,6]

// let arr =[10,20,10,4,5,7,3,4,5,6]
// let res =[...new Set(arr)]
// console.log(res);



for(let i=0 ; i< arr.length ; i++){
    let exist;
    for(let j=0; j<res.length ; j++){
        if(arr[i] == arr[j]){
            exist= true;
            break;
        }
       
       
    }
     if(!exist){
            res.push(arr[i])
     }
}
console.log(res);

 */


// 5

// let string = "helloworld!"
// let res = [...new Set(string)].join("")
// console.log(res);


// let str="HELLOWORLD"
// let unni="";
// for(let char of str){
//     if(!unni.includes(char)){
//         unni+=char;
//     }
// }
// console.log(unni);

/*
let string = "helloworld!"
let res = ''

for(let i=0 ; i< string.length ; i++){
    let exist;
    for(let j=0; j<res.length ; j++){
        if(string[i] == string[j]){
            exist= true;
            break;
        }
       
       
    }
     if(!exist){
            res+=string[i]
     }
}
console.log(res);
*/

// 
/*
let arr =[10,20,30,[40,60,[40,65,[234,754],87],43,65]]
 let flat = []
function flaten(arr){
   

    for(let  i=0 ; i< arr.length ; i++){
        if(Array.isArray(arr[i])){
            flaten(arr[i])
        }else{
            flat.push(arr[i])
        }
    

    }
    return flat
}

console.log(flaten(arr));
*/

// 2nd largest in 
//  let arr =[10,30,54,56,43,75]

//  let first = -Infinity;
// let second = -Infinity;

// for(let i=0 ; i<arr.length ;i++){
//     let num = arr[i]

//     if(num > first){
//         second = first;
//         first = num;
//     }else if(num > second && num < first){
//         second = num
//     }
// }
// console.log(second);


//  let arr =[10,30,54,56,43,75]
//  let first = -Infinity;
// let second = -Infinity;
// let third = -Infinity;

// for(let i=0 ; i<arr.length ;i++){
//     let num = arr[i]

//     if(num > first){
//         third = second
//         second = first;
//         first = num;
//     }else if(num > second && num < first){
//         third = second
//         second = num
//     }
//     else if(num > third && num < second){
//         third = num
//     }
// }
// console.log(second,third);


//  let arr =[10,30,54,56,43,75]

// 11 ) 11)	program for adding zeros after 3 values in array 
// a.	Example: [1, 2,3,4,5,6,6,7,8]
// b.	Output: [1, 2,3,0,4,5,6,0,6,7,8,0]

//  let arr = [1, 2,3,4,5,6,6,7,8]
//     let res = arr.map(n => )

/*
    let arr = [1, 2,3,4,5,6,6,7,8]
    let res = []

    for(let i=0 ; i< arr.length ; i++){
        
       res.push(arr[i])

       if((i+1)%3 ===0 ){
        res.push(0)
       }
 

    }

    console.log(res);
    
 */

// 12 Reverse a string a without using built in method
/*
let string = "kushal"
let res = ''


for(let i =string.length-1 ; i>=0 ;i--){
    res+=string[i]


}
console.log(res);
*/

/*
let str = "my name is KSuhal"
let res = str.split('').reverse().join('')
console.log(res);
*/

//13) Write a function to return a fibonacci series

// function fibonacci(num){
//     let a =0 ;
//     let b =1 ;
//     for(let i=0 ; i< num ; i++){
//         console.log(a);
//         [a,b]=[b,a+b]
//     }
// }
// fibonacci(5)

// function fibonacci(num){
//     let a =0 ;
//     let b =1 ;
//     for(let i=0; i< num ; i++){
//         console.log(a);
//         let temp = a+b;
//         a=b;
//         b=temp
       
        
//     }

// }
// fibonacci(3)


// 14)	Implement a deep clone(copy) function in JavaScript that creates a copy of a nested object or array without any reference to the original


// let original = {
//     name : "Kushal",
//     address : {
//         city : "blore"
//     }


// }

// // let shallow = {...original}
// // let shallow = Object.assign(original)
// shallow.address.city = "sira"

// console.log(original);
// console.log(shallow);


// let original = {
//     name : "Kushal",
//     address : {
//         city : "blore"
//     }
// }

// let depp = JSON.parse(JSON.stringify(original))
// depp.address.city = "sira"

// console.log(original);
// console.log(depp);


// 15)	write a function to find how many times an elements are repeated in an array [1,2,3,3,5,2,1,7,6,8,7,8] and in string "abcdaabdlfjl'
/*
let array  = [1,2,3,3,5,2,1,7,6,8,7,8]
let count= {}

for(let i=0; i<array.length ; i++){
    let item = array[i]
   

    if(count[item]){
        count[item]+=1
    }else {
        count[item] =1
    }

}
console.log(count);

for(let el in count){
    console.log(el ,"occurs", count[el]);
    
}
*/

// 16)	write a function to capitalize the each words first letter to capital 
// Ex : ['abc','def','ghi']
// a.	output : ['Abc', 'Def','Ghi"]

// let arr =  ['abc','def','ghi']
// let res =[]

// for(let i=0 ; i< arr.length;i++){
//     let word =arr[i]
//     let capital = word[0].toUpperCase()

//     for(let j=0; i<arr.length ; j++){
//         capital+=word[j];
//     }
//     res.push(capital)

// }

// console.log(res);


// let array = ['abc','def','ghi']
// let res = []


// for(let)


// function capitalize(string){
//     let result = ""

//     if(string.legth === 0){
//         return result;
//     }

//     let firstletter = string.charCodeAt(0)
//     if( firstletter >97  && firstletter<122){
//         result+=String.fromCharCode(firstletter -32)
//     }else{
//         result+= firstletter
//     }

//     for(let i=1; i<string.length ;i++){
//         result+=string[i]
//     }
//     return result
// }

// console.log(capitalize("kushal"));


//17) Ex : ['abc','def','ghi']
// a.	output : ['Abc', 'Def','Ghi"]

// function capital(arr){
//     let res = []

//     for(let i= 0 ; i<arr.length ; i++){
//         let str =arr[i]
//         let resStr=''

    
//         let firstletter = str.charCodeAt(0)
//         if(firstletter >= 97 && firstletter <= 122){
//             resStr+=String.fromCharCode(firstletter-32)
//         }else{
//             resStr+=firstletter
//         }

//          for(let i=1; i<str.length ;i++){
//                 resStr+=str[i]
//             }
//      return res.push(resStr)
//     }
    

// }

// let arr = ['abc','def','ghi']
// console.log(capital(arr));


// let arr = ['abc','def','ghi']
// let res = []


// for(let i= 0 ; i<arr.length ; i++){
//         let str =arr[i]
//         let resStr=''

//         let firstletter = str.charCodeAt(0)
//         if(firstletter >= 97 && firstletter <= 122){
//             resStr+=String.fromCharCode(firstletter-32)
//         }else{
//             resStr+=firstletter
//         }

//          for(let i=1; i<str.length ;i++){
//                 resStr+=str[i]
//             }
//       res.push(resStr)
// }
    
// console.log(res);



// 18 write a function to calculate the sum of total marks in an array of objects 
// a.	ex : [{sub:'Maths', marks:60},{sub:'Science', marks:70},{sub:'English', marks:90}]



// let arr =  [{sub:'Maths', marks:60},{sub:'Science', marks:70},{sub:'English', marks:90}]

// let total = 0
// for(let i=0; i<arr.length ;i++){
//     total+= arr[i].marks

// }
// console.log(total);

// let arr =  [{sub:'Maths', marks:60},{sub:'Science', marks:70},{sub:'English', marks:90}]
// let sum =0

// for (const element of arr) {
//         sum +=element.marks
    
// }

// console.log(sum)


// 23)	Write a JavaScript program that takes an array like [1, 1, 2, 3, 3, 3] and returns an object where the keys are the elements and the values are the count of how many times each element appears
// let arr = [1, 1, 2, 3, 3, 3,5,5,5]

// let count= {}

// for(let i =0 ; i< arr.length ; i++){
//     let item = arr[i]
    
//     if(count[item]){
//         count[item]+=1
//     }else{
//         count[item] =1
//     }
// }

// console.log(count);

// for (let el in count){
//     console.log(el ,"occurs" , count[el]);
    
// }

//23) Write a function to remove the duplicate from 2 arrays, let a = [1,2,3,4,5] let b = [5,3,7,8,9]
// let a = [1,2,3,4,5]
// let b = [5,3,7,8,9]
// let res = []


// for(let i=0 ; i<a.length;i++){
//     let exist = false;
//     for(let j=0; j<res.length ;j++){
//         if(a[i] === res[j]){
//             exist = true;
//             break;
//         } 
//     }
//     if(!exist){
//         res.push(a[i])
//     }
// }

// for(let i=0 ; i<b.length;i++){
//     let exist = false;
//     for(let j=0; j<res.length ;j++){
//         if(b[i] === res[j]){
//             exist = true;
//             break;
//         } 
//     }
//     if(!exist){
//         res.push(b[i])
//     }
// }


// console.log(res);

//6)	Write function to convert camelCase to snake_case

// let str = "camelCase";
// let res = ''

// for(let i = 0 ; i<str.length; i++){
//     let char = str[i]

//     let word = char.charCodeAt(0)
//     if(word >= 65 && word <=90 ){
//         res +="_" + String.fromCharCode(word + 32)
//     }
//     else {
//         res+= char
//     }

// }

// console.log(res);


  

// function camelToSnake(str){
//     let result = " "

//     for(let i =0 ; i< str.length ; i++){
//         let char = str[i]
//         let code = char.charCodeAt(0);

//         if(char >="A" && char <="Z"){
//             // result+= "_" + char.toLowerCase()
//             result += "_" + String.fromCharCode(code + 32);
//         }else{
//             result += char;
//         }
//     }
//     return result;
// }
// console.log(camelToSnake("camelCaseExample"));
// console.log(camelToSnake("isLoggedInActive"));





// //5)	Write function to convert  to snake_case to camelCase

// function snakeToCamel(str){

//     let result = ""
//     let toUpper = false;
//     for(let i=0 ; i<str.length ;i++){
//         let char = str[i]
//         let code = char.charCodeAt(0)
//         if(char === "_"){
//             toUpper = true   // set falg is true to convert nmextchar to uppercse
//         }else {

//             if(toUpper){
//                 // result += char.toUpperCase();
//                 result += String.fromCharCode(code - 32)
//                 toUpper = false;
//             }
//             else{
//                 result += char
//             }
//         }
//     }
//     return result
// }

// console.log(snakeToCamel("background_color"))
// console.log(snakeToCamel("is_logged_in"))
// console.log(snakeToCamel("kushal_chatur_vedi"))




// let str = "kushal_chatur_vedi_n_h"
// let res = ""
// let toUpper = false;

// for(let i=0 ; i< str.length ; i++){
//      let char = str[i]

//      let code = char.charCodeAt(0)

//      if(char === "_"){
//         toUpper = true;
//      }else{
//         if(toUpper){
//             res += String.fromCharCode(code -32)
//             toUpper = false;
//         }else{
//             res += char
//         }
//      }
// }

// console.log(res);




let str = "my name is kushal"


let res = ""
let word =""

for(let i=0 ; i<=str.length ; i++){

    if(str[i]=== " " || i===str.length ){

        for(let j=word.length-1 ; j>=0 ; j--){
            res+=word[j]
        }
        res+= " "
        word = ""
    }else{
        word+=str[i]
    }
}

console.log(res);
