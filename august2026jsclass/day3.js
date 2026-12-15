let array = [
  {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "Sincere@april.biz",
    address: {       
      street: "Kulas Light",
      suite: "Apt. 556",
      city: "Gwenborough",
      zipcode: "92998-3874",
      geo: {
        lat: "-37.3159",
        lng: "81.1496",
      },
    },
    phone: "1-770-736-8031 x56442",
    website: "hildegard.org",
    company: {
      name: "Romaguera-Crona",
      catchPhrase: "Multi-layered client-server neural-net",
      bs: "harness real-time e-markets",
    },
  },
  {
    id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "Shanna@melissa.tv",
    address: {
      street: "Victor Plains",
      suite: "Suite 879",
      city: "Wisokyburgh",
      zipcode: "90566-7771",
      geo: {
        lat: "-43.9509",
        lng: "-34.4618",
      },
    },
    phone: "010-692-6593 x09125",
    website: "anastasia.net",
    company: {
      name: "Deckow-Crist",
      catchPhrase: "Proactive didactic contingency",
      bs: "synergize scalable supply-chains",
    },
  },
];

console.log(array);

console.log(array[0].address.street);
console.log(array[0]['address'].street);

console.log(array[0]['address']['geo'].lng);

console.log(array[1]['company']['catchPhrase']);
console.log(array[1].company.catchPhrase);


let myObjectDetails = {
    company: 'Sony',
    gameType: "GTA V",
    year: 2026,
    brandDetails: {
        company: "Sony Labs",
        key: "5354644",
        isReleased: false
    },
    releaseDate: new Date().toLocaleDateString(),
    coPartner: 'Samsung.'
};


const {company, gameType, year, brandDetails, releaseDate, coPartner} = myObjectDetails;

console.log(company);

console.log(brandDetails['company']);
console.log(brandDetails.key);



//Methods--are functions that can be used to manipulate a data type.

let myRobot = {
    dance: function(){
        console.log('i can dance');
        
    },

    jump: function(){
        console.log('i can jump');
        
    }
}

console.log(myRobot.dance());

console.log(myRobot.jump());

//STRING METHODS

let str = 'bolaji is a software engineer at sqi college of ict.';

console.log(str);

//1. length

console.log(str.length);

//2. toUpperCase()

console.log(str.toUpperCase());

//3. toLowerCase()

console.log(str.toLowerCase());

//3.charAt()

console.log(str.charAt(7));

//4. at()


console.log(str.at(10));

//5. replace()

console.log(str.replace('bolaji', 'Aishat'));

//6. includes()
console.log(str.includes('tunji'));

//7. split()

console.log(str.split());

console.log(str.split(''));
console.log(str.split(' '));


//8. trim()


let sayHello = '    Hello world      techies';

console.log(sayHello.trimStart());

//9. slice()

console.log(str.slice(3,8));

//10. concat()

console.log(str.concat(' He lives at soka junctiom.'));

//Number Methods

//A. converting from string to number

let num = '20.89';
console.log(typeof num);

console.log(num);

//Using Number()

console.log(Number(num));


//using parseFloat

console.log(parseFloat(num));

//using parseInt

console.log(parseInt(num));

//using adiition operator +

console.log(+num);



//B. converting from number to string

num = 50.57;
console.log(num);

//using toString()

console.log(num.toString());

//using toFixed()

console.log(num.toFixed());


//using toPrecision()

console.log(num.toPrecision());

//using toExponential()

console.log(num.toExponential());
