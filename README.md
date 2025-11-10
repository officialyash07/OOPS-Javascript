<link rel=stylesheet href="./style.css" >

# OOP ( Object Oriented Programming )

-   OOP is a programming style of code based on the concepts of `objects`.

-   use objects to describe real-world or abstract features.

-   objects may contain `properties` (data) and `method` (code).

-   objects are `self-contained` blocks of code.

-   objects are `building blocks` of applications, and `interact` with each other.

-   interactions happen through `public interface (API)`.

-   goal is to `organize` code, make it more `flexible` and `easier to maintain`.

---

# Fundamentals of OOP

### <ins>1. Abstraction

-   process of `ignoring` or `hiding` all the details that don't matter.

-   allow users to interact with the system easily without worrying about how the system is working behind the scenes.

-   e.g.
    -   A phone - we as users don't want to know how the phone is working, we only want to access the phone easily.

```js
// Real Phone
class Phone {
    charge;
    volume;
    voltage;
    temperature;

    homeBtn() {}
    volumeBtn() {}
    verifyVolt() {}
    verifyTemp() {}
    vibrare() {}
}
```

```js
// Abstracted Phone
class Phone {
    charge;
    volume;

    homeBtn() {}
    volumeBtn() {}
    screen() {}
}
```

### 2. <ins>Encapsulation

-   process of keeping `properties` and `methods` `private` inside the `class`.

-   `private` inside class means that they are `not accessible` from `outside the class`.

**Why**

-   prevents external code from accidently manipulating internal properties/state.

-   allows us to change internal implementation without the risk of breaking exernal code.

-   e.g.

```js
class User{
    user
    private password
    private email

// password and email are accessible inside the class inside login method.

// password and email are not accessible from utside the class.

    login(word){
        this.password === word
    }
    comment(text){
        this.checkSpam(text)
    }
    private checkSpam(text){
        // check spam logic
    }
}
```

### 3. <ins>Inheritance

-   process of making all `properties` and `methods` of `certain class` available to `another class`.

-   this process makes a `relationship` between them of `parent class` and `child class`.

-   allows us to re-use common logic.

-   e.g.

1. when a user logs in -

    - `properties` are `username`, `password`, `email`.

    - `methods` are `login`.

2. when an admin logs in -

    - `properties` are `username`, `password`, `email`, `role`.

    - `methods` are `login` and `deleteUser`.

-   in both cases, some properties and methods are same, as the admin is still the user who has some additional priviliges.

-   so instead of writing 2 seperate classes we inherit the properties and methods of user into admin class.

```js
class User {
    user
    password
    email

    login(password) {
        // login logic
    }
}

class Admin extends User{
    super user
    super password
    super email

    super login(password){
        // login logic
    }
    deleteUser(user){
        // delete user logic
    }
}
```

-   child class can have its `parent properties and methods` and also thier `own properties and methods`.

-   child class can also have thier own child classes.

### 4. <ins>Polymorphism</ins> (greek meaning - many shapes)

-   process where a `child class` can `overwrite` a `method` which it `inherited` from its `parent class`.

-   e.g.

    -   3 classes `user`, `admin` and `author`.

    -   `admin` and `author` can inherit some properties and methods from `user` class such as -

        `user`, `password`, `email`, `login`.

    -   but the login functionality can be different for `admin` and `author`, like admin login should include additional features like MFA etc.

    -   so `admin` class can `overwrite` login method differently as per the need.

---

# Classes and Instances

-   `classes` are blueprints.

-   `new object` is created from the `class` (blueprint) called `instance`.

## Classical OOP

![class-instance image](images/class-instance.png)

-   `objects (instances)` are `instantiated` from a `class`.

---

# OOPS in Javascript

![prototype image](images/prototype.png)

-   `objects` are linked to a `prototype object`.

#### Prototypal Inheritance / Delegation

-   `prototype` contains `methods` that are accessible to all `objects` linked to that `prototype`.

e.g.

```js
const num = [1, 2, 3];
num.map((v) => v * 2);
```

-   here `Array.prototype.map` is used.

-   every `object` is linked to a `prototype object`.

    -   here `num` is the `array object` which is linked to `Array.prototype`.

