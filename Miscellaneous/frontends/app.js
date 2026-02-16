// let arr =[1,2,3];
// let arr2 = [1,2,3];
// arr.sayHello=()=>{
//     console.log("hello");
// }
// arr.__proto__.push = (n)=>{
//     console.log("pushing",n);
// }

const { prototype } = require("events");

// //factory function
// function PersonMaker(name,age){
//     const person ={
//         name:name,
//         age:age,
//         greet:function(){
//             console.log(`hello I am ${this.name}`);
//         },
//     };
//     return person;
// }

//let p1=PersonMaker("Adam",30);
//p1.greet();

//constructors-doesn't return anything and start with capital letter

// function Person(name,age){
//     this.name=name;
//     this.age= age;

// }
// Person.prototype.talk = function(){
//     console.log(`Hello I am ${this.name}`);
// }

// let p1=new Person("Adam",30);
// let p2=new Person("Bob",25);
//does same work as factory function

//classes - classes are a template for creating objects the constructor method is a special method of a class for creating and initializing an object created with a class
// class Person{
//     constructor(name,age){
//         this.name=name;
//         this.age= age;
//     }
//     talk(){
//         console.log(`Hello I am ${this.name}`);
//     }
// }

//inheritance---

class Person{
    constructor(name,age){
        this.name=name;
        this.age= age;
    }
    talk(){
        console.log(`Hello I am ${this.name}`);
    }
}

class Student extends Person{
    constructor(name,age,rollNo){
    super(name,age);//calls parent constructor
        this.rollNo= rollNo;
    }
   
}
let stu1=new Student("adam",25,95);

class Teacher extends Person{
    constructor(name,age,salary){
        super(name,age);//calls parent constructor
    }
    teach(){
        console.log(`I am ${this.name} and I teach`);
    }
}