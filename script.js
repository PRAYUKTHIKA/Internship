function convert() {
  const degrees = parseFloat(document.getElementById('degrees').value);
  const type = document.getElementById('type').value;
  const resultBox = document.getElementById('result');

  if (isNaN(degrees)) {
    resultBox.innerText = '⚠️ Please enter a valid number.';
    resultBox.style.color = '#dc3545';
    return;
  }

  let result;

  switch (type) {
    case 'fahrenheit':
      result = ((degrees - 32) * 5/9).toFixed(2) + " °C";
      break;
    case 'celsius':
      result = ((degrees * 9/5) + 32).toFixed(2) + " °F";
      break;
    case 'kelvin':
      result = (degrees - 273.15).toFixed(2) + " °C";
      break;
    default:
      result = "Invalid conversion type.";
  }

  resultBox.style.color = '#28a745';
  resultBox.innerText = `Converted Temperature: ${result}`;
}
