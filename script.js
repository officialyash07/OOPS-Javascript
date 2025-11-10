"use strict";

// CONSTRUCTOR FUNCTIONS AND NEW KEYWORD

// -----------------------------------------------------

// const Person = function (firstName, birthYear) {
//     console.log(this);
// };

// new Person();

// output: Person {}

// What happens step by step

// 1. new empty object {} is created.
// 2. function is called, this refers to the newly empty object which is created. this = {}
// 3. that empty object {} is linked to a prototype.
// 4. function automatically returns {}

// ----------------------------------------------------

// const AnotherPerson = function (firstName, birthYear) {
//     this.firstName = firstName;
//     this.birthYear = birthYear;
// };

// const yash = new AnotherPerson("Yash", 1997);

// console.log(yash);

// output: AnotherPerson {firstName: "Yash", bithYear: 1997}

// 1. new empty object is created with name AnotherPerson {}.
// 2. function is called, this refers to the new empty object. this = AnotherPeson {}.
// 3. AnotherPerson {} is linked to a prototype object.
// 4. function automatically returns.

// -----------------------------------------------------

// const AnotherPerson = function (firstName, birthYear) {
//     this.firstName = firstName;
//     this.birthYear = birthYear;
// };

// const yash = new AnotherPerson("Yash", 1997);

// const rovin = new AnotherPerson("Rovin", 1998);

// const rishabh = new AnotherPerson("Rishabh", 1997);

// console.log(yash, rovin, rishabh);

// constructor function is the blueprint and yash, rovin and rishabh are the real objects created using that blueprint.

// --------------------------------------------------------------

// const Person = function (firstName, birthYear) {
//     this.firstName = firstName;
//     this.birthYear = birthYear;

//     Never do this

//     this.calcAge = function () {
//         console.log(2050 - this.birthYear);
// };

// Instead use Prototypal Inheritance.
// };

// This will work fine.
// Never create methods inside constructor function,
// Because when we create a lot of objects/instances using that constructor, a lot of copies of that method will also be there in those instances which will cause performance issues.
// Instead use Prototypal Inheritance.

// --------------------------------------------------------------

// PROTOTYPES

// Using Prototypal Inheritance on above example

// const Person = function (firstName, birthYear) {
//     this.firstName = firstName;
//     this.birthYear = birthYear;
// };

// const yash = new Person("Yash", 1997);

// const rovin = new Person("Rovin", 1998);

// Person.prototype.calcAge = function () {
//     console.log(2050 - this.birthYear);
// };

// yash.calcAge(); // 53

// rovin.calcAge(); //52

// console.log(yash.__proto__); // {calcAge: f, constructor: f}

// console.log(yash.__proto__ === Person.prototype); // true

// console.log(Person.prototype.isPrototypeOf(yash)); // true

// console.log(Person.prototype.isPrototypeOf(rovin)); // true

// console.log(Person.prototype.isPrototypeOf(Person)); // false

// PROTOTYPAL INHERITANCE ON BUILT-IN OBJECTS

// Array

// const arr = [2, 2, 3, 5, 5, 6, 3, 3, 2];

// console.log(arr.__proto__);

// output: all the methods that are in Array prototype object, arr can access for e.g.

// console.log(arr.length); // 9

// console.log(arr.at(4)); // 5

// We created a method in Array prototype object named unique which returns an array of unique values.
// Array.prototype.unique = function () {
//     return [...new Set(this)];
// };

// console.log(arr.unique());

// String

// const str = "yash";

// console.log(str.__proto__);

// output: all the methods that are in String prototype object, str can access for e.g.

// console.log(str.charAt(0)); // y

// console.log(str.replace("y", "h")); // hash

// -------------------------------------------------------------------------------------------------------------------------

// CHALLENGE

/*
1. Use a constructor function to implement a Car. A car has a make and speed property. The speed property is the current speed of the car in km/h.

2. Implemet an 'accelerate' method that will increase the car's speed by 10, and log the new speed to the console.

3. Implement a 'brake' method that will decrease the car's speed by 5, and log the new speed to the console.

4. Create 2 car objects and experiment with calling accelerate and break multiple times on each of them.

DATA: "BMW" going at 120km/h
      "Mercedes" going at 95km/h
*/

// const Car = function (make, speed) {
//     this.make = make;
//     this.speed = speed;
// };

// Car.prototype.accelerate = function () {
//     console.log(`${this.make} is running at ${this.speed += 10} km/h`);
// };

// Car.prototype.brake = function () {
//     console.log(`${this.make} is running at ${this.speed -= 5} km/h`);
// };

// const bmw = new Car("BMW", 120);

// const mercedes = new Car("Mercedes", 95);

// console.log(bmw, mercedes);

// bmw.accelerate();

// bmw.brake();

// mercedes.accelerate();

// mercedes.brake();

// -------------------------------------------------------------------------------------------------------------------------

// ES6 CLASSES

// There are 2 ways to write classes.

// 1. Class Expression

// const Person = class {};

// 2. Class Declaration

