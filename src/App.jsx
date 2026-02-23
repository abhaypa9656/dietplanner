import React, { useState } from 'react';
import DietForm from './components/DietForm';
import BmiResult from './components/BmiResult';
import CalorieChart from './components/CalorieChart';
import DietPlan from './components/DietPlan';
import GroceryList from './components/GroceryList';

function App() {
  const [userData, setUserData] = useState(null);

  const calculateResults = (data) => {
    const { age, gender, height, weight, activity, goal } = data;

    // BMI Calculation
    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);
    let bmiCategory = '';

    if (bmi < 18.5) bmiCategory = 'Underweight';
    else if (bmi >= 18.5 && bmi < 24.9) bmiCategory = 'Normal';
    else if (bmi >= 25 && bmi < 29.9) bmiCategory = 'Overweight';
    else bmiCategory = 'Obese';

    // BMR Calculation (Mifflin-St Jeor)
    let bmr = 10 * weight + 6.25 * height - 5 * age;
    bmr += gender === 'male' ? 5 : -161;

    // TDEE Calculation
    let activityMultiplier = 1.2;
    if (activity === 'low') activityMultiplier = 1.375;
    if (activity === 'moderate') activityMultiplier = 1.55;
    if (activity === 'high') activityMultiplier = 1.725;

    const tdee = Math.round(bmr * activityMultiplier);

    // Goal Calorie Calculation
    let targetCalories = tdee;
    if (goal === 'loss') targetCalories = tdee - 500;
    if (goal === 'gain') targetCalories = tdee + 500;
    if (goal === 'muscle') targetCalories = tdee + 300;

    // Macro Calculation
    let proteinPct = 0.3;
    let fatPct = 0.25;
    let carbPct = 0.45;

    if (goal === 'loss') { proteinPct = 0.4; carbPct = 0.3; }
    if (goal === 'muscle') { proteinPct = 0.35; carbPct = 0.45; fatPct = 0.2; }

    const proteinGrams = Math.round((targetCalories * proteinPct) / 4);
    const carbGrams = Math.round((targetCalories * carbPct) / 4);
    const fatGrams = Math.round((targetCalories * fatPct) / 9);

    setUserData({
      bmi: parseFloat(bmi.toFixed(1)),
      bmiCategory,
      tdee,
      targetCalories,
      macros: { carbs: carbGrams, protein: proteinGrams, fat: fatGrams },
      goal,
      weight
    });
  };

  const handleReset = () => {
    setUserData(null);
  };

  return (
    <div className="app-container">
      <header className="hero text-center text-white">
        <h1 className="display-4">Diet Planner</h1>
        <p className="lead">Your personalized health and nutrition journey starts here.</p>
      </header>

      <div className="container">
        <div className="row g-4 justify-content-center">
          {/* Left Column: Form */}
          <div className="col-lg-5 col-md-10">
            <DietForm onSubmit={calculateResults} onReset={handleReset} />
          </div>

          {/* Right Column: Results */}
          {userData && (
            <div className="col-lg-7 col-md-10 fade-in">
              <div className="row g-3">
                <div className="col-12">
                  <BmiResult bmi={userData.bmi} category={userData.bmiCategory} />
                </div>

                <div className="col-md-6">
                  <div className="modern-card text-center">
                    <h4 className="mb-1 text-primary-dark">Target Calories</h4>
                    <h2 className="display-5 text-success mb-0">{userData.targetCalories}</h2>
                    <p className="text-muted">kcal / day</p>
                    <hr />
                    <p className="small text-muted mb-0">Maintenance: {userData.tdee} kcal</p>
                  </div>
                </div>

                <div className="col-md-6">
                  <CalorieChart macros={userData.macros} />
                </div>

                <div className="col-12 mt-4">
                  <DietPlan goal={userData.goal} calories={userData.targetCalories} weight={userData.weight} />
                </div>

                <div className="col-12 mt-2">
                  <GroceryList />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
