// // let color ='green';
// // if(color == 'red'){
// //     console.log('stop');
// // }
// // if(color == 'yellow'){
// //     console.log('slow down');
// // }
// // if(color == 'green'){
// //     console.log('go');
// // }


// // let size='S';
// // if(size == 'XL'){
// //     console.log('price is Rs.250');
// // }
// // else if(size == 'L'){
// //     console.log('price is Rs.200');
// // }
// // else if(size == 'M'){
// //     console.log('price is Rs.100');
// // }
// // else if(size == 'S'){
// //     console.log('price is Rs.50');
// // }


// // let string = 'australia';
// // if(string[0] == 'a' && string.length >3){
// //     console.log('good string');
// // }
// // else{
// //     console.log('not good string');
// // }


// // let num =12;
// // if(num % 3 === 0 &&(num + 1 ===15 || num - 1 === 11)){
// //     console.log('safe');
// // }
// // else{
// //     console.log('unsafe');
// // }//it will print safe beacause brackets will be solved first here 12%3 === 0 is true then 12+1 != 15 {which means false} || 12-1=11{which is true} so F||T= T then T && T = T


// // if(true){//false/0/1
// //     console.log("it has true value");
// // }
// // else{
// //     console.log("it has false value");
// // }
// // falsy value----> false,0,-0,on(BigInt),NaN,undefined,null,""
// // truthy value----> true,{},[],1,-1,Infinity,-Infinity,"0","false"," ",function(){},new Date(),-0n,eveything else;
// // switch same as c++


// // let num = "2";
// // switch(num){
// //     case "1":
// //         console.log("Monday");
// //         break;
// //     case "2":
// //         console.log("Tuesday");
// //         break;
// //     case "3":
// //         console.log("Wednesday");
// //         break;
// //     case "4":
// //         console.log("Thrusday");
// //         break;
// //     case "5":
// //         console.log("Friday");
// //         break;
// //     case "6":
// //         console.log("Saturday");
// //         break;
// //     case "7":
// //         console.log("Sunday");
// //         break;
// //     default:
// //         console.log("Invalid input");
// //         break;
// // }


// // alert("something is wrong");
// // console.error("this is an error msg");
// // console.warn("this is a warning msg");


// // Prompt can take input from user
// // let roll=prompt("enter your roll number");
// // console.log(roll);
// // roll *= 2;
// // console.log(roll);
// // let firstname = prompt("Enter your first name");
// // let lastname = prompt("Enter your last name");
// // let msg = "welcome " + firstname +" " + lastname +"!";
// // alert(msg);


// // let num = 40;     //q-1
// // if(num % 10 == 0){
// //     console.log("good");
// // }
// // else{
// //     console.log("bad");
// // }


// // let name = prompt("enter your name");    //q-2
// // let age = prompt("enter your age");
// // alert(name +" "+ "is"+" " + age +" " +"years old");


// // let month = prompt("enter the month");   //q-3
// // switch(month){
// // case "quater1":
// //     console.log("January, February, March");
// //     break;
// // case "quater2":
// //     console.log("April, May, June");
// //     break;
// // case "quater3":
// //     console.log("July, August, September");
// //     break;
// // case "quater4":
// //     console.log("October, November, December");
// //     break;
// // default:
// //     console.log("Invalid input");
// //     break;
// // }


// // let string = prompt("enter the string"); //q-4
// // if(string[0] =='a' || string[0] =='A' && string.length >5){
// //     console.log("golden string");
// // }
// // else{
// //     console.log("not golden string");
// // }


// // let num1 = prompt("enter a number 1 : ");    //q-5
// // let num2 = prompt("enter a number 2 : ");
// // let num3 = prompt("enter a number 3 : ");
// // if(num1 > num2 && num2 > num3){
// //     console.log("num1 = "+ " "+ num1+" "+ "is the largest number");
// // }
// // else if(num2 > num1 && num2 > num3){
// //     console.log("num 2 ="+" "+num2 + " " + "is the largest number");
// // }
// // else if(num3 > num1 && num3 > num2){
// //     console.log("num3 = " + " " + num3 + " " + "is the largest number");
// // }
// // else{
// //     console.log("all numbers are equal or invalid input");
// // }


// // let num1 = 45123;//q-6
// // let num2 = 123;
// // if((num1 % 10)== (num2 %10)){
// //     console.log("last digit is same");
// // }
// // else{
// //     console.log("last digit is not same");
// // }
// // let msg = "    hel  lo    ";


