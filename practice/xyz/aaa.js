let name = "kushal is studying in itdefined"
let name_aa = name.split(' ')
// console.log(name_aa);

let res = []

for(let i=0; i<name_aa.length; i++){

    let char = name_aa[i]

    // res[i] = char
    if(char.length>4){
        
        // res[i]=  char[0].toUpperCase() + char.slice(1)
        res[i] = char[0].toUpperCase() + char.slice(1)
        
        

    }
    
    else{
        res[i]=char

    }
  
}

console.log(res);


