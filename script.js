// DOM Elements
const calorieForm = document.getElementById('calorieForm');
const resultsSection = document.getElementById('results');
const resetBtn = document.getElementById('resetBtn');

// Results elements
const dailyCaloriesEl = document.getElementById('dailyCalories');
const goalCaloriesEl = document.getElementById('goalCalories');
const goalTextEl = document.getElementById('goalText');

// Macronutrient elements
const proteinValueEl = document.getElementById('proteinValue');
const proteinPercentageEl = document.getElementById('proteinPercentage');
const proteinBarEl = document.getElementById('proteinBar');

const carbsValueEl = document.getElementById('carbsValue');
const carbsPercentageEl = document.getElementById('carbsPercentage');
const carbsBarEl = document.getElementById('carbsBar');

const fatsValueEl = document.getElementById('fatsValue');
const fatsPercentageEl = document.getElementById('fatsPercentage');
const fatsBarEl = document.getElementById('fatsBar');

const fiberValueEl = document.getElementById('fiberValue');
const fiberPercentageEl = document.getElementById('fiberPercentage');
const fiberBarEl = document.getElementById('fiberBar');

// Recommendation elements
const waterIntakeEl = document.getElementById('waterIntake');
const exerciseRecommendationEl = document.getElementById('exerciseRecommendation');

// Unit toggle elements
const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const imperialHeight = document.getElementById('imperialHeight');
const heightFeetInput = document.getElementById('heightFeet');
const heightInchesInput = document.getElementById('heightInches');

// Unit toggle buttons
const weightUnitBtns = document.querySelectorAll('[data-unit="kg"], [data-unit="lbs"]');
const heightUnitBtns = document.querySelectorAll('[data-unit="cm"], [data-unit="ft"]');

// Current unit states
let currentWeightUnit = 'kg';
let currentHeightUnit = 'cm';

// Event Listeners
calorieForm.addEventListener('submit', handleFormSubmit);
resetBtn.addEventListener('click', resetCalculator);

// Unit toggle event listeners
weightUnitBtns.forEach(btn => {
    btn.addEventListener('click', () => handleUnitToggle(btn, 'weight'));
});

heightUnitBtns.forEach(btn => {
    btn.addEventListener('click', () => handleUnitToggle(btn, 'height'));
});

// Unit toggle handler
function handleUnitToggle(clickedBtn, type) {
    const unitBtns = clickedBtn.parentElement.querySelectorAll('.unit-btn');
    const newUnit = clickedBtn.dataset.unit;
    
    // Update active state
    unitBtns.forEach(btn => btn.classList.remove('active'));
    clickedBtn.classList.add('active');
    
    if (type === 'weight') {
        if (currentWeightUnit !== newUnit) {
            convertWeightUnit(currentWeightUnit, newUnit);
            currentWeightUnit = newUnit;
        }
    } else if (type === 'height') {
        if (currentHeightUnit !== newUnit) {
            convertHeightUnit(currentHeightUnit, newUnit);
            currentHeightUnit = newUnit;
        }
    }
}

// Convert weight between units
function convertWeightUnit(fromUnit, toUnit) {
    if (!weightInput.value) return;
    
    const currentValue = parseFloat(weightInput.value);
    let newValue;
    
    if (fromUnit === 'kg' && toUnit === 'lbs') {
        newValue = currentValue * 2.20462;
        weightInput.min = '66';
        weightInput.max = '660';
    } else if (fromUnit === 'lbs' && toUnit === 'kg') {
        newValue = currentValue * 0.453592;
        weightInput.min = '30';
        weightInput.max = '300';
    }
    
    if (newValue) {
        weightInput.value = newValue.toFixed(1);
    }
}

