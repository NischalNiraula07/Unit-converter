/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/


let inputEl = document.getElementById("input-value")
let convertBtn = document.getElementById("convert-btn")
let lengthEl = document.getElementById("length-result")
let volumeEl = document.getElementById("volume-result")
let massEl = document.getElementById("mass-result")


addEventListener("click", function() {
    let inputValue = inputEl.value

    //length conversion
    let meterToFeet=(inputValue*3.281).toFixed(3)
    let feetToMeter=(inputValue/3.281).toFixed(3)
    lengthEl.innerHTML=`${inputValue} meters = ${meterToFeet} feet | ${inputValue} feet = ${feetToMeter} meters`
 

    //volume conversion
    let literToGallon=(inputValue*0.264).toFixed(3)
    let gallonToLiter=(inputValue/0.264).toFixed(3)
    volumeEl.innerHTML=`${inputValue} liters = ${literToGallon} gallons | ${inputValue} gallons = ${gallonToLiter} liters`



    //mass conversion
    let kilogramToPound=(inputValue*2.204).toFixed(3)
    let poundToKilogram=(inputValue/2.204).toFixed(3)
    massEl.innerHTML=`${inputValue} kilos= ${kilogramToPound} pounds | ${inputValue} pounds = ${poundToKilogram} kilos`


    
})