# Mod 1 Assessment - Short Response Section

Write your responses directly in this file. Follow markdown formatting guidelines.

---

## Section 1: Short Response

### Question 1
From looking at the code, the error is that **currentStatus** is not defined because it wasn't defined outside the **if-statement**. To prevent this, you should define currentStatus before the if statement, and remove the **let** in the if-statement.

### Question 2
When the following code is logged, it'll log `"Michael Jordan"` because the value **theGOAT** is a copy of **bestPlayer**, which holds the same **data** bestPlayer has.

### Question 3
When the following code is logged, the **function** `shoutOut()` will print `"Paul is the hardest working person in the room"`, then it'll print `"Laisha is the hardest working person in the room."` This is allowed because the function can use a **variable** with a similar name. After all, it only affects the code within it.

### Question 4
The **"rest parameters"** are used to accept an **infinite number of arguments** in an array as a **parameter**, allowing us to add any amount without needing to make a bunch of slots and wasting both time and space. We can turn a parameter into a rest parameter by adding a bracket and three dots. 

### Example:
```js
const sum = (...number) => {
  let total = 0
for(let n = 0; n < number.length;n++){
total += number[n]
}
return total
}

console.log(sum(1, 2, 10)) // takes all three numbers
```

### Question 5
A **scope** is the range of a variable that is **accessible** to a function or code command. You can think of scope like house access. When a variable in a **function(house)** has access to everything in the house, as well as bring anything from outside the house. However, a variable that's outside can't get anything for the house.

### Example:
```js
let name = "joshua";
const greeting = (greet) =>{
    return `${greet}, ${name}!`
}
//console.log(greet) // remove forward slash to get error
console.log(greeting("Hi"))

```
With this code block it's show that a greet can use variable name outside the fuction, but anything inside the function cannot be use from the outside.

### Question 6
A module is a file of code with the sole purpose of being reuse somewhere else by exporting and importing it to other code files. The benefits that come with is not only is it reuseable, it a good way to organized and manintain your code by splitting it into smaller parts.

### Example: Export
```js
const add = (a, b) => a + b;
module.exports = { add };
```
First, you start in the file you'll export your code in, then once you finish with your code, you use `module.exports` and then put the function within the bracket. 

### Example: Import
```js
const { add } = require('./FileName');
console.log(add(6,7))
```
Now go to the file you want to import the export from, then at the top of the **file type** the function you exported, then `require('./Name of file to export from')` so the code looks for that function.

### Question 7
After this, running the following code, fruits will still hold `['apple', 'banana', 'cherry', 'date']`, while **removeLastPurely** will make **fruitsMinusOne**, and it will hold `['apple', 'banana', 'cherry']`. In order for this function to be a pure function, a copy of the array is needed to stop the previous array value from being **changed**. We want to avoid mutating the input array, because then we can't use the input variable, since they been altered. 

### Question 8
The data type I'll use for a single item is an **object**, which would hold the amount of said items. The data type I'll use for the entire shopping cart would be an **array** to hold each object of data

### Example:
```js
const shoppingCart = (...items) =>{ // items is array
    const cart = {}
      for (let i = 0; i < items.length; i++) {
        let item = items[i]

        cart[item] ? cart[item]++ : cart[item] = 1
    }
    return cart
}
console.log(shoppingCart("bread" , "bread" , "milk", "soda", "soda", "soda"))
```