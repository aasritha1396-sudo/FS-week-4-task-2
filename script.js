// Array of student marks
let marks = [85, 72, 91, 68, 77];

// Function to calculate total marks
function calculateTotal(arr){

    let total = 0;

    for(let i = 0; i < arr.length; i++){

        total = total + arr[i];

    }

    return total;

}

// Function to calculate average
function calculateAverage(arr){

    return calculateTotal(arr) / arr.length;

}

// Function to find highest mark
function highestMark(arr){

    let highest = arr[0];

    for(let i = 1; i < arr.length; i++){

        if(arr[i] > highest){

            highest = arr[i];

        }

    }

    return highest;

}

// Function to find lowest mark
function lowestMark(arr){

    let lowest = arr[0];

    for(let i = 1; i < arr.length; i++){

        if(arr[i] < lowest){

            lowest = arr[i];

        }

    }

    return lowest;

}

// Function to display result
function displayResult(){

    document.getElementById("output").innerHTML =

    "<h3>Student Marks</h3>" +

    "Marks : " + marks.join(", ") +

    "<br><br>Total Marks : " + calculateTotal(marks) +

    "<br>Average Marks : " + calculateAverage(marks).toFixed(2) +

    "<br>Highest Marks : " + highestMark(marks) +

    "<br>Lowest Marks : " + lowestMark(marks);

}