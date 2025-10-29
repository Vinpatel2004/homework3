/*
Full Name: Vin Sanjaykumar Patel
File: mytable.js
GUI Assignment: Creating an Interactive Dynamic Table
Email: vin_patel@student.uml.edu
Date: Oct 29, 2025
Copyright (c) 2025 by Vin. All rights reserved. May be freely copied or
excerpted for educational purposes with credit to the author.
Description: It's javascript file for the webpage which handles user input
validation, error messages, and creating multiplication table based on valid 
ranges given through the instruction pdf.

Citation:
1) https://www.w3schools.com/js/default.asp
*/


// global max and min for values input and cells
const Min_LIMIT = -50;
const Max_LIMIT = 50;
const Max_cells = 20000;

function errorShown(message) {  // displays error message if invalid input
    const error = document.getElementById('error_message');
    error.textContent = message;
    error.style.display = 'block';
    document.getElementById('tableplace').innerHTML = '';
}

function errorclear() {  // clearing the error message if not invalid
    document.getElementById('error_message').style.display = 'none';
}

// crucial function for generating multiplication table
function generate_Table() {
    errorclear(); // clearing any previous errors

    const minColumn = parseInt(document.getElementById('minColumn').value);
    const maxColumn = parseInt(document.getElementById('maxColumn').value);
    const minRow = parseInt(document.getElementById('minRow').value);
    const maxRow = parseInt(document.getElementById('maxRow').value);

    // validation 1 for all inputs are numbers
    if ([minColumn, maxColumn, minRow, maxRow].some(isNaN)) {
        return errorShown('Please enter valid numbers for all fields.');
    }

    // validation 2 for range checker limit only -50 to 50
    if (minColumn < Min_LIMIT || maxColumn > Max_LIMIT || minRow < Min_LIMIT || maxRow > Max_LIMIT) {
        return errorShown(`Please enter value between ${Min_LIMIT} and ${Max_LIMIT}. `);
    }

    // validation 3 for min <= max
    if (minColumn > maxColumn || minRow > maxRow) {
        return errorShown('Min values must be smaller than max values.');
    }

    // validation 4 for preventing oversize large table being generated to max cells
    const total_cells = (maxColumn - minColumn + 1) * (maxRow - minRow + 1);
    if(total_cells > Max_cells) {
        return errorShown('Table is large! Please enter smaller range.');
    }

    let tableHTML = '<table><tr><th></th>';
    for (let i = minColumn; i <= maxColumn; i++) tableHTML +=  `<th>${i}</th>`;
    tableHTML += '</tr>';

    for (let j = minRow; j <= maxRow; j++) {
        tableHTML += `<tr><th>${j}</th>`;
        for (let i = minColumn; i <= maxColumn; i++) tableHTML += `<td>${j * i}</td>`;
        tableHTML += '</tr>';
    }


    tableHTML += '</table>';
    document.getElementById('tableplace').innerHTML = tableHTML; 
}

document.getElementById('generateButton').onclick = generate_Table;