// // let password = prompt("set your password");
// // let newPass = password.trim()
// // console.log(password);
// // console.log(newpassword);


// // let msg = "   hello   ";
// // let newmsg = msg.trim().toUpperCase().slice(0,3);//msg chaining
// // console.log(newmsg); // "HEL"


// // let msg = "   hello   ";
// // let newmsg = msg.trim().toUpperCase().slice(-4);//5(-4) =1----> 1=e
// // console.log(newmsg); // "HEL"


// // let str = "I Love JavaScript";
// // let newstr= str.replace("Love","do").repeat(3);


// // let msg = "help!";
// // let newmsg = msg.trim().toUpperCase();
// // console.log(newmsg); // "HELP!"


// // let name ="ApnaCollege";
// // newname = name.slice(4,9);
// // newname2 =name.replace("Apna","our");
// // name2 =name.slice(4).replace("l","t").replace("l","t");
// // console.log(newname);


// // let students = ["aman","shradha","rajat"];
// // console.log(students[1][1]);


// // let info = ["shradha","a",89.9];
// // console.log(info);


// // let emotyArray = [];
// // console.log(emotyArray.length); // 0


// // let fruits = [
// //     "apple", 
// //     "banana", 
// //     "cherry", 
// //     "date", 
// //     "elderberry"
// // ];
// // console.log(fruits); 
// // fruits[2] = "kiwi";
// // console.log(fruits); // ["apple", "banana", "kiwi", "date", "elderberry"]
// // fruits[10] ="papaya";
// // console.log(fruits); // ["apple", "banana", "kiwi", "date", "elderberry", <5 empty items>, "papaya"]


// // let cars = ["maruti","BMW","audi","benz"];


// // cars.push("toyota");//add at last
// // console.log(cars); // ["maruti", "BMW", "audi", "benz", "toyota"]


// // cars.pop();//delete last element
// // console.log(cars); // ["maruti", "BMW", "audi", "benz"]


// // cars.unshift("honda");//add at start
// // console.log(cars); // ["honda", "maruti", "BMW", "audi", "benz", "toyota"]


// // cars.shift();//delete first element
// // console.log(cars); // ["maruti", "BMW", "audi", "benz"]


// // let months = ['january','july','march','august'];
// // months.shift();
// // months.shift();
// // months.unshift('june');
// // months.unshift('july');


// // console.log(months);


// // let primary = ["red", "green", "blue"];
// // let secondary = ["orange", "purple", "green"];
// // primary.indexOf("green"); // 1
// // primary.includes("pink");//false
// // let all = primary.concat(secondary); // ["red", "green", "blue", "orange", "purple", "green"]
// // console.log(all); // ["red", "green", "blue", "orange", "purple", "green"]
// // console.log(primary); // ["red", "green", "blue"]
// // primary.reverse(); // ["blue", "green", "red"]
// // console.log(primary); // ["blue", "green", "red"]


// // // all.slice(1,3);
// // // // (2) ['green', 'blue']
// // // all.slice(-2);
// // // // (2) [ 'purple','green']


// // //slice-returns copy of element
// // //splice-changes in original array
// // all.splice(1, 2, "yellow", "pink");
// // console.log(all);


// // let squares =[25,16,4,49,36,9]
// // squares.sort();//first convert in string & then sorts;


// // console.log(squares);


// // let js =['c','c++','html','javascript','python','java','c#','sql'];
// // js.reverse();
// // console.log(js); // ['sql', 'c#', 'java', 'python', 'javascript', 'html', 'c++', 'c']
// // console.log(js.indexOf('javascript'));


// // let arr = ['january', 'july', 'march', 'august'];
// // arr.splice(0, 2, "july", "june");
// // console.log(arr); // ['july', 'june', 'march', 'august']


// // let nums=[[2,4],[3,4]];
// // console.log(nums[0][1]); // 4
// // console.log(nums);


// // let num=[7,9,0,-2];
// // console.log(num.slice(0,3));
// // console.log(num.slice(1,4));


// // let string=["s"];
// // if(string ==""){
// //     console.log("string is empty");
// // }
// // else{
// //     console.log("string is not empty");
// // }


// // let str = prompt("enter the character in upper/LOwer case");
// // let idx = prompt("enter the index of character you want to check");
// // idx = parseInt(idx); 


// // if(str[idx] == str[idx].toLowerCase()){
// //     console.log("character is in lowercase");
// // }
// // else if(str[idx] == str[idx].toUpperCase()){
// //     console.log("character is in uppercase");
// // }
// // else{
// //     console.log("character is not an alphabet");
// // }


