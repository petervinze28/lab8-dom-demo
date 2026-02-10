const title = document.getElementById('title');
const nameInput = document.getElementById('nameInput');
const ageInput = document.getElementById('ageInput');
const emailInput = document.getElementById('emailInput');
const output = document.getElementById('output');

// Query Selector
const description = document.querySelector('#description');
const button = document.querySelector('#btnClick');
const btnReset = document.querySelector('#btnReset');

// SUBMIT LOGIC
button.addEventListener('click', () => {
    let name = nameInput.value;
    let age = ageInput.value;
    let email = emailInput.value;

    output.innerHTML = `<p><strong>Form Processed!</strong></p>`;

    if(age == 18) {
        output.innerHTML += `<p>Welcome ${name}, you are now an Adult! (Loose)</p>`;
    } else {
        output.innerHTML += `<p>Hello ${name}, you are ${age} years old.</p>`;
    }

    if(name !== "" && age !== "" && email !== "") {
        output.innerHTML += `<p>Verification sent to: ${email}</p>`;
    } else {
        output.innerHTML += `<p style="border-color: #e74c3c; color: #e74c3c;">Please fill in all fields.</p>`;
    }
});

// RESET LOGIC
btnReset.addEventListener('click', () => {
    nameInput.value = "";
    ageInput.value = "";
    emailInput.value = "";
    output.innerHTML = "";
});