const { log } = require("node:console")

// let arr =[1,2,3,4,5,6,7,8,9,10]
// let res =[]

// for(let i=0 ; i<arr.length ; i++){
//     if(i<=2){
//         // console.log("*")
//         res[i] = "*"
//     }
//     if(i>=3 && i<=8){
//         // console.log(arr[i]);
//         res[i]=arr[i]
        
//     }
//     if(i>=8 && i<=arr.length){
//         // console.log("*");
//         res[i]="*"
        
//     }
// }

// console.log(res);
// console.log(res.join(""));


// console.log("kushal");

/*
let str ="chaturvedi";
let res =""

for(let i =0; i<str.length; i++){
    let char = str[i]
    let code = char.charCodeAt(0)

    if((i+1)%2 == 0){
        res+= String.fromCharCode(code -32)
    }
    else{
        res+=char
    }
}

console.log(res);
*/

// let arr =[1,2,3,4,5,6,7,8,9,10]
// let res = []

// for(let i=0; i<arr.length ;i++){
//     if(i<2){
//         for(let i=0; i<2;i++){
//             res[i] = "*"
//         }
//     }
//     if(i>2 && i<arr.length-3){
//             for(let i=0; i>2 && i<arr.length-3 ;i++){
//             res[i] = arr[i]
//         }
//     }
//     else{
//         res[i]="*"
//     }
// }

// console.log(res);

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let res = [];

// for (let i = 0; i < arr.length; i++) {
//     if (i < 2) {
//         res[i] = "*"; // First two elements should be "*"
//     } else if (i >= 2 && i < arr.length - 3) {
//         res[i] = arr[i]; // Middle elements should be copied from `arr`
//     } else {
//         res[i] = "*"; // Last three elements should be "*"
//     }
// }

// console.log(res.join(""));

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let res1="";

// for(let i=0;i<arr.length;i++){

 
//    if(i>1  && i<arr.length-2){
//         res1+=arr[i]
//     }
//     else{
//       res1+="*"
//     }

// }
// console.log(res1);

// let number = 123456789;


// while(number>0){
//     let last_digit = num % 10

    
// }


let str = ["a" ,"b" ,"c" ,"d ","e"]
let num = [1,2,3,4,5]
let res = []




for(let i =0; i<str.length ; i++){
    for(let j =0; j<num.length ;j++){
       res[i] = str[i] +num[j]
    }
}
console.log(res);
