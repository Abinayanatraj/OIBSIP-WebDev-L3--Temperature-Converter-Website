// Get HTML elements
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");

const errorMessage = document.getElementById("errorMessage");
const results = document.getElementById("results");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");


// Convert button event
convertBtn.addEventListener("click", convertTemperature);


// Temperature conversion function
function convertTemperature() {

    // Get input value
    const value = temperatureInput.value.trim();

    // Clear previous error
    errorMessage.style.display = "none";
    errorMessage.textContent = "";

    // Hide results initially
    results.style.display = "none";


    // Validate empty input
    if (value === "") {

        showError("Please enter a temperature value.");

        return;
    }


    // Convert input into number
    const temperature = Number(value);


    // Validate numeric input
    if (!Number.isFinite(temperature)) {

        showError("Please enter a valid numeric temperature.");

        return;
    }


    // Get selected unit
    const unit = unitSelect.value;


    let celsius;
    let fahrenheit;
    let kelvin;


    // Celsius input
    if (unit === "celsius") {

        celsius = temperature;

        // Check absolute zero
        if (celsius < -273.15) {

            showError(
                "Temperature cannot be below absolute zero (-273.15°C)."
            );

            return;
        }

        fahrenheit = (celsius * 9 / 5) + 32;

        kelvin = celsius + 273.15;
    }


    // Fahrenheit input
    else if (unit === "fahrenheit") {

        fahrenheit = temperature;

        // Convert Fahrenheit to Celsius
        celsius = (fahrenheit - 32) * 5 / 9;

        // Check absolute zero
        if (celsius < -273.15) {

            showError(
                "Temperature cannot be below absolute zero (-459.67°F)."
            );

            return;
        }

        kelvin = celsius + 273.15;
    }


    // Kelvin input
    else if (unit === "kelvin") {

        kelvin = temperature;

        // Kelvin cannot be negative
        if (kelvin < 0) {

            showError(
                "Kelvin temperature cannot be below 0 K."
            );

            return;
        }

        celsius = kelvin - 273.15;

        fahrenheit = (celsius * 9 / 5) + 32;
    }


    // Display results
    celsiusResult.textContent =
        `${formatTemperature(celsius)} °C`;

    fahrenheitResult.textContent =
        `${formatTemperature(fahrenheit)} °F`;

    kelvinResult.textContent =
        `${formatTemperature(kelvin)} K`;


    // Show results
    results.style.display = "block";
}


// Display error message
function showError(message) {

    errorMessage.textContent = message;

    errorMessage.style.display = "block";
}


// Format temperature values
function formatTemperature(value) {

    return Number(value.toFixed(2));
}