// // let str = prompt("Enter a string");
// // console.log(`originalstring=${str}`);
// // console.log(`stringwithoutspaces=${str.trim()}`);
// // // console.log(str.trim);


// // rr=["hello",'a',23,64,99,-6];
// // letitem=64;
// // if(arr.indexOf(item)!=-1){
// //     console.log("elementexistsinarray");}
// //     else{
// //         console.log("elementdoesn'texistinarray");
// //     }


// // for(let i = 2; i <= 10; i + 2){
// //     console.log(i);
// // }


// // for(let i = 10; i>=2;i-2){
// //     console.log(i);
// // }//backward-10-8-6-4


// // let num =prompt("write a number");
// // num = parseInt(num);//convert string into integer;
// // for(let i = num; i<=num*10;i+num){
// //     console.log(num);
// // }


// // for(let i=1;i<=3;i++){
// //     console.log(`outer loop ${i}`);
// //     for(let j=1;j<=3;j++){
// //         console.log(j);
// //     }
// // }


// // const favmovie = "avatar";
// // let movie = prompt("Enter your favourite movie");
// // while((favmovie != movie)&& (movie !="quit")){
// //     console.log("Try again");
// //     movie = prompt("Enter your favourite movie");
// // }
// // if(movie == favmovie){
// //     console.log("You guessed it right!");
// // }


// // const favmovie = "avatar";
// // let movie = prompt("Enter your favourite movie");
// // while((favmovie != movie)){\
// //     if(movie == "quit"){
// //         console.log("You quit the game");
// //         break;
// //     }
// //     console.log("Try again");
// //     movie = prompt("Enter your favourite movie");
// // }
// // if(movie == favmovie){
// //     console.log("You guessed it right!");
// // }


// // let i=1;
// // while(i<=5){
// //     if(i==3){
// //         break;
// //     }
// //     console.log("i");
// //     i++; // increment i by 1
// // }


// // console.log("we used break at 3");


// // let fruits = prompt("Enter your favourite fruits separated by commas");
// // let fruitsArray = fruits.split(",");
// // for(let i = 0;i < fruitsArray.length ;i++){
// //     console.log(fruitsArray[i]);
// // }


// // let heroes=prompt("Enter your favourite heroes separated by commas1");
// // let heroesArray = heroes.split(",");
// // let heroes2=prompt("Enter your favourite heroes separated by commas");
// // let heroesArray2 = heroes2.split(",");


// // for(let i=0;i<heroesArray.length;i++){
// //     console.log(`list ${i}`);
// //     console.log(heroesArray[i]);

// // }
// // for(let j=0;j<heroesArray2.length;j++){
// //     console.log(`list ${j}`)
// //     console.log(heroesArray2[j]);
// // }


// // let input = prompt("Enter nested array (use ';' to separate arrays and ',' to separate elements)\nExample: Ironman,Spiderman;Batman,Superman");
// // let rows = input.split(";");  // Step 1: Split into rows
// // let nestedArray = [];         // Step 2: Create empty nested array
// // for (let i = 0; i < rows.length; i++) {
// //     let innerArray = rows[i].split(","); // Step 3: Split each row into elements
// //     nestedArray.push(innerArray);        // Step 4: Push into outer array
// // }
// // console.log("Nested Array:", nestedArray);


// // let fruits= prompt("enter the fruits");
// // let fruitsArray = fruits.split(",");
// // for(fruit of fruitsArray){
// //     console.log(fruit);
// // }


// // let input = prompt("Enter nested array (use ';' to separate arrays and ',' to separate elements");
// // let  rows= input.split(";");
// // let  nestedArray = [];
// // for(list of nestedArray){
// //     let innerArray = rows[i].split(",");
// //     nestedArray.push(innerArray);
// //     console.log(list)
// // }
// // console.log(list)


// // let heroes=[["super","jdfnjgndj","jkdfmks"],["sdiojfiojsfioji","kfjowi","ejwfoi"],["jdfejoi","ojdioa","jfojoiiS"]];
// // for(list of heroes){
// //     for(name of list){
// //         console.log(name);
// //     }
// // }


// // q-1

// // let arr =  [1,2,3,4,5,6,2,3];
// // let num =2;
// // for(let i=0;i<= arr.length;i++){
// //     if(arr[i]==num){
// //         arr.splice(i,1);
// //     }
// // }
// // console.log(arr);


// //q-2

