# 🧮 Calculator Web Application

A simple and responsive Calculator built using HTML, CSS Grid, and JavaScript.  
This calculator performs basic arithmetic operations with a clean grid layout design.

---

## 🚀 Features

- ➕ Addition
- ➖ Subtraction
- ✖ Multiplication
- ➗ Division
- 🔄 AC (All Clear) functionality
- 🔢 Decimal number support
- 📱 Responsive grid layout using CSS Grid
- 🖥️ Real-time display updates

---

## 🛠️ Technologies Used

- **HTML5** – Structure  
- **CSS3 (Grid Layout)** – Styling and layout  
- **JavaScript (Vanilla JS)** – Calculator logic  

---

## 📁 Project Structure

Calculator/  
│── calculator.html  
│── calculator.js  
│── README.md  

---

## ⚙️ How It Works

### 🔢 Number Input
- Clicking number buttons appends values to the current input.
- Decimal point is restricted to one per number.

### ➕ Operator Handling
- When an operator (+, -, x, /) is clicked:
  - Current input is stored as previous input
  - Operator is stored
  - Waits for next number

### 🟰 Equal Button
- Performs calculation using:
  - Previous number
  - Selected operator
  - Current number
- Displays the result

### 🔄 AC Button
- Clears:
  - Current input
  - Previous input
  - Operator
- Resets display to 0

---

## 📱 Layout Design

- Built using **CSS Grid**
- 4 columns × 6 rows layout
- Special button placements:
  - **AC** spans 2 columns
  - **0** spans 2 columns
  - **=** spans 2 rows

---

## 🎯 Future Improvements

- Add keyboard support
- Add backspace button
- Add percentage (%) functionality
- Improve UI with modern design
- Add dark/light mode toggle

---

## 💡 How to Run

1. Download or clone the project
2. Open `calculator.html` in your browser
3. Start calculating 🎉

---

## 👩‍💻 Author

Deekshitha Baindla  
Frontend Developer | Web Developer