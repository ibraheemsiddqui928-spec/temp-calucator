// Celsius to Fahrenheit Result:
let celsiusInput = Number(prompt("Enter temperature in Celsius (°C):"));
let fahrenheitResult = (celsiusInput * 9) / 5 + 32;
alert(`Celsius to Fahrenheit Result:
Input: ${celsiusInput}°C
Converted: ${fahrenheitResult.toFixed(1)}°F`);
// Fahrenheit to Celsius Result:
let fahrenheitInput = Number(prompt("Enter temperature in Fahrenheit (°F):"));
let celsiusResult = (fahrenheitInput - 32) * 5 / 9;
alert(`Fahrenheit to Celsius Result:
Input: ${fahrenheitInput}°F
Converted: ${celsiusResult.toFixed(1)}°C`);