// Convert height between units
function convertHeightUnit(fromUnit, toUnit) {
    if (fromUnit === 'cm' && toUnit === 'ft') {
        // Show imperial inputs
        imperialHeight.style.display = 'block';
        heightInput.style.display = 'none';
        
        // Convert cm to feet/inches
        if (heightInput.value) {
            const heightInCm = parseInt(heightInput.value);
            const heightInInches = heightInCm / 2.54;
            const feet = Math.floor(heightInInches / 12);
            const inches = Math.round(heightInInches % 12);
            
            heightFeetInput.value = feet;
            heightInchesInput.value = inches;
        }
    } else if (fromUnit === 'ft' && toUnit === 'cm') {
        // Hide imperial inputs
        imperialHeight.style.display = 'none';
        heightInput.style.display = 'block';
        
        // Convert feet/inches to cm
        if (heightFeetInput.value && heightInchesInput.value) {
            const feet = parseInt(heightFeetInput.value);
            const inches = parseInt(heightInchesInput.value);
            const heightInCm = (feet * 12 + inches) * 2.54;
            heightInput.value = Math.round(heightInCm);
        }
    }
}

// Form submission handler
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const activity = parseFloat(document.getElementById('activity').value);
    const goal = document.getElementById('goal').value;
    
    let weight, height;
    
    // Handle weight conversion
    if (currentWeightUnit === 'lbs') {
        weight = parseFloat(weightInput.value) * 0.453592; // Convert lbs to kg
    } else {
        weight = parseFloat(weightInput.value);
    }
    
    // Handle height conversion
    if (currentHeightUnit === 'ft') {
        const feet = parseInt(heightFeetInput.value);
        const inches = parseInt(heightInchesInput.value);
        height = (feet * 12 + inches) * 2.54; // Convert to cm
    } else {
        height = parseInt(heightInput.value);
    }
    
    // Validate inputs
    if (!age || !gender || !weight || !height || !activity || !goal) {
        alert('Please fill in all fields');
        return;
    }
    
    // Additional validation for imperial units
    if (currentHeightUnit === 'ft') {
        const feet = parseInt(heightFeetInput.value);
        const inches = parseInt(heightInchesInput.value);
        if (!feet || !inches) {
            alert('Please fill in both feet and inches');
            return;
        }
    }
    
    // Calculate calories and nutrition
    const results = calculateNutrition(age, gender, weight, height, activity, goal);
    
    // Display results with animations
    displayResults(results);
}

// Calculate BMR using Mifflin-St Jeor Equation
function calculateBMR(age, gender, weight, height) {
    if (gender === 'male') {
        return 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        return 10 * weight + 6.25 * height - 5 * age - 161;
    }
}

// Calculate Total Daily Energy Expenditure (TDEE)
function calculateTDEE(bmr, activity) {
    return bmr * activity;
}

// Calculate goal calories based on weight goal
function calculateGoalCalories(tdee, goal) {
    switch (goal) {
        case 'lose-025':
            return Math.round(tdee - 250); // 250 calorie deficit for 0.25kg/week loss
        case 'lose-05':
            return Math.round(tdee - 500); // 500 calorie deficit for 0.5kg/week loss
        case 'lose-1':
            return Math.round(tdee - 1000); // 1000 calorie deficit for 1kg/week loss
        case 'gain-025':
            return Math.round(tdee + 250); // 250 calorie surplus for 0.25kg/week gain
        case 'gain-05':
            return Math.round(tdee + 500); // 500 calorie surplus for 0.5kg/week gain
        case 'gain-1':
            return Math.round(tdee + 1000); // 1000 calorie surplus for 1kg/week gain
        default:
            return Math.round(tdee); // Maintain weight
    }
}