// class Person {}

// class Person {
//     constructor(firstName, birthyear) {
//         this.firstName = firstName;
//         this.birthyear = birthyear;
//     }
//     Method will be added to .prototype property.
//     calcAge() {
//         console.log(2050 - this.birthyear);
//     }
// }

// const yash = new Person("yash", 1997);

// console.log(yash);

// yash.calcAge();

// Person.prototype.greet = function () {
//     console.log(`Hiii ${this.firstName}`);
// };

// yash.greet();

// In the above code, the method is declared inside class and outside of construction, so method will not be inside the constructor instead it will be inside the prototype object itself.

// -----------------------------------------------------------

// SETTERS AND GETTERS

// Every objects in javascript have getter and setter property. These are written as methods but are used as properties.

// const account = {
//     owner: "Yash",
//     movements: [200, 300, 400, 500],

//     get latest() {
//         return this.movements.slice(-1).pop();
//     },
//     setter always needs exactly 1 parameter.
//     set latest(mov) {
//         this.movements.push(mov);
//     },
// };

// console.log(account.latest); // 500

// account.latest = 600;

// console.log(account.movements); // [200, 300, 400, 500, 600]

// --------------------------------------------------------------

// OBJECT.CREATE

// not the ideal way.
// const PersonProto = {
//     calcAge() {
//         console.log(2050 - this.birthYear);
//     },
// };

// const yash = Object.create(PersonProto);

// yash.firstName = "yash";

// yash.birthYear = 1997;

// yash.calcAge(); // 53

// the ideal way

// const PersonProto = {
//     calcAge() {
//         console.log(2050 - this.birthYear);
//     },

//     init(firstName, birthYear) {
//         this.firstName = firstName;
//         this.birthYear = birthYear;
//     },
// };

// const yash = Object.create(PersonProto);

// yash.init("yash", 1997);

// console.log(yash); // {firstName: 'yash', birthYear: 1997}

// yash.calcAge(); // 53

// CHALLENGE

/*

1. Use a ES6 Classes to implement a Car. A car has a make and speed property. The speed property is the current speed of the car in km/h.

2. Add a GETTER called `speedUs` which returns the current speed in mi/h (divide by 1.6).

3. Add a SETTER called `speedUs` which sets the current speed in mi/h (but converts it to km/h before storing the value) (multiply by 1.6).

4. Create a new Car and experiment with the accelerate and brake methods and also with GETTER and SETTER.

*/

// class Car {
//     constructor(make, speed) {
//         this.make = make;
//         this.speed = speed;
//     }

//     accelerate() {
//         console.log(`${this.make} is running at ${(this.speed += 10)} km/h`);
//     }

//     brake() {
//         console.log(`${this.make} is running at ${(this.speed -= 5)} km/h`);
//     }

//     get speedUs() {
//         return `Current speed is ${this.speed / 1.6} mi/h`;
//     }

//     set speedUs(speed) {
//         this.speed = speed * 1.6;
//     }
// }

// const bmw = new Car("bmw", 120);

// bmw.accelerate();

// bmw.brake();

// console.log(bmw.speedUs);

// bmw.speedUs = 120;

// console.log(bmw);

// ---------------------------------------------------------

// Inheritance between "Classes":

// 1. Constructor functions

// const Person = function (firstName, birthYear) {
//     this.firstName = firstName;
//     this.birthYear = birthYear;
// };

// Person.prototype.calcAge = function () {
//     console.log(2050 - this.birthYear);
// };

// const Student = function (firstName, birthYear, course) {
//     Person.call(this, firstName, birthYear);
//     this.course = course;
// };

// Now link the person and student prototype so that student can acces methods from person.

// Student.prototype = Object.create(Person.prototype);

// Student.prototype.intorduce = function () {
//     console.log(`Hi, my name is ${this.firstName}. I study ${this.course}`);
// };

// const yash = new Student("yash", 1997, "AI");

// console.log(yash); // Student {firstName: 'yash', birthYear: 1997, course: 'AI'}

// yash.intorduce(); // Hi, my name is yash. I study AI

// yash.calcAge(); // 53

// -----------------------------------------------------------

// CHALLENGE

/*
1. Use a constructor function to implement an Electric Car (called EV) as a CHILD "class" of Car. 
Besides a make and current speed, the EV also has the current battery charge in % ('charge' property);

2. Implement a 'chargeBattery' method which takes an argument 'chargeTo' and sets the battery charge to 'chargeTo';

3. Implement an 'accelerate' method that will increase the car's speed by 20, and decrease the charge by 1%. 
Then log a message like this: 'Tesla going at 140 km/h, with a charge of 22%';

4. Create an electric car object and experiment with calling 'accelerate', 'brake' and 'chargeBattery' (charge to 90%). 
Notice what happens when you 'accelerate'! HINT: Review the definition of polymorphism 😉

DATA CAR 1: 'Tesla' going at 120 km/h, with a charge of 23%
*/

// const Car = function (make, speed) {
//     this.make = make;
//     this.speed = speed;
// };