-   `prototype object` contains `method` which `objects` can access.

    -   here `Array.prototype` contains various `methods` like `Array.prototype.map`, `Array.prototype.length`, `Array.prototype.lastIndexOf` etc.

    -   here `num` object is accessing the `map` method from its `prototype object`.

## Note:

## <mark style="padding:10px">**4 pillars of Classical OOP are still valid in Javascript.**</mark>

---

## 3 Ways to implement Prototypal Inheritance in Javascript

### 1. Constructor Functions

-   create `objects` from a `function`.

-   `built in objects` like `Array`, `Maps` or `Sets` are actually imlement like this.

### 2. ES6 Classes

-   modern `alternative` to constructor function syntax.

-   `abstracted` form of `constructor` functions - behind the scenes it works exactly like consructor functions.

-   do not behave like `classes` in `Classical OOP`.

### 3. Object.create()

-   easiest and most straightforward way of linking an object to a prototype object.

---

# 1. Constructor Functions & new Operator

-   constructor functions always start with `capital` letter.

-   `arrow functions` can `not` be `constructor` functions because arrow functions `don't` have `this` keyword.

-   only use `function declaration`s and `function expression`.

-   the difference between `constructor functions` and `regular functions` is that we `call/invoke` `constructor` functions using `new` keyword.

```js
const Person = function (firstName, birthYear) {
    console.log(this);
};

new Person();

// output: Person {}

// What happens step by step

// 1. new empty object {} is created.
// 2. function is called, this refers to the newly empty object which is created. this = {}
// 3. that empty object {} is linked to a prototype.
// 4. function automatically returns {}
```

---

```js
const AnotherPerson = function (firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
};

const yash = new AnotherPerson("Yash", 1997);

console.log(yash);

// output: AnotherPerson {firstName: "Yash", bithYear: 1997}

// 1. new empty object is created with name AnotherPerson {}.
// 2. function is called, this refers to the new empty object. this = AnotherPeson {}.
// 3. AnotherPerson {} is linked to a prototype object.
// 4. function automatically returns.
```

---

```js
const AnotherPerson = function (firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
};

const yash = new AnotherPerson("Yash", 1997);

const rovin = new AnotherPerson("Rovin", 1998);

const rishabh = new AnotherPerson("Rishabh", 1997);

console.log(yash, rovin, rishabh);

// output: AnotherPerson {firstName: "Yash", bithYear: 1997}
//         AnotherPerson {firstName: "Rovin", bithYear: 1998}
//         AnotherPerson {firstName: "Rishabh", bithYear: 1997}
```

<mark>here AnotherPerson constructor is the blueprint and yash, rovin and rishabh are the real objects which are created using that blueprint(constructor).</mark>

---

```js
const Person = function (firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;

    // Never do this
    this.calcAge = function () {
        console.log(2050 - this.birthYear);
    };

    // Instead use Prototypal Inheritance.

    // This will work fine.
    // Never create methods inside constructor function,
    // Because when we create a lot of objects/instances using that constructor, a lot of copies of that method will also be there in those instances which will cause performance issues.
    // Instead use Prototypal Inheritance.
};
```

---

# Prototypes

#### Using `Prototypal Inheritance` on above example.

```js
const Person = function (firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
};

const yash = new Person("Yash", 1997);

Person.prototype.calcAge = function () {
    console.log(2050 - this.birthYear);
};

// yash.calcAge(); // 53

// rovin.calcAge(); //52

// console.log(yash.__proto__); // {calcAge: f, constructor: f}

// console.log(yash.__proto__ === Person.prototype); // true

// console.log(Person.prototype.isPrototypeOf(yash)); // true

// console.log(Person.prototype.isPrototypeOf(rovin)); // true

// console.log(Person.prototype.isPrototypeOf(Person)); // false
```

### Visual Explanation of Prototypal Inheritance.

![prototypal-inheritance image](images/prototypal-inheritance.png)

### Prototype Chain

![prototype-chain-image](images/prototype-chain.png)

### Prototypal Inheritance on Built-in Objects

#### 1. Array Constructor

