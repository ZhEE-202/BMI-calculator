const form = document.querySelector("#bmi-form");
const height = document.querySelector("#height-value");
const heightUnit = document.querySelector("#select-height");
const weight = document.querySelector("#weight-value");
const weightUnit = document.querySelector("#select-weight");
const Result = document.querySelector("#result-value");
const displayResult = document.querySelector("#result-display");
const underWeight = document.querySelector("#under-weight");
const normalWeight = document.querySelector("#normal-weight");
const overWeight = document.querySelector("#over-weight");
const obese = document.querySelector("#obese");
const female = document.querySelector("#female");
const male = document.querySelector("#male");
const errorMessage = document.querySelector("#error-message");
const age = document.querySelector("#age-value");

let selectedGender = "";

female.addEventListener("click", function() {
  selectedGender = "female";
  female.style.border = "1px solid";
  male.style.border = "none";
});

male.addEventListener("click", function() {
  selectedGender = "male";
  male.style.border = "1px solid";
  female.style.border = "none";
});


function hideAllTips() {
  underWeight.style.display = "none";
  normalWeight.style.display = "none";
  overWeight.style.display = "none";
  obese.style.display = "none";
}


    
form.addEventListener("submit", function(e){
    e.preventDefault();
    
    const rawWeight = parseFloat(weight.value);
    const rawHeight = parseFloat(height.value);
    const rawAge = parseInt(age.value);
    const heightUnitSelect = heightUnit.value;
    const weightUnitSelect = weightUnit.value;

    if (isNaN(rawHeight) || rawHeight <= 0 || isNaN(rawWeight) || rawWeight <= 0) {
    errorMessage.textContent = "Please enter valid positive numbers for height and weight.";
    hideAllTips();
    Result.textContent = "";
    displayResult.textContent = "";
    return; // Stop the function here
    }

    if (isNaN(rawAge) || rawAge < 2 || rawAge > 120) {
      errorMessage.textContent = "Please enter a valid age between 2 and 120.";
      hideAllTips();
      Result.textContent = "";
      displayResult.textContent = "";
      return;
    }

    if (!selectedGender) {
      errorMessage.textContent = "Please select a gender.";
      return;
    }

    // Clear any previous error messages once inputs pass validation
    errorMessage.textContent = "";
    
    let heightInMeters = 0;
    if (heightUnitSelect === 'm') {
      heightInMeters = rawHeight;
    } else if (heightUnitSelect === 'cm') {
      heightInMeters = rawHeight / 100; // 100 cm = 1 m
    } else if (heightUnitSelect === 'ft') {
      heightInMeters = rawHeight * 0.3048; // 1 foot = 0.3048 m
    }
    
    let weightInKg = 0;
      if (weightUnitSelect === 'kg') {
        weightInKg = rawWeight;
      } else if (weightUnitSelect === 'lbs') {
        weightInKg = rawWeight * 0.45359237; // 1 lb = 0.45359237 kg
      }
      
      
      const bmi = weightInKg / (heightInMeters * heightInMeters);
      const roundedBmi = bmi.toFixed(1);
      
      Result.textContent = ` ${roundedBmi}`;


      hideAllTips();

      let category = '';
      if (bmi < 18.5) {
        category = 'Underweight';
        displayResult.style.color = "#3B82F6";
        Result.style.color = "#3B82F6";
        underWeight.style.display = "flex";
      } else if (bmi < 25) {
        category = 'Normal weight';
        displayResult.style.color = "#22C55E";
        Result.style.color = "#22C55E";
        normalWeight.style.display = "flex";
      } else if (bmi < 30) {
        category = 'Overweight';
        displayResult.style.color = "#EAB308";
        Result.style.color = "#EAB308";
        overWeight.style.display = "flex";
      } else {
        category = 'Obese';
        displayResult.style.color = "#EF4444";
        Result.style.color = "#EF4444";
        obese.style.display = "flex";
      }
      displayResult.textContent = category;
  

  // 5. Reset form and gender border state
      form.reset();


      selectedGender = "";
      female.style.border = "none";
      male.style.border = "none";



  });

      