// Calculate macronutrients with improved accuracy
function calculateMacros(goalCalories, goal, weight, activity, gender) {
    let proteinGrams, carbsGrams, fatsGrams;
    
    // Calculate protein based on body weight and goal
    if (goal.startsWith('lose')) {
        // Higher protein for weight loss to preserve muscle mass
        proteinGrams = weight * 2.2; // 2.2g per kg body weight
    } else if (goal.startsWith('gain')) {
        // Moderate protein for muscle building
        proteinGrams = weight * 1.8; // 1.8g per kg body weight
    } else {
        // Maintenance protein
        proteinGrams = weight * 1.6; // 1.6g per kg body weight
    }
    
    // Calculate fats (20-35% of total calories)
    let fatPercentage;
    if (goal.startsWith('lose')) {
        fatPercentage = 0.25; // 25% for weight loss
    } else if (goal.startsWith('gain')) {
        fatPercentage = 0.20; // 20% for weight gain
    } else {
        fatPercentage = 0.30; // 30% for maintenance
    }
    
    fatsGrams = Math.round((goalCalories * fatPercentage) / 9); // 9 calories per gram
    
    // Calculate remaining calories for carbs
    const proteinCalories = proteinGrams * 4; // 4 calories per gram
    const fatCalories = fatsGrams * 9;
    const remainingCalories = goalCalories - proteinCalories - fatCalories;
    carbsGrams = Math.round(remainingCalories / 4); // 4 calories per gram
    
    // Ensure minimum carb intake
    const minCarbs = weight * 2; // Minimum 2g per kg body weight
    if (carbsGrams < minCarbs) {
        carbsGrams = Math.round(minCarbs);
        // Recalculate fats to maintain total calories
        const newCarbsCalories = carbsGrams * 4;
        const newRemainingCalories = goalCalories - proteinCalories - newCarbsCalories;
        fatsGrams = Math.round(newRemainingCalories / 9);
    }
    
    // Round protein to whole number
    proteinGrams = Math.round(proteinGrams);
    
    // Calculate percentages
    const proteinRatio = (proteinCalories / goalCalories) * 100;
    const carbsRatio = (carbsGrams * 4 / goalCalories) * 100;
    const fatsRatio = (fatsGrams * 9 / goalCalories) * 100;
    
    // Calculate fiber (14g per 1000 calories minimum)
    const fiber = Math.round(Math.max(goalCalories / 1000 * 14, 25));
    
    return {
        protein: proteinGrams,
        carbs: carbsGrams,
        fats: fatsGrams,
        fiber,
        proteinRatio: Math.round(proteinRatio),
        carbsRatio: Math.round(carbsRatio),
        fatsRatio: Math.round(fatsRatio)
    };
}

// Calculate zigzag calorie schedule
function calculateZigzagSchedule(goalCalories, goal, tdee) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const schedule = [];
    
    let baseCalories = goalCalories;
    let variation = 0;
    
    // Determine variation based on goal
    if (goal.startsWith('lose')) {
        variation = Math.round(tdee * 0.15); // 15% variation for weight loss
    } else if (goal.startsWith('gain')) {
        variation = Math.round(tdee * 0.12); // 12% variation for weight gain
    } else {
        variation = Math.round(tdee * 0.10); // 10% variation for maintenance
    }
    
    // Create zigzag pattern
    days.forEach((day, index) => {
        let dayCalories;
        let dayType;
        
        if (index % 3 === 0) {
            // High calorie days (every 3rd day)
            dayCalories = baseCalories + variation;
            dayType = 'high';
        } else if (index % 3 === 1) {
            // Low calorie days
            dayCalories = baseCalories - variation;
            dayType = 'low';
        } else {
            // Maintenance days
            dayCalories = baseCalories;
            dayType = 'maintenance';
        }
        
        schedule.push({
            day: day,
            calories: Math.round(dayCalories),
            type: dayType
        });
    });
    
    return schedule;
}

// Display zigzag schedule
function displayZigzagSchedule(schedule) {
    const zigzagGrid = document.getElementById('zigzagGrid');
    zigzagGrid.innerHTML = '';
    
    schedule.forEach((dayData, index) => {
        const dayElement = document.createElement('div');
        dayElement.className = `zigzag-day ${dayData.type}`;
        dayElement.style.animationDelay = `${index * 0.1}s`;
        
        dayElement.innerHTML = `
            <div class="day-name">${dayData.day}</div>
            <div class="day-calories">${dayData.calories}</div>
            <div class="day-type">${dayData.type}</div>
        `;
        
        zigzagGrid.appendChild(dayElement);
    });
    
    // Add summary
    const summaryElement = document.createElement('div');
    summaryElement.className = 'zigzag-summary';
    
    const avgCalories = Math.round(schedule.reduce((sum, day) => sum + day.calories, 0) / 7);
    const highDays = schedule.filter(day => day.type === 'high').length;
    const lowDays = schedule.filter(day => day.type === 'low').length;
    const maintenanceDays = schedule.filter(day => day.type === 'maintenance').length;
    
    summaryElement.innerHTML = `
        <h4>Weekly Summary</h4>
        <p>Average: ${avgCalories} calories/day | High: ${highDays} days | Low: ${lowDays} days | Maintenance: ${maintenanceDays} days</p>
    `;
    
    zigzagGrid.appendChild(summaryElement);
}

