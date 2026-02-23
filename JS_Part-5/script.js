//implicit function 
const mul=(a,b) => {a*b};
//mul(2,3)
//output:6

//setinterval
console.log("Hi there");

setInterval(() =>{
  console.log("Apna College");
}, 4000);

console.log("Welcome to");

//settimeout
let id=setInterval(() =>{
  console.log("Hello World");
}, 2000);

clearInterval(id); //used to stop the execution

//this with arrow function
const student = {
  name:"parth",
  marks:95,
  prop:this,//global scope
  getName: function(){
    console.log(this);
    return this.name;
  },
  getMarks:()=>{
    console.log(this);//parents's scope-> window
    return this.marks;
  },
};

//practice question
let id1=setInterval(()=>{
  console.log("Hello world");
},2000);

setTimeout(()=> {
  clearInterval(id1);
  console.log("Clear interval ran")
},10000);