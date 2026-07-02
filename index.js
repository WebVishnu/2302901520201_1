const input = document.getElementById("input")
const fromElement = document.getElementById("from")
const toElement = document.getElementById("to")
const resultElement = document.getElementById("result")

const convertValues = ['celsius', 'kelvin', 'fahrenheit']

function convert() {
    if (input.value == "") {
        resultElement.innerHTML = "add the value"
    } else if (fromElement.value == toElement.value) {
        resultElement.innerHTML = "can't be same"
    } else if (fromElement.value == 'celsius' && toElement.value == "kelvin") {
        resultElement.innerHTML = (Number(input.value) + 273).toFixed(2)
    } else if (fromElement.value == 'kelvin' && toElement.value == "celsius") {
        resultElement.innerHTML = (Number(input.value) - 273.15).toFixed(2)
    } else if (fromElement.value == 'fahrenheit' && toElement.value == "celsius") {
        resultElement.innerHTML = ((Number(input.value) - 32) * (5 / 9)).toFixed(2)
    } else if (fromElement.value == 'celsius' && toElement.value == "fahrenheit") {
        resultElement.innerHTML = Number(input.value) * (9 / 5) + 32
    } else if (fromElement.value == 'fahrenheit' && toElement.value == "kelvin") {
        resultElement.innerHTML = (Number(input.value) - 32) * (5 / 9) + 273.15
    } else if (fromElement.value == 'fahrenheit' && toElement.value == "kelvin") {
        resultElement.innerHTML = (Number(input.value) - 273.15)(9 / 5) + 32
    }
}