// Calculate water intake
function calculateWaterIntake(weight) {
    // 30-35ml per kg of body weight
    const waterLiters = (weight * 0.033).toFixed(1);
    return waterLiters;
}

// Get exercise recommendation
function getExerciseRecommendation(goal, activity) {
    if (goal.startsWith('lose')) {
        const rate = goal.split('-')[1];
        switch (rate) {
            case '025':
                return 'Aim for 150-200 minutes of moderate cardio per week plus 2-3 strength training sessions';
            case '05':
                return 'Aim for 200-300 minutes of moderate cardio per week plus 3 strength training sessions';
            case '1':
                return 'Aim for 300+ minutes of cardio per week plus 3-4 strength training sessions. Consider consulting a professional for this aggressive goal.';
            default:
                return 'Aim for 150-300 minutes of moderate cardio per week plus strength training';
        }
    } else if (goal.startsWith('gain')) {
        const rate = goal.split('-')[1];
        switch (rate) {
            case '025':
                return 'Focus on strength training 2-3 times per week with progressive overload and moderate cardio';
            case '05':
                return 'Focus on strength training 3-4 times per week with progressive overload and light cardio';
            case '1':
                return 'Focus on strength training 4-5 times per week with progressive overload. Minimize cardio and ensure adequate rest.';
            default:
                return 'Focus on strength training 3-4 times per week with progressive overload';
        }
    } else {
        return 'Maintain current activity level with regular exercise 3-5 times per week';
    }
}

// Main calculation function
function calculateNutrition(age, gender, weight, height, activity, goal) {
    const bmr = calculateBMR(age, gender, weight, height);
    const tdee = calculateTDEE(bmr, activity);
    const goalCalories = calculateGoalCalories(tdee, goal);
    const macros = calculateMacros(goalCalories, goal, weight, activity, gender);
    const waterIntake = calculateWaterIntake(weight);
    const exerciseRecommendation = getExerciseRecommendation(goal, activity);
    const zigzagSchedule = calculateZigzagSchedule(goalCalories, goal, tdee);
    
    return {
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        goalCalories,
        macros,
        waterIntake,
        exerciseRecommendation,
        zigzagSchedule,
        goal
    };
}

// Animate number counting
function animateNumber(element, target, duration = 1500) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.round(current);
    }, 16);
}

// Animate progress bars
function animateProgressBar(element, percentage, duration = 1500) {
    element.style.width = '0%';
    
    setTimeout(() => {
        element.style.width = percentage + '%';
    }, 500);
}

// Display results with animations
function displayResults(results) {
    console.log('Results:', results); // Debug log
    
    // Show results section
    resultsSection.classList.remove('hidden');
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Update goal text
    const goalTexts = {
        'maintain': 'to maintain weight',
        'lose-025': 'to lose 0.25kg per week',
        'lose-05': 'to lose 0.5kg per week',
        'lose-1': 'to lose 1kg per week',
        'gain-025': 'to gain 0.25kg per week',
        'gain-05': 'to gain 0.5kg per week',
        'gain-1': 'to gain 1kg per week'
    };
    goalTextEl.textContent = goalTexts[results.goal] || 'to maintain weight';
    
    // Animate calorie values
    setTimeout(() => {
        animateNumber(dailyCaloriesEl, results.tdee);
    }, 300);
    
    setTimeout(() => {
        animateNumber(goalCaloriesEl, results.goalCalories);
    }, 600);
    
    // Animate macronutrient values
    setTimeout(() => {
        animateNumber(proteinValueEl, results.macros.protein);
        proteinPercentageEl.textContent = Math.round(results.macros.proteinRatio) + '%';
        animateProgressBar(proteinBarEl, results.macros.proteinRatio);
    }, 900);
    
    setTimeout(() => {
        animateNumber(carbsValueEl, results.macros.carbs);
        carbsPercentageEl.textContent = Math.round(results.macros.carbsRatio) + '%';
        animateProgressBar(carbsBarEl, results.macros.carbsRatio);
    }, 1200);
    
    setTimeout(() => {
        animateNumber(fatsValueEl, results.macros.fats);
        fatsPercentageEl.textContent = Math.round(results.macros.fatsRatio) + '%';
        animateProgressBar(fatsBarEl, results.macros.fatsRatio);
    }, 1500);
    
    setTimeout(() => {
        animateNumber(fiberValueEl, results.macros.fiber);
        fiberPercentageEl.textContent = 'Daily';
        animateProgressBar(fiberBarEl, 100);
    }, 1800);
    
    // Update recommendations
    setTimeout(() => {
        waterIntakeEl.textContent = results.waterIntake + ' liters per day';
        exerciseRecommendationEl.textContent = results.exerciseRecommendation;
    }, 2100);

    // Display zigzag schedule with delay
    setTimeout(() => {
        displayZigzagSchedule(results.zigzagSchedule);
    }, 2400);
}

