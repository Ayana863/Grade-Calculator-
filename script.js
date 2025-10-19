// Input Collection
const sub1 = parseInt(prompt("Enter your Maths marks"))
const sub2 = parseInt(prompt("Enter your Computer Science marks"))
const sub3 = parseInt(prompt("Enter your Physics marks"))
const sub4 = parseInt(prompt("Enter your Chemistry marks"))
const sub5 = parseInt(prompt("Enter your English marks"))

//Total Calculation
const Total = sub1 + sub2 + sub3 + sub4 + sub5

//Average Calculation
const Average = Total / 5

// Grade Calculation
let grade = ""

if (Average >= 90) {
    grade = "A+"
} else if (Average >= 80) {
    grade = "A"
} else if (Average >= 70) {
    grade = "B"
} else if (Average >= 60) {
    grade = "C"
} else if (Average >= 50) {
    grade = "D"
} else {
    grade = "F"
}

// Displaying Results
alert(
    "Total Marks: " + Total + '\n' +
    "Average: " + Average + '\n' +
    "Grade: " + grade
)
