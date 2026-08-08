//Task 1: Using forEach()

let cities = ["St.Louis", "Chicago", "Ohio", "Kansas", "New York"];
cities.forEach(city => {
    console.log(city.toUpperCase());
});

/* Expected Output:

ST.LOUIS
CHICAGO
OHIO
KANSAS
NEW YORK 
*/

//Task 2: Transforming with map()

let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num => num * num);
console.log(squares);

/* Expected Output:

[ 1, 4, 9, 16, 25 ]

*/

//Task 3: Filtering with filter()

let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score >= 80);
console.log(highScores);

/* Expected Output:

[ 85, 90, 100 ]

*/

//Task 4: Finding with find() and findIndex()

let favoriteFood = ["Rice" , "Salad", "Pasta", "Samosa", "Biryani", "Dosa", "Pav Bhaji"];
let firstFood = favoriteFood.find(food => food.length > 4);
let firstIndex = favoriteFood.findIndex(food => food.length > 4);
console.log(firstFood);
console.log(firstIndex);

/* Expected Output:

Salad
1

*/

//Task 5: Checking conditions with some() and every()
let temperatures = [60, 80, 95, 45, 90];
let forecast90 = temperatures.some(temperature => temperature > 90);
let forecast50 = temperatures.every(temperature => temperature > 50);
console.log(forecast90);
console.log(forecast50);

/* Expected Output:

true
false

*/

//Task 6: Reducing with reduce()

let totalBudget = 60;
let prices = [10, 20, 15, 5];
let budget = prices.reduce((total, price) => total - price, totalBudget);
console.log(budget);

/* Expected Output:
10
*/