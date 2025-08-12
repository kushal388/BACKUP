// console.log(null ?? "default");
// console.log(undefined ?? "default");

// console.log( "default"?? "null");
// console.log( "default "?? "undefined");

// console.log(0 ?? "default");
// console.log(0 ?? "default");

// let x = 5;

// function show(){
//     let y =3;
//     console.log(x+y);
// }

// show()

// let a =1
// function outer(){
//     let b=2;
//     function inner(){
//         console.log(a+b)
//     }
//     return inner
// }
// outer()();

// let out ="kush"
// function outer() {
//     let some = "äbc";
//     console.log(out);

//     function inner() {
//         console.log(some);
//     }
// // ← This line is important
// }
// if
// outer();



// Promise.resolve(1)
//   .then(x => x + 1)
//   .then(x => { throw new Error("Oops"); }) 
//   .then(x => console.log(x)) 
//   .catch(err => console.log(err.message));    // oops


// const obj = {
//   name: "JS",
//   getName: function () {
//     return this.name;
//   }
// };

// const getName = obj.getName;
// console.log(getName());  // undefined


// const obj = {
//   name: "JS",
//   getName: function () {
//     return this.name;
//   }
// };

// const getName = obj.getName.bind(obj)
// console.log(getName());  // JS

// const obj = {
//   name: "JS",
//   getName: function () {
//     return this.name;
//   }
// };

// const getName = obj.getName();
// console.log(getName);  // js

// const obj = {
//   value: 10,
//   show: function() {
//     console.log(this.value);
//   }
// };
// obj.show(); // 10

// const obj = {
//   value: 42,
//   getValue: function() {
//     return this.value;
//   }
// };
// const get = obj.getValue;
// console.log(get());  // undefiend

// const obj = {
//   a: 5,
//   method: () => console.log(this.a)
// };
// obj.method(); // undfined


// const obj = {
//   a: 5,
//   method: function() {
//     const inner = () => console.log(this.a);
//     inner();
//   }
// };
// obj.method(); // 5


// const obj = {
//   a: 5,
//   method: function() {
//     function inner() {
//       console.log(this.a);
//     }
//     inner(); 
//   }
// };
// obj.method(); // undefiend



class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log("Hello " + this.name);
  }
}

const p = new Person("Bob");
const greet = p.greet;
greet() // hello undeined


// const obj = {
//   a: 5,
//   method: function() {
//     const inner = () => console.log(this.a);
//     inner();
//   }
// };
// obj.method(); // 5


// function outer() {
//   let a = 3;
//   return function() {
//     console.log(a);
//   };
// }
// // const inner = outer();
// // inner();
// or
// outer()() // 3


// let x = 10;
// function foo() {
//   let x = 20;
//   console.log(this.x);
// }
// foo(); // undeifend // in wondows =>10

// How to ensure this.x is 10 inside foo()
// function foo(){
//     console.log(this.x)
// }
// const context = {x :10};
// foo.call(context)  // 10

// const obj = {
//   name: "JS",
//   greet: () => console.log(this.name)
// };
// obj.greet(); //undefined


// let name = "john"
// const obj = {
//   name: "JS",
//   greet: () => console.log(this.name)
// };
// obj.greet(); // undefiend

// const obj = {
//   name: "JS",
//   greet: function() {
//     const inner = () => console.log(this.name);
//     inner();
//   }
// };
// obj.greet();// js

// use .call() to make this log "Hello, Alice"
// function greet() {
//   console.log("Hello, " + this.name);
// }

// const person = { name: "Alice" }
// greet.call(person); // Hello, Alice

// function greet() {
//   console.log("Hello, " + this.name);
// }

// const person = { name: "Alice" }
// greet.apply(person); 
    
    
// Fix this output using .bind():

// const car = {
//   brand: "Toyota",
//   getBrand: function() {
//     return this.brand;
//   }
// };
// const brand = car.getBrand.bind(car);
// console.log(brand()); // toyata

// const obj = {
//   count: 0,
//   increment: function() {
//     setTimeout(function() {
//       this.count++;
//       console.log(this.count);
//     }, 1000);
//   }
// };
// obj.increment(); // NAN

// fix by arrow
// const obj = {
//   count: 0,
//   increment: function() {
//     setTimeout(() => {
//       this.count++;
//       console.log(this.count);
//     }, 1000);
//   }
// };
// obj.increment(); // 1

// fix1
// class Person {
//   constructor(name) {
//     this.name = name;
//   }

//   greet() {
//     console.log("Hello " + this.name);
//   }
// }

// const p = new Person("Bob");
// p.greet();  // Hello Bob


// const person = {
//   name: "Rick",
//   sayHi() {
//     console.log(`Hi, I'm ${this.name}`);
//   }
// };

// const speak = person.sayHi;
// speak(); //Hi, I'm undefined



// const person = {
//   name: "Rick",
//   sayHi : () => {
//     console.log(`Hi, I'm ${this.name}`);
//   }
// };

// const speak = person.sayHi;
// speak(); //Hi, I'm undefined

// var name = "Global";
// const obj = {
//   name: "Local",
//   say: function() {
//     return function() {
//       console.log(this.name);
//     };
//   }
// };
// obj.say()();

// var name = "Global";
// const obj = {
//   name: "Local",
//   say: function() {
//     return () => {
//       console.log(this.name);
//     };
//   }
// };
// obj.say()(); // local


// console.log([] == false);  // true 
// //[]=? "" => 0

// console.log(Boolean({})) // true
// // {} =>truthy

// console.log({} == false) // false
    
// console.log(null == false) // false

// console.log(null === undefined)// false // null return type object

// console.log(null == undefined); // true
// console.log(null === undefined); // false

// console.log("5" - 2); // 3 - froece numberic
// console.log("5" + 2); // 52 + force string

// console.log("5" * 2)  // 10
// console.log("5" / 2) // 2.5

// let a = [1] + 1; //[]=""
// console.log(a); // 11
// console.log(typeof a); // string

// console.log(null ?? "default"); // default
// console.log(0 ?? "default");  // 0
// // nullish coalescing operatoer  null or undeifned on left => right will be answer

// console.log([] == ![]); // ![] => false
// //[] =>"" => 0
// // ao true


//  sql 


/*
1) SELECT * FROM employees WHERE salary = NULL;  
  ==========>  No output
               always use IS NULL

2) SELECT department, COUNT(*) 
    FROM employees 
    HAVING salary > 50000;

    ==> should have use where  or groupbefore using having

3)IN vs EXISTS with NULLs
    ==>If the subquery returns NULL, comparison may fail silently.

            IN (NULL) is always false.

     ==> EXISTS handles NULL better than IN       

*/



    


