const unitSystem = document.getElementById("unitSystem");
const weightLabel = document.getElementById("weightLabel");
const heightLabel = document.getElementById("heightLabel");
const result = document.getElementById("result");

unitSystem.addEventListener("change", () => {
  if (unitSystem.value === "metric") {
    weightLabel.textContent = "Weight (kg)";
    heightLabel.textContent = "Height (cm)";
  } else {
    weightLabel.textContent = "Weight (lbs)";
    heightLabel.textContent = "Height (inches)";
  }
});

function calculateBMI() {
  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value);

  if (!weight || !height) {
    result.textContent = "⚠ Please enter valid values!";
    result.classList.add("text-red-300");
    return;
  }

  let bmi;
  if (unitSystem.value === "metric") {
    height = height / 100; // convert cm to meters
    bmi = weight / (height * height);
  } else {
    bmi = (weight / (height * height)) * 703; // imperial formula
  }

  bmi = bmi.toFixed(2);
  let category =
    bmi < 18.5 ? "Underweight" :
    bmi < 24.9 ? "Normal weight" :
    bmi < 29.9 ? "Overweight" : "Obesity";

  result.classList.remove("text-red-300");
  result.innerHTML = `✅ Your BMI is <span class="text-yellow-300">${bmi}</span> (${category})`;
}
