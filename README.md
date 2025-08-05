# CALCOUNTER

Here's a well-structured **README.md** content for your **Calorie & Nutrition Calculator** project based on all its features:

---

## 🧮 Calcount – Calorie & Nutrition Calculator

A modern, responsive web app to calculate your daily calorie needs and macronutrient breakdown based on personal inputs such as age, gender, height, weight, activity level, and goals. Whether you want to **maintain**, **lose**, or **gain** weight, **Calcount** provides accurate insights, health recommendations, and a dynamic weekly zigzag calorie schedule.

---

### 🔑 Features

* **Clean & Responsive UI** powered by HTML, CSS, and FontAwesome.
* **Dynamic Input System**:

  * Age, gender, height (cm/feet+inches), weight (kg/lbs), activity level, and goal selector.
  * Toggle between **metric** and **imperial** units.
* **Macronutrient Calculator**:

  * Protein, carbohydrates, fats, and fiber values in grams and percentages.
  * Animated visual bars for macro distribution.
* **Total Calorie Estimator**:

  * Calculates both **maintenance** and **goal-based** daily calories.
* **Weekly Zigzag Calorie Schedule**:

  * Alternates high/low/maintenance calorie days to optimize metabolism and prevent fat-loss plateaus.
* **Health Recommendations**:

  * Suggested **water intake**, **meal frequency**, and **exercise level**.
* **Reset Button** to start fresh with new inputs.
* **Smooth Animations** and **CSS transitions** for better UX.
* Fully **mobile-friendly** with media queries and layout adjustments.

---

### 🛠 Tech Stack

* **Frontend**: HTML5, CSS3, JavaScript
* **Icons**: Font Awesome
* **Fonts**: Google Fonts (Poppins)
* **Responsive Design**: CSS Grid & Flexbox

---

### 📂 Project Structure

```
/project-root
│
├── index.html        # Main HTML structure and input/output sections
├── styles.css        # Styling, layout, responsiveness, and animations
└── script.js         # Logic for calorie calculation, macros, and DOM manipulation
```

---

###  Calculation Logic (In JS)

* **TDEE (Total Daily Energy Expenditure)** based on Mifflin-St Jeor equation and activity multiplier.
* **Goal-based Calorie Adjustment** (e.g., -500 cal/day to lose 0.5 kg/week).
* **Macro Splits**:

  * Protein: 30%
  * Carbs: 40%
  * Fats: 25%
  * Fiber: 5%
* **Unit Conversion** handled dynamically (kg ↔ lbs, cm ↔ ft/inches).

---

###  Usage

1. Fill out the form with your personal details.
2. Select your goal (Maintain/Lose/Gain).
3. Click **Calculate**.
4. View the result section:

   * Daily calories
   * Macronutrient values
   * Weekly calorie plan
   * Health tips
5. Click **Reset** to start over.

---

###  Future Improvements (Optional Ideas)

* Integration with **real food database API** for food logging.
* Personalized meal suggestions based on results.
* User authentication for saving progress and tracking.

---

Let me know if you'd like this in a `.md` file format too.
