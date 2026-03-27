//Task 1 using forEach()
let cities = ["Paris", "Rome", "London", "Tokyo", "Honolulu"];
cities.forEach(upper => {
    console.log(upper.toUpperCase()); // Logs PARIS, ROME, LONDON, TOKYO, HONOLULU 
});

//Task 2 Transforming with Map
let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num => num*num);
console.log(squares); // logs [ 1, 4, 9, 16, 25 ]

//Task 3 Filtering
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(num => num > 79);
console.log(highScores); // [ 85, 90, 100 ]

//Task 4 Finding with find () and findIndex()
let favoriteFood = ["Pasta Con Broccoli", "Cheese Burgers", "Sweet Potato Casserole", "Spaghetti", "Chili"];
let greaterThanFour = favoriteFood.find(food => food.length > 4);
console.log(greaterThanFour); //Logs Pasta Con Broccoli
let greaterThanFourIndex = favoriteFood.indexOf(greaterThanFour);
console.log(greaterThanFourIndex); // Logs 0

//Task 5 Checking conditions
let temperatures = [45, 47, 50, 52, 53];
let hasOver90 = temperatures.some(temp => temp > 90);
let isAbove50 = temperatures.every(temp => temp > 50);
let results = [hasOver90, isAbove50]; 
console.log(results); // [false, false]

// Task 6 Reducing
let totalBudget = 100;
let prices = [25, 12, 40, 30];
let leftOverBudget;
leftOverBudget = prices.reduce((total, price) => {
   return total- price;
}, totalBudget);
console.log(leftOverBudget); // outputs -7