// Car.prototype.accelerate = function () {
//     console.log(`${this.make} is running at ${(this.speed += 10)} km/h`);
// };

// Car.prototype.brake = function () {
//     console.log(`${this.make} is running at ${(this.speed -= 5)} km/h`);
// };

// const EV = function (make, speed, charge) {
//     Car.call(this, make, speed);
//     this.charge = charge;
// };

// EV.prototype = Object.create(Car.prototype);

// EV.prototype.chargeTo = function (chargeTo) {
//     this.charge = chargeTo;
// };

// EV.prototype.accelerate = function () {
//     this.speed += 20;
//     this.charge--;
// };

// EV.prototype.brake = function () {
//     this.speed -= 5;
//     this.charge++;
// };

// const tesla = new EV("Tesla", 120, 40);

// tesla.chargeTo(60);

// console.log(tesla);

// tesla.accelerate();

// console.log(tesla);

// tesla.brake();

// console.log(tesla);

// --------------------------------------------------------

// example

// class Account {
//     constructor(owner, currency, pin) {
//         this.owner = owner;
//         this.currency = currency;
//         this.pin = pin;

//         this.movements = [];
//         this.locale = navigator.language;

//         console.log(`Thanks for opening an account ${owner}`);
//     }

// Public interface / also known as API.
//     deposit(val) {
//         this.movements.push(val);
//     }

//     withdraw(val) {
// this.movements.push(-val);
//         this.deposit(-val);
//     }

//     approvLoan(val) {
//         return true;
//     }

//     requestLoan(val) {
//         if (this.approvLoan) {
//             this.deposit(val);
//             console.log("Loan Approved and Deposited.");
//         }
//     }
// }

// const acc1 = new Account("Yash", "INR", 9876);

// acc1.deposit(500);

// acc1.deposit(300);

// small Abstraction as user does not want to care the minus sign when withdrawing money, it is taken care of.
// acc1.withdraw(300);

// console.log(acc1);

// acc1.requestLoan(10000);

// Now methods and properties should not be accessible from outside like pin, approveLoan, so we use Encapsulation for this purpose.

// ENCAPSULATION

// private class fields and methods

// 1. Public fields / Public Instance Fields
// 2. Private fields
// 3. Public methods
// 4. Private methods

// class Account {
// Public Fields
//     locale = navigator.language;
//     bank = "SBI";

// Private Fields
//     #movements = [];
//     #pin;

//     constructor(owner, currency, pin) {
//         this.owner = owner;
//         this.currency = currency;
//         this.#pin = pin;

// this.movements = [];
// this.locale = navigator.language;

//         console.log(`Thanks for opening an account ${owner}`);
//     }

// Public interface / also known as API.

//     getMovements() {
//         console.log(this.#movements);
//     }

//     deposit(val) {
//         this.#movements.push(val);
//         return this;
//     }

//     withdraw(val) {
// this.#movements.push(-val);
//         this.deposit(-val);
//         return this;
//     }

// approvLoan should be a private method.

//     #approvLoan(val) {
//         return true;
//     }

//     requestLoan(val) {
//         if (this.#approvLoan) {
//             this.deposit(val);
//             console.log("Loan Approved and Deposited.");
//         }
//         return this;
//     }
// }

// const acc1 = new Account("Yash", "INR", 9876);

// acc1.deposit(100); // [100]

// acc1.withdraw(-50); // [100, -50]

// This should not happen, cz it's not ideal.
// acc1.movements = []; // []

// console.log(acc1);

// acc1.getMovements();

// acc1.deposit(100).deposit(200).withdraw(500).requestLoan(20000).withdraw(20000);

// console.log(acc1);

// --------------------------------------------------------

// CHALLENGE

class Car {
    constructor(make, speed) {
        this.make = make;
        this.speed = speed;
    }

    accelerate() {
        this.speed += 10;
        console.log(`${this.make} is running at ${this.speed} km/h`);
        return this;
    }

    brake() {
        this.speed -= 5;
        console.log(`${this.make} is running at ${this.speed} km/h`);
        return this;
    }
}

class EV extends Car {
    #charge;

    constructor(make, speed, charge) {
        super(make, speed);
        this.#charge = charge;
    }

    chargeBattery(charge) {
        this.#charge = charge;
        console.log(`Battery is charged to ${charge} %.`);
        return this;
    }

    accelerate() {
        this.speed += 10;
        this.#charge -= 1;
        console.log(
            `${this.make} is running at ${this.speed} km/h and the charge is ${
                this.#charge
            }`
        );
        return this;
    }

    brake() {
        this.speed -= 5;
        this.#charge += 1;
        console.log(
            `${this.make} is running at ${this.speed} km/h and the charge is ${
                this.#charge
            }`
        );
        return this;
    }
}

const bmw = new EV("BMW", 120, 50);

// bmw.accelerate();

bmw.accelerate()
    .accelerate()
    .brake()
    .chargeBattery(100)
    .accelerate()
    .accelerate()
    .accelerate()
    .brake();