// // let count = 0;
// // let number = prompt("enter your number:");
// // let copy = number;
// // while (copy > 0) {
// //     count++;
// //     copy = Math.floor(copy / 10);
// // }
// // console.log(count);


// // let sum =0;
// // let copy = number;
// // while(copy>0){
// //     digit = copy%10;
// //     sum += digit;
// //     copy = Math.floor(copy/10);
// // }
// // console.log(sum);


// // let factorial =1;
// // for(let i=1;i<=number;i++){
// //     factorial *= i;
// // }
// // console.log(factorial);


// // let arr =[1,2,3,4,5,6];
// // let largest = 0;
// // for(let i = 0;i<=arr.length;i++){
// //     if(largest < arr[i]){
// //         largest = arr[i];
// //     }
// // }
// // console.log(largest);


// // property =>(key,value) object literal- collection of properties(used to store keyed collection & complex entites
// // let delhi = {
// //     latitute : "28.7041 N",//key:value
// //     longitude : "77.1025 E"
// // };


// // const student ={
// //     name:"sparshi",
// //     age:20,
// //     marks:90,
// //     city:"Gwalior"
// // };


// //to change 
// // student.city = "Mumbai"
// //delete student.marks;


// // const post ={
// //     username: "@sparshijain",
// //     content:"this is my first post",
// //     likes:150,
// //     reposts:5,
// //     tags:["@apnaclg","@webdev"]
// // }
// // post["content"]
// //post.content


// //js automatically converts objects keys to strings.even if we made the number as a key,the number will be converted to string.
// // const obj ={
// //     1:"a",
// //     2:"b",
// //     3:"c",
// //     true:"c",
// //     null:"d",
// //     undefined:"e"
// // };


// //object of object


// // const classInfo ={
// //     aman:{
// //         grade:"A",
// //         city:"delhi"
// //     },
// //     priya:{
// //         grade:"A",
// //         city:"delhi"
// //     },
// //     neha:{
// //         grade:"A",
// //         city:"delhi"
// //     },
// // };

// //classInfo.aman.city
// //=> 'delhi'
// //classInfo.neha.city = "mumbai"
// //classInfo.neha.city
// //=> city : 'mumbai'


// //Array of object


// // const classInfo =[
// //     {
// //         name:"aman",
// //         grade:"A",
// //         city:"delhi"
// //     },
// //     {
// //         name:"priya",
// //         grade:"A",
// //         city:"delhi"
// //     },
// //     {
// //         name:"neha",
// //         grade:"A",
// //         city:"delhi"
// //     },
// // ];

// // classInfo
// // => (3) [{…}, {…}, {…}]
// // classInfo[0]
// // => {name: 'aman', grade: 'A', city: 'delhi'}
// // classInfo[0].name
// // => 'aman'

// //Math object
// // Math.PI
// // 3.141592653589793
// // Math.E
// // 2.718281828459045
// // Math.abs(num) => Math.abs(12)/Math.abs(-12)=>12
// // num
// //Math.pow(2,5)=>a**b
// //Math.floor(_)=>(5.5)== 5 round off nearest smallest int value
// // Math.ceil() => Math.ceil(5.5)=6 nearest larger
// // Math.random() => give any random number between 0 to 1 excluding 1


// //random integer generation
// // let num = Math.random();
// // num = num*10;//because we want to generate in the range of 1-10
// // num = Math.floor(num);
// // num=num+1;


// // let num = Math.random();
// // num = num*100;//because we want to generate in the range of 1-100
// // num = Math.floor(num);
// // num=num+1;
// // console.log(num)


// // let num = Math.random();
// // num = num*5;//because we want to generate in the range of 1-5
// // num = Math.floor(num);
// // num=num+1;
// // console.log(num)


// // let num = Math.random();
// // num = num*5;//because we want to generate in the range of 21-25
// // num = Math.floor(num);
// // num=num+21;
// // console.log(num)


// // let max = prompt("enter max number");
// // let random = Math.floor(Math.random() * max)+1;
// // console.log(num);

// // let num = Math.random();   //q-1
// // num = num *6;
// // num = Math.floor(num);
// // num = num +1;
// // console.log(num);

// // const obj ={      //q-2
// //     name: "audi",
// //     model:"s-500",
// //     color:"blue"

// // };
// // console.log(obj.name);


// // const obj ={          //q-3
// //     name:"rahul",
// //     age:20,
// //     city:"spain"
// // };
// // console.log(obj.city);
// // obj.city = "New York";
// // console.log(obj.city);
// // obj.country = "United States";
// // console.log(`country : ${obj.country}`);