```js
const arr = [1, 2, 3, 4, 5, 6, 4, 3, 2];

console.log(arr.__proto__); // output: image below

// output: all the methods that are in Array prototype objects, arr can access for e.g.

console.log(arr.length); // 9

console.log(arr.at(4)); // 5
```

![array-prototypr-methods-image](images/array-prototype-methods.png)

#### We can also create methods in Array Prototype

for e.g.

```js
const arr = [2, 2, 3, 5, 5, 6, 3, 3, 2];

console.log(arr.__proto__); // output: image below

// We created a method in Array prototype object named unique which returns an array of unique values.
Array.prototype.unique = function () {
    return [...new Set(this)];
};

console.log(arr.unique()); // [2, 3, 5, 6]
```

`Array Prototype` contains our `custom unique method` which all `array objects/instances` can `inherit` from Array Prototype.

![custom-array-prototype-method-image](images/custom-array-prototype-method.png)

#### 2. String Constructor

```js
const str = "yash";

console.log(str.__proto__); // output: image below

// output: all the methods that are in String prototype object, str can access for e.g.

console.log(str.charAt(0)); // y

console.log(str.replace("y", "h")); // hash
```

![string-prototype-methods](images/string-prototype-methods.png)

---

# 2. ES6 CLASSES

There are 2 ways to write classes.

#### 1. Class Expression

```js
const Person = class {};
```

#### 2. Class Declaration

```js
class Person {}
```

```js
class
```

```js
class Person {
    constructor(firstName, birthyear) {
        this.firstName = firstName;
        this.birthyear = birthyear;
    }

    calcAge() {
        console.log(2050 - this.birthyear);
    }
}

const yash = new Person("yash", 1997);

console.log(yash); // Person {firstName: 'yash', birthyear: 1997}

yash.calcAge(); // 53
```

In the above code, the `method` is declared inside `class` and outside of `construction`, so `method` will not be inside the `constructor` instead it will be inside the `prototype object` itself.

Also we can create custom methods using prototype object.

```js
Person.prototype.greet = function () {
    console.log(`Hiii ${this.firstName}`);
};

yash.greet(); // Hiii yash
```

#### Note:

#### 1. <mark>Classes are not hoisted.</mark>

#### 2. <mark>Classes are first-class citizens.</mark>

#### 3. <mark>Classes are executed in strict mode.</mark>

---

## SETTERS AND GETTERS

**Every `objects` in javascript have `getter` and `setter` property. These are `written as methods` but are `used as properties`.**

```js
const account = {
    owner: "Yash",
    movements: [200, 300, 400, 500],

    get latest() {
        return this.movements.slice(-1).pop();
    },
    // setter always needs exactly 1 parameter.
    set latest(mov) {
        this.movements.push(mov);
    },
};

console.log(account.latest); // 500

// Set property is used just like assigning a value.
account.latest = 600;

console.log(account.movements); // [200, 300, 400, 500, 600]
```

#### Static Methods

-   static methods are the `methods` that are directly attached to the `constructor` itself and `not the prototype` object.

-   only `constructor` can `acces` those `methods`.

e.g.

```html
<h1>Static Methods</h1>
<script>
    Array.from(document.querySelectorAll("h1")); // [h1]

    [1, 2, 3].from(); // Type Error
</script>
```

-   `Instance method` are connected to `prototype object`.

```js
class Person {
    constructor(firstName, birthyear) {
        this.firstName = firstName;
        this.birthyear = birthyear;
    }
    // Instance method
    calcAge() {
        console.log(2050 - this.birthyear);
    }
}

const yash = new Person("yash", 1997);

yash.calcAge(); // 53

Person.calcAge(); // Type Error: not a function.
```

-   `Static methods` are connected to `constructor` itself. Use `static` keyword.

```js
class Person {
    constructor(firstName, birthyear) {
        this.firstName = firstName;
        this.birthyear = birthyear;
    }
    // Static method
    static hey() {
        console.log("Hey there");
    }
}

const yash = new Person("yash", 1997);

yash.hey(); // Type Error: not a function.

Person.hey(); // Hey there
```

---

# 3. Object.create

![objecct.create image](images/object-create.png)

