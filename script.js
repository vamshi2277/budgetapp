let totalBudgetInput = document.getElementById("total_amount");
let expenseNameInput = document.getElementById("expense_name");
let expenseInput = document.getElementById("expense");
let button = document.querySelector("button");
let remainingBudget = document.querySelector("h3");
let expenseListHeading = document.querySelector("h4");
let expenseList = document.querySelector("ul");

let expenses = [];
let totalBudget = 0;

function calculateBudget() {
  let msg = document.querySelector("p");
  msg.innerHTML = "";

  totalBudget = parseInt(totalBudgetInput.value);
  let expenseName = expenseNameInput.value;
  let expenseAmount = parseInt(expenseInput.value);

  if (isNaN(totalBudget) || isNaN(expenseAmount)) {
    msg.innerHTML = "Please enter valid numbers for total budget and expense.";
    msg.style.color = "red";
    return;
  } else if (expenseName === "") {
    msg.innerHTML = "Please enter a description for the expense.";
    msg.style.color = "red";
    return;
  }
  expenses.push({ expenseName, expenseAmount });
  updateExpensesList();
  getTotalExpenses();
}

function updateExpensesList() {
  expenseListHeading.innerText = "Expenses List:";
  expenseList.innerHTML = "";
  expenses.forEach((expense) => {
    let li = document.createElement("li");
    li.innerHTML = `${expense.expenseName} : ${expense.expenseAmount}`;
    expenseList.appendChild(li);
  });
}

function getTotalExpenses() {
  let totalExpenses = expenses.reduce(
    (total, expenses) => total + expenses.expenseAmount,
    0
  );
  let remainingAmount = totalBudget - totalExpenses;
  remainingBudget.innerText = `Remaining Budget : ${remainingAmount}`;
  expenseInput.value = "";
  expenseNameInput.value = "";
  if (remainingAmount < 0) {
    remainingBudget.style.color = "red";
  } else {
    remainingBudget.style.color = "black";
  }
}