// //functions --


// // function hello(){
// //     console.log("hiii");
// // }

// // hello();
// // hello();
// // hello();
// // hello();

// // function printName(){
// //     console.log("abc");
// //     console.log("sparshi");
// // }
// // printName();
// // printName();

// // function print1to5(){
// //     for(let i = 1;i<=5;i++){
// //         console.log(i);
// //     }
// // }
// // print1to5();


// // function isAdult(){
// //     let age = 18;
// //     if(age < 18){
// //         console.log("underage");
// //     }
// //     else if(age>= 18){
// //         console.log("adult");
// //     }
// //     else{
// //         console.log("invalid age");
// //     }
// // }
// // isAdult();


// // function rolldice(){
// //     let random = Math.floor(Math.random()*6)+1;
// //     console.log(random);
// // }

// // rolldice();
// // rolldice();
// // rolldice();
// // rolldice();
// // rolldice();


// // function printName(name){
// //     console.log(name);
// // }

// // printName("sparshi");
// // printName("shradha");

// // function printInfo(name,age){
// //     console.log(`${name}'s age is ${age}.`);
// // }
// // printInfo("sparshi", 20);

// // function calcAvg(a,b,c){
// //     let avg = (a+b+c)/3;
// //     console.log(avg);
// // }

// // calcAvg(2,4,6);

// // function printTable(n){
// //     for(let i=n; i<= n*10 ;i+=n){
// //         console.log(i);

// //     }
// // }
// // printTable(7);

// // function sum(a,b){
// //     return a+b;
// // }
// // console.log(sum(3,4));


// // function sum(a,b){
// //     return a+b;
// // }
// // console.log(sum(sum(3,4),2));

// // function sum (n){
// //     let sum =0 ;
// //     for(let i=1;i<=n;i++){
// //         sum += i;
// //     }
// //     return sum;
// // }
// // console.log(sum(100));

// // concatination of string

// // let str=["hii"," " ,"hello"," ","bye"," ","!"];
// // function concat(str){
// //     let result ="";
// //     for(let i=0;i<str.length;i++){
// //         result += str[i];
// //     }
// //     return result;
// // }

// // console.log(concat(str));


// // let greet = "hello";    //global scope
// // function changeGreet(){
// //     let greet = "namaste";   //function scope
// //     console.log(greet);

// //     function innerGreet(){
// //         console.log(greet);    //lexical scope
// //     }
// // }
// // console.log(greet);
// // changeGreet();

// //output will be hello namaste ;namaste will not be printed twice because innerGreet is never called


// //nameless function
// // let hello = function(a,b){
// //     return a+b;
// // }
// // console.log(hello(3,4));

// //higher order fn.
// // function multiplegreet (func,count){
// //     for(let i=1;i<= count;i++){
// //         func();
// //     }
// // }
// // let greet = function(){
// //     console.log("hello");
// // }
// // multiplegreet(greet,1000);

// // function multiplegreet (func,count){
// //         for(let i=1;i<= count;i++){
// //         func();
// // }
// // }
// // multiplegreet(function() {console.log("namaste")},100);


// //higher order functions return;
// // let func = oddeventest("odd");
// // func(1003);
// // function oddeventest(request){
// //     if(request == "odd"){
// //         return function(n){
// //             console.log(!(n%2 == 0));
// //         }
// //     }
// //     else if(request == "even"){
// //         return function(n){
// //             console.log(n&2 == 0);
// // }
// //     }
// //     else{
// //         console.log("wrong req");
// //     }
// // }



// // function oddOrEvenFactory(request){
// //     if(request == "odd"){
// //         let odd = function(n){
// //             console.log(!(n%2 == 0));
// //         }

// //         return odd;
// //     }  else if(request == "even"){
// //         let even = function(n) {
// //         console.log(n%2 == 0);
// //         }

// //         return even;
// //     } else {
// //         console.log("wrong request");
// //     }
// // };
// // let request ="odd";
// // let func = oddOrEvenFactory(request);
// // console.log(func(30001));


// // const calculator = {
// //     num:55,
// //     add:function (a,b){//key:value pair
// //         return a+b;
// // },
// // sub:function(a,b){
// //     return a-b;
// // },
// // mul:function(a,b){
// //     return a*b;
// // }
// // };
// // console.log(calculator.add(2,3));
// // console.log(calculator.sub(2,3));
// // console.log(calculator.mul(2,3));


