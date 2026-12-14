const user = {
    username : "aritkumar",
    price : 230,

    welcome : function(){
        console.log(`${this.username}, welcome to website `);
        //console.log(this);//it shows the context inside the block scope
        
    }
}

user.welcome()
user.username = "anik"
user.welcome()

console.log(this); //it shows the context inside the global scope 


function chai(){
    console.log(this);
    
}


// chai()

// const chai = ()=> {
//     let username = "aritkumar"
//     console.log(this.username);   
// }
//this is arrow function syntax
// chai()

// const addTwo = (num1,num2) => {
//     return num1+ num2
// }

//this is implicit return
//const addTwo = (num1,num2) =>  num1+ num2
// const addTwo = (num1,num2) => ( num1 + num2) //this is also way to write 
const addTwo = (num1,num2) => ({username:"aritkumar"}) 


console.log(addTwo(3,4));

