// function calculateMean(values) {
//     let numbers = values.split(',').map(Number);
//     let sum = numbers.reduce((a, b) => a + b, 0);
//     return sum / numbers.length;
// }

// function calculateMedian(values) {
//     let numbers = values.split(',').map(Number).sort((a, b) => a - b);
//     let middleIndex = Math.floor(numbers.length / 2);
//     if (numbers.length % 2 === 0) {
//         return (numbers[middleIndex - 1] + numbers[middleIndex]) / 2;
//     } else {
//         return numbers[middleIndex];
//     }
// }

// function calculateMode(values) {
//     let numbers = values.split(',').map(Number);
//     let frequency = {};
//     for (let num of numbers) {
//         frequency[num] = (frequency[num] || 0) + 1;
//     }
//     let maxFrequency = Math.max(...Object.values(frequency));
//     let modes = Object.keys(frequency).filter(key => frequency[key] === maxFrequency);
//     return modes.join(', ');
// }

// function calculateStdDev(values) {
//     let mean = calculateMean(values);
//     let numbers = values.split(',').map(Number);
//     let variance = numbers.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / numbers.length;
//     return Math.sqrt(variance);
// }

// function calculateVariance(values) {
//     let mean = calculateMean(values);
//     let numbers = values.split(',').map(Number);
//     return numbers.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / numbers.length;
// }

// function calculateRange(values) {
//     let numbers = values.split(',').map(Number);
//     return Math.max(...numbers) - Math.min(...numbers);
// }


let display = document.getElementById("display");

// Append numbers / symbols
function append(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteChar() {
    display.value = display.value.slice(0, -1);
}

// Main calculator function
function calculate(value) {
    try {
        let x = parseFloat(display.value);

        switch (value) {
            case '=':
                display.value = eval(display.value);
                break;

            case '+':
            case '-':
            case '*':
            case '/':
            case '%':
                display.value += value;
                break;

            // Scientific
            case 'sin':
                display.value = Math.sin(x);
                break;
            case 'cos':
                display.value = Math.cos(x);
                break;
            case 'tan':
                display.value = Math.tan(x);
                break;
            case 'log':
                display.value = Math.log10(x);
                break;
            case 'ln':
                display.value = Math.log(x);
                break;
            case 'sqrt':
                display.value = Math.sqrt(x);
                break;
            case 'pow2':
                display.value = Math.pow(x, 2);
                break;
            case 'pow3':
                display.value = Math.pow(x, 3);
                break;
            case '1/x':
                display.value = 1 / x;
                break;
            case 'exp':
                display.value = Math.exp(x);
                break;
            case '10^x':
                display.value = Math.pow(10, x);
                break;
            case '!':
                display.value = factorial(x);
                break;
            case 'abs':
                display.value = Math.abs(x);
                break;

            // Trigonometry inverse & hyperbolic
            case 'asin':
                display.value = Math.asin(x);
                break;
            case 'acos':
                display.value = Math.acos(x);
                break;
            case 'atan':
                display.value = Math.atan(x);
                break;
            case 'sinh':
                display.value = Math.sinh(x);
                break;
            case 'cosh':
                display.value = Math.cosh(x);
                break;
            case 'tanh':
                display.value = Math.tanh(x);
                break;
            case 'asinh':
                display.value = Math.asinh(x);
                break;
            case 'acosh':
                display.value = Math.acosh(x);
                break;
            case 'atanh':
                display.value = Math.atanh(x);
                break;

            // Statistics (comma-separated input)
            case 'mean':
                display.value = mean();
                break;
            case 'median':
                display.value = median();
                break;
            case 'mode':
                display.value = mode();
                break;
            case 'stdDev':
                display.value = stdDev();
                break;
            case 'variance':
                display.value = variance();
                break;
            case 'range':
                display.value = range();
                break;
            case 'min':
                display.value = Math.min(...getNumbers());
                break;
            case 'max':
                display.value = Math.max(...getNumbers());
                break;
            case 'count':
                display.value = getNumbers().length;
                break;
            case 'sum':
                display.value = sum();
                break;
        }
    } catch {
        display.value = "Error";
    }
}

// Factorial
function factorial(n) {
    if (n < 0) return "Error";
    if (n === 0) return 1;
    let result = 1;
    for (let i = 1; i <= n; i++) result *= i;
    return result;
}

// --- Statistics helpers ---
function getNumbers() {
    return display.value.split(',').map(Number);
}

function sum() {
    return getNumbers().reduce((a, b) => a + b, 0);
}

function mean() {
    let nums = getNumbers();
    return sum() / nums.length;
}

function median() {
    let nums = getNumbers().sort((a, b) => a - b);
    let mid = Math.floor(nums.length / 2);
    return nums.length % 2 !== 0
        ? nums[mid]
        : (nums[mid - 1] + nums[mid]) / 2;
}

function mode() {
    let nums = getNumbers();
    let freq = {};
    let max = 0, mode;

    nums.forEach(n => {
        freq[n] = (freq[n] || 0) + 1;
        if (freq[n] > max) {
            max = freq[n];
            mode = n;
        }
    });
    return mode;
}

function variance() {
    let m = mean();
    let nums = getNumbers();
    return nums.reduce((a, b) => a + (b - m) ** 2, 0) / nums.length;
}

function stdDev() {
    return Math.sqrt(variance());
}

function range() {
    let nums = getNumbers();
    return Math.max(...nums) - Math.min(...nums);
}

// --- Angle conversions ---
function toDegrees() {
    display.value = parseFloat(display.value) * (180 / Math.PI);
}

function toRadians() {
    display.value = parseFloat(display.value) * (Math.PI / 180);
}

function toGradians() {
    display.value = parseFloat(display.value) * (200 / Math.PI);
}

// --- Tabs ---
function openTab(tabId) {
    let tabs = document.querySelectorAll(".tab-pane");
    let buttons = document.querySelectorAll(".tab-button");

    tabs.forEach(tab => tab.classList.remove("active"));
    buttons.forEach(btn => btn.classList.remove("active"));

    document.getElementById(tabId).classList.add("active");
    event.target.classList.add("active");
}