// //q-5
// // function random(start,end){
// //     let random =Math.floor(Math.random()*(end-start)+1);
// //     console.log(random);
// // }
// // random(1,100);


// // q-4
// // function vowelcount(string){
// // let count= 0;
// // for(let i =0;i< string.length;i++){
// //     let char = string[i].toLowerCase();
// //     if(char == "a" ||char == "e" || char == "i" ||char == "o" ||char == "u"  ){
// //         count = count +1;
// //     }
// // }
// //     return count;
// // }
// // console.log(vowelcount("aeiou"));


// // q-3
// // function longestcount(string){
// // let count= 0;
// // for(let i =0;i< string.length;i++){
// //     let char = string[i].toLowerCase();
// //   if(char >= 'a' && char<= 'z'){
// //         count = count +1;
// //     }
// // }
// //     return count;
// // }
// // console.log(longestcount("australia"));


// // q-1
// // let arr =[1,2,3,4,5,6,7];
// // let num =2;
// // function largerele(arr,num){
// //     for(let i =0; i< arr.length;i++){
// //         if(arr[i] > num){
// //             console.log(arr[i]);
// //         }
// //         else{
// //             console.log(`no element greater than ${num}`);
// //         }
// //     }
// // }
// // largerele(arr,num);


// //q-2
// // let string = "abcdabcdefgggh";
// // function unique(string){
// //     let ans ="";
// //     for(let i=0;i<string.length;i++){
// //         let currchar = string[i];
// //         if(ans.indexOf(currchar) == -1){
// //             ans += currchar;
// //         }
// //     }
// //     return ans;
// // }
// // console.log(unique(string));


// // q-3
// // let country =["australia","germany","united states of america"];
// // function longeststring(country){
// //     let ans = "";
// //     for(let i = 0 ; i<country.length ; i++){
// //         if(country[i].length > ans.length){
// //             ans = country[i];
// //         }
// //     }
// //     return ans;
// // }
// // console.log(longeststring(country).length);
// // console.log(longeststring(country));


// // const student ={
// //     name:'sparshi',
// //     age: 23,
// //     eng:95,
// //     math:99,
// //     phy:90,
// //     getAvg(){
// //         let Avg = (this.eng + this.math + this.phy)/3; //this--->refers to obj current peice of code
// //         console.log(`${this.name} got avg marks = ${Avg}`);
// //     }
// // }

// // function getAvg(){
// //     console.log(this);
// // }
// // getAvg();
// //Window {window: Window, self: Window, document: document, name: '', location: Location, …}


// //try&catch statement
// // try{
// //     console.log(a);
// // }
// // catch{
// //     console.log("variable a")
// // }

// // console.log("hello");
// // console.log("hello");
// // try{
// //     console.log(a);
// // }
// // catch{
// //     console.log("caught an error..a is not defined")
// // }
// // console.log("hello2");
// // console.log("hello2");
// // console.log("hello2");

// // const func = (arg1,arg2) => {      //arrow function
// //     console.log(a+b);
// // }


// // const sum = (a,b)=>{
// // console.log(a+b);
// // };
// // sum(2,3);

// // const cube = (n) =>{
// //     console.log(n*n*n);
// // };
// // cube(4);

// // const pow =(a,b) =>{
// //     return a**b;
// // }
// // console.log(pow(2,3));

// // const func(arg1,arg2)=>();
// // const mul = (a,b) =>(
// //     a * b
// // );
// // console.log(mul(9,19));


// // const sum =(a,b) => a + b;
// // console.log(sum(2,19));


// //SET-TIMEOUT--wait for time to execute
// // setTimeout(() => {
// //     console.log("apna college")
    
// // }, 4000);
// // console.log("welcome to ");
// // setTimeout(() => {
// //     console.log("MY NAME IS SPARSHI");
// // }, 4500);

// //SET-INTERVAL--wait for time &execute again after that time
// // let id = setInterval(()=>{
// //     console.log("jain's");
// // },2000);
// // console.log(id);


// // let id2 = setInterval(()=>{
// //     console.log("sparshi");
// // },3000);
// // console.log(id2);

// // clearInterval(2); // to stop interval


// //THIS WITH ARROW FUNCTIONS

// // const student={
// //     name:"aman",
// //     marks:95,
// //     prop:this,//globalscope
// //     getname:function(){
// //         console.log(this);
// //         return this.name;
// //     },
// //     getmarks :() =>{
// //         console.log(this);//this means parent's scope
// //         return this.marks;
// //     }
// // };
// // student.getname;


