/*const databaseWorker = new Worker("databaseWorker.js",{type:module}); */

/*Getting the Elements i need from the UI */

let incomeButton = document.getElementById("income-button");
let expenseButton = document.getElementById("expense-button");
let output = document.getElementById("net-worth-output");




incomeButton.addEventListener("click",function(event){

output.value = "cat";
});