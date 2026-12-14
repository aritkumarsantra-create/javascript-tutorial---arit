//immediately invoked function expression (IIFE)

(function ak(){
    console.log(`DB CONNECTED`);
    
})();//always end iife with semicolon 

//the syntax of iife is ()() 
//('function definition')('function execution')
//to protect from global scope pollution 

((name) => {
    console.log(`DB CONNECTED 2 ${name}` );
    
})("aritkumar")