// // let id=setInterval(() =>{
// //     console.log("hello");
// // },2000);
// // setTimeout(() => {
// //     clearInterval(id);
// //     console.log("clear interval ran");
// // }, 10000);


// // let arr=[1,2,3,4,5,6];
// // const arraAverage =(arr)=>{
// //     let array = 0;
// //     for(let i =0;i<= arr.length;i++){
// //         array=array+i;

// //     }
// //     return array/arr.length;
    
// // };
// // console.log(arraAverage(arr));


// // let num = prompt("enter the number:");
// // const iseven = (num)=>{
// //     if(num %2 == 0){
// //         console.log(`The entered number ${num} is even`);
// //     }
// //     else {
// //         console.log(`The entered number ${num} is not Even`);
// //     };
// // };
// // console.log(iseven(num));

// //for-each-print for eaach value

// // let  arr =[1,2,3,4,5];
// // arr.forEach((el) => {
// //     console.log(el);
// // });\

// // let print = (function(el){
// //     console.log(el);
// // });

// // let arr = [
// //     {
// //         name:"shradha",
// //         marks: 99,
// //     },
// //     {
// //         name:"aman",
// //         marks:89,
// //     },
// //     {
// //         name:"sparshi",
// //         marks:23,
// //     },

// // ];
// // arr.forEach((student) => {
// //     console.log(student.marks);
// // });

// //Map--takes single element and apply one by one and make new array for th returned value by callback
// // let num = [1,2,3,4,5];
// // let double = num.map(function(el){
// //     return el*2;
// // });
// // console.log(double);

// // let num = [1,2,3,4,5];
// // let double = num.map(function(el){
// //     return el*el;
// // });
// // console.log(`square of ${num} is ${double}`);

// // let arr = [
// //         {
// //             name:"shradha",
// //             marks: 99,
// //         },
// //         {
// //             name:"aman",
// //             marks:89,
// //         },
// //         {
// //             name:"sparshi",
// //             marks:23,
// //         },
    
// //     ];

// //     let gpa = arr.map((el)=>{
// //         return el.marks /10;
// //     });
// //     console.log(gpa);

// //filter fn-apply definition & returns new array;
// // let nums = [1,2,3,45,66,4,3,25,565,6,75,34];
// // let even = nums.filter((num) => (num % 2 == 0));
// // console.log(even);
// //EVERY-returns true if every element returns true else false;

// // [1,2,3,4].every((el)=>(el %2 == 0));//false
// // [2,4,6,8].every((el)=>(el %2 == 0));//true

// //SUM-returns true if some eleents return true
// // [1,2,3,4].some((el)=>(el %2 == 0))//true
// // [1,3].some((el)=>(el %2 == 0))//false

// //REDUCE -- reduces array to single value & value depends on reducer function inside reduce arr.reduce((accumulator,element));
// // [1,2,3,4].reduce((res,el)=>(res+el)); //10 sum
// //dry run ---> (0,1)=> 1,(1,2)=>3,(3,3)=>6,(6,4)=> 10


// //max value in array using reduce function
// // let arr=[1,2,3,4,5,6,7,75,4,3,2];
// // let max =-1;
// // for(let i =0;i< arr.length;i++){
// //     if(max < arr[i]){
// //         max=arr[i];
// //     }
// // }
// // console.log(max);
// // let max = arr.reduce((max,el)=>{
// //     if(max < el){
// //         return el;
// //     }
// //     else{
// //         return max;
// //     }
// // });
// // console.log(max);

// // q-1
// // let arr=[10,20,30,40,50,60,70,700,40,30,20];
// // let arr=[1,2,3,4,5,6,7,75,4,3,2];
// // let multiple = arr.every((element)=>{
// //     if(element %10 ==0){
// //         return true;
// //     }
// //     else{
// //         return false;
// //     }
// // });
// // console.log(multiple);

// //q-2
// // function getMin(nums){

// // let min = nums.reduce((min,el)=>{
// //     if(min<el){
// //         return min;
// //     }
// //     else{
// //         return el;
// //     }
// // });
// // return min;
// // }
// // let nums=[10,20,30,40,50,60,70,700,40,30,20];
// // console.log(getMin(nums));

// //default parameters--->giving default value to the argument;
// //agr manually value nhi mili to automatically lelega isse

// // function sum (a,b = 3){
// //     return a+b;
// // }
// // console.log(sum(7,9));

