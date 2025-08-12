// let name  ="kushal"
// console.log(name)
// console.log(typeof name)
// console.log(name.lentgh);


// let abc = ["abc","defe","dfdfger"]
// console.log(abc);
// console.log(abc.length);

// let arr = [10, 6, 8, 5, 3, 4, 1];
// // let uniqueSet = new Set(arr);
// let uniqueSet = [...new Set(arr)]

// console.log(uniqueSet); 

// let arr = [10,6,8,5,3,4,1]

// for(let i =0 ; i< arr.length-1 ; i++){

//     for(let j =0 ; j< arr.length-i-1 ; j++){

//         if(arr[j] > arr[j+1]){
//             let temp = arr[j]
//             arr[j] = arr[j+1]
//             arr[j+1]= temp
//         }

//     }

// }
// console.log(arr);

// let arr =[10,20,10,4,5,7,3,4,5,6]
// // let res =[...new Set(arr)]
// // console.log(res);

// let res =[]

// for(let i =0 ; i< arr.length ; i++){
//     let exist = false;
//     for(let j=0 ; j<res.length ; j++){
//         if(arr[i]=== res[j]){
//             exist = true;
//             break;
//         }
        
//         }
//         if(!exist){
//             res.push(arr[i])
//     }
// }
// console.log(res);


// let string = "helloworld!"
// let res = [...new Set(string)].join("")
// console.log(res);


// let  arr=  [1, 2,3,4,5,6,6,7,8]
// let result =[]

// for(let i=0; i< arr.length; i++){
//     result.push(arr[i])

//     if((i+1)%3 === 0){
//         result.push(0)
//     }
    
// }
// console.log(result);


// let string = "kushal dgtd df"
// let res = ''

// for(let i=string.length-1 ; i>=0 ; i--){
//     res+=string[i]

// }
// console.log(res);


// let array  = [1,2,3,3,5,2,1,7,6,8,7,8]
// let count= {}

// for(let i=0; i<array.length ; i++){
//     let item = array[i]

//     if(count[item]){
//         count[item]+=1;
//     }else{
//         count[item]=1
//     }

// }
// console.log(count);


function capitalize(arr){
    let result =[]

    for(let i=0 ; i< arr.length ; i++){
        let word = arr[i]
        let capitalize = word[0].toUpperCase()

        for(let j=1 ; j<arr.length ; j++){
            capitalize +=word[j]
        }
        result.push(capitalize)
    
    }
    return result
}

let arr = ["abc" , "dfe" ,"xyz"]

console.log(capitalize(arr));