// Reset calculator
function resetCalculator() {
    // Hide results
    resultsSection.classList.add('hidden');
    
    // Reset form
    calorieForm.reset();
    
    // Reset unit states
    currentWeightUnit = 'kg';
    currentHeightUnit = 'cm';
    
    // Reset unit buttons
    weightUnitBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.unit === 'kg') btn.classList.add('active');
    });
    
    heightUnitBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.unit === 'cm') btn.classList.add('active');
    });
    
    // Reset height display
    imperialHeight.style.display = 'none';
    heightInput.style.display = 'block';
    
    // Reset input constraints
    weightInput.min = '30';
    weightInput.max = '300';
    heightInput.min = '100';
    heightInput.max = '250';
    
    // Reset all values
    dailyCaloriesEl.textContent = '0';
    goalCaloriesEl.textContent = '0';
    
    proteinValueEl.textContent = '0g';
    proteinPercentageEl.textContent = '0%';
    proteinBarEl.style.width = '0%';
    
    carbsValueEl.textContent = '0g';
    carbsPercentageEl.textContent = '0%';
    carbsBarEl.style.width = '0%';
    
    fatsValueEl.textContent = '0g';
    fatsPercentageEl.textContent = '0%';
    fatsBarEl.style.width = '0%';
    
    fiberValueEl.textContent = '0g';
    fiberPercentageEl.textContent = '0%';
    fiberBarEl.style.width = '0%';
    
    waterIntakeEl.textContent = '0 liters per day';
    exerciseRecommendationEl.textContent = 'Moderate activity recommended';
    
    // Clear zigzag schedule
    const zigzagGrid = document.getElementById('zigzagGrid');
    if (zigzagGrid) {
        zigzagGrid.innerHTML = '';
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Add input validation and real-time feedback
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="number"]');
    
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            const value = parseFloat(this.value);
            const min = parseFloat(this.min);
            const max = parseFloat(this.max);
            
            if (value < min || value > max) {
                this.style.borderColor = '#ff6b6b';
                this.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.1)';
            } else {
                this.style.borderColor = '#667eea';
                this.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
            }
        });
        
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.style.borderColor = '#e1e5e9';
                this.style.boxShadow = 'none';
            }
        });
    });
    
    // Add smooth hover effects for form elements
    const formElements = document.querySelectorAll('.form-group input, .form-group select');
    
    formElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add unit button hover effects
    const unitBtns = document.querySelectorAll('.unit-btn');
    unitBtns.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'scale(1.05)';
            }
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Add loading animation for calculate button
calorieForm.addEventListener('submit', function() {
    const calculateBtn = this.querySelector('.calculate-btn');
    const originalText = calculateBtn.innerHTML;
    
    calculateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Calculating...';
    calculateBtn.disabled = true;
    
    setTimeout(() => {
        calculateBtn.innerHTML = originalText;
        calculateBtn.disabled = false;
    }, 2000);
});

// Add confetti effect when results are displayed
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        
        document.body.appendChild(confetti);
        
        const animation = confetti.animate([
            { transform: 'translateY(0px) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        animation.onfinish = () => {
            confetti.remove();
        };
    }
}

// Trigger confetti when results are displayed
const originalDisplayResults = displayResults;
displayResults = function(results) {
    originalDisplayResults(results);
    setTimeout(createConfetti, 2500);
}; 