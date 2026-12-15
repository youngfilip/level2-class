//for loop
//do and while loop

//for(initial, condition, increment/decrement)


// let today = new Date();

// console.log(today);

// console.log(today.getTime());

// console.log(today.getHours());
// console.log(today.getMinutes());
// console.log(today.getSeconds());


for(let count = 1; count <= 20; count++){
    console.log(count);
    
};

let arr = [1,2,3,4,5,6,7,8,9,10, 11, 'a'];

for(let index = 1; index <= arr.length; index++){
    console.log(index);
    
};

for(let i = 20; i >= 1; i--){
    console.log(i);
    
};


//Nested loop--follows the iteration of the big loop.

for(let a = 1; a <= 5; a++){
    
    for(let b = 1; b <= 12; b++){    //nested loop
        
       console.log(`${a} x ${b} = ${a * b}`);
       
        
    }
    
};

let str = 'Bolaji is a senior backend engineer';
//for of --loop or iterate strings

for(let value of str){
    console.log(value);
    
}




//for in-- loop or iterate {}

let user = {
    name: 'Tunji',
    age: 12,
    address: 'ibadan'
}

console.log(user);

for(let keys in user){
    // console.log(keys);

    console.log(keys, user[keys]);
    
    
}