// // spread---- expands an iterate(array/string) into multiple values
// // ... are used
// // let arr =[1,2,3,4,5,6,7,8,9,4,2,5,6,7,7];
// // console.log(Math.min(...arr));
// // console.log(Math.max(...arr));
// // console.log(...arr);//spread
// // console.log(..."sparshi");//spread

// //spread with literals
// // let arr =[1,2,3,4,5];
// // let newarr =[...arr];
// // let chars=[..."hello"];
// // console.log(...arr);
// // console.log("copy :" ,...newarr);
// // newarr.push(6);
// // console.log(...newarr);
// // console.log(arr);
// // console.log(...chars);

// // let odd =[1,3,5,7,9];
// // let even =[2,4,6,8,10];
// // let nums =[...odd,...even];
// // console.log(nums);

// //spread with object literals
// // let data ={
// //     email:"ironman@gmail.com",
// //     password:"abcd",
// // };
// // let datacopy ={...data ,id:123,country:i"india"};
// // console.log(datacopy);
// // {email: 'ironman@gmail.com', password: 'abcd', id: 123}

// // let arr=[1,3,2,4,5];

// // let obj1 = {...arr};
// // console.log(obj1);//index will be key in object
// // let obj2 ={..."hello"};
// // console.log(obj2);

// //rest -allows function to take an indefinite number of arguments and bundle in an array
// // function sum(...args){
// //     return args.reduce((add,el)=>add+el);

// // }
// // function sum(...args){
// //     for(let i =0;i<args.length;i++){
// //         console.log("you gave us:",args[i]);
// //     }
// // }
// // sum(1,2,3,4,5,6,7,8);
// //there is an inbuilt array which has 1,2,3,4 evwn id we not pass anything in it

// // function sum(...args){
// //     return args.reduce((sum,el)=> sum +el);
// // }

// // console.log(sum(1,2,3,4));

// // function min(msg,...args){
// //     console.log(msg);
// //     return args.reduce((min,el)=>{
// //         if(min>el){
// //             return el;
// //         }
// //         else{
// //             return min;
// //         }
// //     });
// // };
// // console.log(min("hello",2,3,4,1,-2));

// //destructuring-storing values into multiple variables
// // let names =["tony","bruce","steve","peter"];
// // let[winner,runnerup,...others] = names;
// // console.log(winner,runnerup,others);

// // destructuring of objects
// // const student = {
// //     name:"sparshi",
// //     age:14,
// //     class:9,
// //     subjects :["hindi","english", "math"],
// // };
// // // let name = student.name;
// // // let password = student.password;
// // let {name,password,age} = student;
// // console.log(name);

// // const student = {
// //     name:"sparshi",
// //     age:14,
// //     class:9,
// //     subjects :["hindi","english", "math"],
// //     city :"pune",
// // };
// // let {username :user,password:secret, city="palace"}=student;


// //q-1
// // let nums =[1,2,3,4];
// // let square =nums.map((el)=>{
// //     return el*el;
// // });
// // let sum =square.reduce((acc,cur)=>acc+cur,0);
// // console.log(sum);

// // let avg=sum/nums.length;

// //q-2
// // let num = [1,2,3,4,5];
// // let newarr = num.map(function(el){
// //     return el+5;
// // });
// // console.log(newarr);

// //q-3
// // let string = ["apple","ball"];
// // console.log(string.map((string)=>string.toUpperCase()));

// //q-4
// // const doubleAndReturnArgs = (arr,...args)=>[
// //     ...arr,...args.map((value)=>value*2),
// // ];
// // console.log(doubleAndReturnArgs([1,2,3,4],4,5));
// // console.log(doubleAndReturnArgs([2],10,4));

// //q-5
// // const mergeobjects =(obj1,obj2)=>({...obj1,...obj2});
// // console.log(mergeobjects({a:1,b:2},{c:3,d:4}));

// //dom represents a document with logical tree
// #document
// console.dir(document);



// let favmovie = "avatar";
// let guess = prompt("guess my fav movie");
// while((guess != favmovie) && (guess != "quit")){
//     guess = prompt("try again");
    
// }
// if(guess == favmovie){
//     console.log("you guessed it right!");
// }
// else{
//     console.log("you quit the game");
// }

// let arr = prompt("enter the numbers separated by commas")
//             .split(",")
//             .map(Number);
// const arrAverage = (arr)=>{
//     let total =0;
//     for(let number of arr){
//         total += number;

//     }
//     return total/arr.length;
// }
// console.log(arrAverage(arr));
