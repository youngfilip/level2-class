//B. Non-primitive--mutable

//vi. Object-- is a collection of key-value pairs.
//An object can denoted using curly braces {}

let userObj = {
    name: "Lawal Pelumi",
    age: 20,
    gender: "male",    
    hisAlive: true,
    userAddress: {                  //Nested Object
        street: "123 main street",
        city: "ibadan",
        state: 'oyo state',
        postalCode: 100012,
        contact: {
            email: "testdev@gmail.com",
            phoneNumber: '+2348117435008'
        },
    },
   
};

console.log(userObj);

console.log(typeof userObj);

//Ways of manipulating an object

//Using dot notation

console.log(userObj.name);

console.log(userObj.gender);

console.log(userObj.userAddress.street);





//using bracket notation

console.log(userObj['age']);
console.log(userObj['hisAlive']);

console.log(userObj['userAddress']['contact']['email']);

console.log(userObj['userAddress'].contact.email);


//Data destruturing..

const {name, age, gender, hisAlive, userAddress} = userObj;
console.log(gender);

console.log(userAddress.contact.phoneNumber);



//vi. Array--- is a collection of items.
//can denoted with []
//every item in array do have an identity called index

let arr = ["mango", 'pawpaw', 'banana', 'orange', 'melon', 'grape', 'cashew', 'apple'];
console.log(arr);

console.log(typeof arr);


console.log(arr[0]);
console.log(arr[7]);

console.log(arr[2][3]); //['b', 'a', 'n', 'a', 'n', 'a']

console.log(arr[5][0]);


let lists = [
    true, 
    null,
    '',
    1,2,3,4,5,6,7,8,
    {},
    {carModel: 'Toyota Venza', Year: "2025", carType: "SUV", color: ['white', 'blue', 'crimson', 'army green']},
    [1,2,3,4,5,6,7,8,9],
    [
        {product: "samsung Tv", model: "75inches Oled", description: "loremmpsum doloar", price: 100.90}
    ]
];

console.log(lists);
console.log(lists[5][0]);
console.log(lists[5]);

console.log(lists[12].carModel);
console.log(lists[12].color[3]);

console.log(lists[14]);