e.g.

**Not the ideal way to do it.**

```js
const PersonProto = {
    calcAge() {
        console.log(2050 - this.birthYear);
    },
};

const yash = Object.create(PersonProto);

yash.firstName = "yash";

yash.birthYear = 1997;

yash.calcAge(); // 53
```

**The ideal way**

```js
const PersonProto = {
    calcAge() {
        console.log(2050 - this.birthYear);
    },

    init(firstName, birthYear) {
        this.firstName = firstName;
        this.birthYear = birthYear;
    },
};

const yash = Object.create(PersonProto);

yash.init("yash", 1997);

console.log(yash); // {firstName: 'yash', birthYear: 1997}

yash.calcAge(); // 53
```

---

## Inheritance bw `Classes`:

`Construction Functions`

```js
const Person = function (firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
};

Person.prototype.calcAge = function () {
    console.log(2050 - this.birthYear);
};

const Student = function (firstName, birthYear, course) {
    Person.call(this, firstName, birthYear);
    this.course = course;
};

// Now link the person and student prototype so that student can acces methods from person.

Student.prototype = Object.create(Person.prototype);

Student.prototype.intorduce = function () {
    console.log(`Hi, my name is ${this.firstName}. I study ${this.course}`);
};

const yash = new Student("yash", 1997, "AI");

console.log(yash); // Student {firstName: 'yash', birthYear: 1997, course: 'AI'}

yash.intorduce(); // Hi, my name is yash. I study AI

yash.calcAge(); // 53
```

![constructor inheritance image](images/constructor-inheritance.png)

---

#### EXAMPLE

```js
class Account {
    constructor(owner, currency, pin) {
        this.owner = owner;
        this.currency = currency;
        this.pin = pin;

        this.movements = [];
        this.locale = navigator.language;

        console.log(`Thanks for opening an account ${owner}`);
    }

    // Public interface / also known as API.
    deposit(val) {
        this.movements.push(val);
    }

    withdraw(val) {
        // this.movements.push(-val);
        this.deposit(-val);
    }

    approvLoan(val) {
        return true;
    }

    requestLoan(val) {
        if (this.approvLoan) {
            this.deposit(val);
            console.log("Loan Approved and Deposited.");
        }
    }
}

const acc1 = new Account("Yash", "INR", 9876);

acc1.deposit(500);

acc1.deposit(300);

// small Abstraction as user does not want to care the minus sign when withdrawing money, it is taken care of.
acc1.withdraw(300);

console.log(acc1);

acc1.requestLoan(10000);
```

<mark>Now some methods and properties should not be accessible from outside like pin, approveLoan, so we use Encapsulation for this purpose.
</mark>

---

# ENCAPSULATION

4 things in encapsulation:

1. Public fields
2. Private fields
3. Public methods
4. Private methods

```js
class Account {
    // Public Fields
    locale = navigator.language;
    bank = "SBI";

    // Private Fields
    #movements = [];
    #pin;

    constructor(owner, currency, pin) {
        this.owner = owner;
        this.currency = currency;
        this.#pin = pin;

        // this.movements = [];
        // this.locale = navigator.language;

        console.log(`Thanks for opening an account ${owner}`);
    }

    // Public interface / also known as API.

    getMovements() {
        console.log(this.#movements);
    }

    deposit(val) {
        this.#movements.push(val);
        return this;
    }

    withdraw(val) {
        // this.#movements.push(-val);
        this.deposit(-val);
        return this;
    }

    // approvLoan should be a private method.
    // Private Method
    #approvLoan(val) {
        return true;
    }

    requestLoan(val) {
        if (this.#approvLoan) {
            this.deposit(val);
            console.log("Loan Approved and Deposited.");
        }
        return this;
    }
}

const acc1 = new Account("Yash", "INR", 9876);

acc1.deposit(100); // [100]

acc1.withdraw(-50); // [100, -50]

// This should not happen, cz it's not ideal.
// acc1.movements = []; // []

console.log(acc1);

acc1.getMovements();

acc1.deposit(100).deposit(200).withdraw(500).requestLoan(20000).withdraw(20000);

console.log(acc1);
```
