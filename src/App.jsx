import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0a0a0a;
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    background: #0a0a0a;
    color: #f0ede6;
    position: relative;
    overflow: hidden;
  }

  .bg-orb {
    position: fixed;
    border-radius: 50%;
    filter: blur(120px);
    opacity: 0.12;
    pointer-events: none;
    z-index: 0;
  }
  .orb1 { width: 600px; height: 600px; background: #c8f557; top: -200px; right: -100px; }
  .orb2 { width: 400px; height: 400px; background: #f5a623; bottom: -100px; left: -100px; }
  .orb3 { width: 300px; height: 300px; background: #57c8f5; top: 50%; left: 30%; }

  .container {
    position: relative;
    z-index: 1;
    max-width: 780px;
    margin: 0 auto;
    padding: 48px 24px 80px;
  }

  .header {
    text-align: center;
    margin-bottom: 56px;
  }

  .header-tag {
    display: inline-block;
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #c8f557;
    border: 1px solid rgba(200,245,87,0.3);
    padding: 6px 16px;
    border-radius: 20px;
    margin-bottom: 20px;
  }

  .header h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2.4rem, 5vw, 3.8rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -1px;
    margin-bottom: 16px;
  }

  .header h1 span { color: #c8f557; }

  .header p {
    color: #888;
    font-size: 1rem;
    font-weight: 300;
    max-width: 400px;
    margin: 0 auto;
    line-height: 1.6;
  }

  /* FORM CARD */
  .card {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 24px;
    padding: 40px;
    backdrop-filter: blur(12px);
    margin-bottom: 24px;
  }

  .card-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.1rem;
    font-weight: 700;
    margin-bottom: 28px;
    color: #f0ede6;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .card-title .icon {
    width: 32px; height: 32px;
    background: rgba(200,245,87,0.15);
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
  }

  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .field.full { grid-column: 1 / -1; }

  label {
    font-size: 0.78rem;
    font-weight: 500;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #666;
  }

  .input-wrap {
    position: relative;
  }

  .input-wrap input,
  .input-wrap select {
    width: 100%;
    background: rgba(255,255,255,0.05);
    border: 1.5px solid rgba(255,255,255,0.1);
    border-radius: 12px;
    padding: 14px 52px 14px 18px;
    font-size: 1rem;
    font-family: 'DM Sans', sans-serif;
    color: #f0ede6;
    outline: none;
    transition: border-color 0.2s, background 0.2s;
    appearance: none;
  }

  .input-wrap input:focus,
  .input-wrap select:focus {
    border-color: #c8f557;
    background: rgba(200,245,87,0.05);
  }

  .input-wrap input::placeholder { color: #444; }

  .unit-label {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 0.78rem;
    color: #555;
    font-weight: 500;
    pointer-events: none;
  }

  .toggle-group {
    display: flex;
    gap: 8px;
  }

  .toggle-btn {
    flex: 1;
    padding: 12px;
    border-radius: 10px;
    border: 1.5px solid rgba(255,255,255,0.1);
    background: transparent;
    color: #666;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
  }

  .toggle-btn.active {
    border-color: #c8f557;
    background: rgba(200,245,87,0.12);
    color: #c8f557;
  }

  .toggle-btn:hover:not(.active) {
    border-color: rgba(255,255,255,0.2);
    color: #f0ede6;
  }

  .calc-btn {
    width: 100%;
    padding: 18px;
    margin-top: 8px;
    background: #c8f557;
    border: none;
    border-radius: 14px;
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    color: #0a0a0a;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
  }

  .calc-btn:hover {
    background: #d9ff66;
    transform: translateY(-1px);
    box-shadow: 0 12px 40px rgba(200,245,87,0.25);
  }

  .calc-btn:active { transform: translateY(0); }

  /* RESULTS */
  .results {
    animation: fadeUp 0.5s ease both;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .bmi-display {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 24px;
    padding: 40px;
    margin-bottom: 20px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .bmi-display::before {
    content: '';
    position: absolute;
    inset: 0;
    opacity: 0.04;
    background: radial-gradient(circle at 50% 0%, var(--bmi-color, #c8f557), transparent 70%);
  }

  .bmi-label {
    font-size: 0.78rem;
    font-weight: 500;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #666;
    margin-bottom: 12px;
  }

  .bmi-number {
    font-family: 'Syne', sans-serif;
    font-size: clamp(4rem, 12vw, 7rem);
    font-weight: 800;
    line-height: 1;
    color: var(--bmi-color, #c8f557);
    margin-bottom: 8px;
  }

  .bmi-category {
    font-family: 'Syne', sans-serif;
    font-size: 1.4rem;
    font-weight: 700;
    color: #f0ede6;
    margin-bottom: 6px;
  }

  .bmi-subtitle {
    font-size: 0.9rem;
    color: #666;
    font-weight: 300;
  }

  /* BMI scale bar */
  .bmi-bar-wrap {
    margin: 28px auto 0;
    max-width: 420px;
  }

  .bmi-bar {
    height: 8px;
    border-radius: 99px;
    background: linear-gradient(to right, #57c8f5 0%, #c8f557 30%, #f5a623 55%, #f55757 80%, #c00 100%);
    position: relative;
    margin-bottom: 8px;
  }

  .bmi-marker {
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 18px; height: 18px;
    background: #fff;
    border-radius: 50%;
    border: 3px solid #0a0a0a;
    box-shadow: 0 0 0 2px var(--bmi-color, #c8f557);
    transition: left 0.6s cubic-bezier(0.34,1.56,0.64,1);
  }

  .bmi-scale-labels {
    display: flex;
    justify-content: space-between;
    font-size: 0.68rem;
    color: #444;
    letter-spacing: 0.5px;
  }

  /* STATS ROW */
  .stats-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    margin-bottom: 20px;
  }

  .stat-box {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px;
    padding: 22px 18px;
    text-align: center;
  }

  .stat-value {
    font-family: 'Syne', sans-serif;
    font-size: 1.6rem;
    font-weight: 700;
    color: #f0ede6;
    margin-bottom: 4px;
  }

  .stat-label {
    font-size: 0.72rem;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #555;
  }

  /* MEAL PLAN */
  .meal-plan-card {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 24px;
    padding: 40px;
    margin-bottom: 20px;
  }

  .plan-header {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 28px;
  }

  .plan-icon {
    width: 52px; height: 52px;
    background: rgba(200,245,87,0.12);
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 26px;
    flex-shrink: 0;
  }

  .plan-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 6px;
  }

  .plan-desc {
    font-size: 0.88rem;
    color: #666;
    font-weight: 300;
    line-height: 1.6;
  }

  .macro-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 28px;
  }

  .macro-item {
    border-radius: 12px;
    padding: 16px;
    text-align: center;
  }

  .macro-item.protein { background: rgba(245,166,35,0.1); border: 1px solid rgba(245,166,35,0.2); }
  .macro-item.carbs   { background: rgba(87,200,245,0.1); border: 1px solid rgba(87,200,245,0.2); }
  .macro-item.fats    { background: rgba(200,245,87,0.1); border: 1px solid rgba(200,245,87,0.2); }

  .macro-g {
    font-family: 'Syne', sans-serif;
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 2px;
  }

  .macro-item.protein .macro-g { color: #f5a623; }
  .macro-item.carbs .macro-g   { color: #57c8f5; }
  .macro-item.fats .macro-g    { color: #c8f557; }

  .macro-name {
    font-size: 0.72rem;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #555;
  }

  .meals-title {
    font-family: 'Syne', sans-serif;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #555;
    margin-bottom: 16px;
  }

  .meal-item {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 16px 0;
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }

  .meal-item:last-child { border-bottom: none; }

  .meal-time {
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: #c8f557;
    min-width: 80px;
    padding-top: 2px;
  }

  .meal-content {}

  .meal-name {
    font-weight: 500;
    font-size: 0.95rem;
    margin-bottom: 3px;
    color: #f0ede6;
  }

  .meal-detail {
    font-size: 0.82rem;
    color: #555;
    font-weight: 300;
    line-height: 1.5;
  }

  .meal-kcal {
    margin-left: auto;
    font-family: 'Syne', sans-serif;
    font-size: 0.85rem;
    font-weight: 700;
    color: #444;
    flex-shrink: 0;
    padding-top: 2px;
  }

  /* TIPS */
  .tips-card {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 24px;
    padding: 32px 40px;
  }

  .tips-title {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    margin-bottom: 20px;
    color: #f0ede6;
  }

  .tip-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .tip-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    font-size: 0.9rem;
    color: #777;
    font-weight: 300;
    line-height: 1.5;
  }

  .tip-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #c8f557;
    flex-shrink: 0;
    margin-top: 8px;
  }

  .reset-btn {
    background: transparent;
    border: 1.5px solid rgba(255,255,255,0.12);
    border-radius: 12px;
    padding: 12px 24px;
    color: #555;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.88rem;
    cursor: pointer;
    transition: all 0.2s;
    display: block;
    margin: 24px auto 0;
  }

  .reset-btn:hover {
    color: #f0ede6;
    border-color: rgba(255,255,255,0.25);
  }

  @media (max-width: 540px) {
    .grid-2 { grid-template-columns: 1fr; }
    .stats-row { grid-template-columns: 1fr 1fr 1fr; }
    .macro-grid { grid-template-columns: 1fr 1fr 1fr; }
    .card, .bmi-display, .meal-plan-card, .tips-card { padding: 28px 22px; }
    .meal-kcal { display: none; }
  }
`;

const MEAL_PLANS = {
  bulk: {
    icon: "💪",
    title: "Muscle Gain Plan",
    desc: "High-calorie, protein-rich meals to support muscle growth and weight gain. Aim for a 300–500 kcal surplus daily.",
    meals: [
      { time: "7:00 AM", name: "Power Breakfast", detail: "3 eggs scrambled, oats with banana & peanut butter, full-fat milk", kcal: "650 kcal" },
      { time: "10:30 AM", name: "Mid-Morning Snack", detail: "Greek yogurt with granola, honey, mixed nuts", kcal: "380 kcal" },
      { time: "1:00 PM", name: "Protein Lunch", detail: "Grilled chicken breast, brown rice, avocado, roasted vegetables", kcal: "780 kcal" },
      { time: "4:00 PM", name: "Pre-Workout", detail: "Whole-wheat toast, peanut butter, banana, protein shake", kcal: "450 kcal" },
      { time: "7:30 PM", name: "Recovery Dinner", detail: "Salmon fillet, sweet potato mash, steamed broccoli, olive oil", kcal: "700 kcal" },
      { time: "10:00 PM", name: "Night Snack", detail: "Cottage cheese with almonds & casein protein (slow-digesting)", kcal: "300 kcal" },
    ],
    tips: [
      "Eat every 3–4 hours to keep muscles fueled consistently.",
      "Prioritize 1.6–2.2g of protein per kg of body weight daily.",
      "Compound lifts (squats, deadlifts, bench press) 3–4× per week.",
      "Track total daily calories using an app like MyFitnessPal.",
      "Sleep 7–9 hours — most muscle repair happens during deep sleep.",
    ],
    protein: "220g",
    carbs: "380g",
    fats: "90g",
  },
  cut: {
    icon: "🔥",
    title: "Fat Loss Plan",
    desc: "Lean, nutrient-dense meals to fuel your body while burning fat. Maintain a 300–500 kcal deficit without sacrificing muscle.",
    meals: [
      { time: "7:00 AM", name: "Light Breakfast", detail: "2 egg whites + 1 whole egg, spinach omelette, black coffee", kcal: "280 kcal" },
      { time: "10:00 AM", name: "Morning Snack", detail: "Apple, 10 almonds, low-fat string cheese", kcal: "200 kcal" },
      { time: "1:00 PM", name: "Lean Lunch", detail: "Grilled tilapia, quinoa (½ cup), large salad with lemon dressing", kcal: "480 kcal" },
      { time: "3:30 PM", name: "Afternoon Snack", detail: "Celery sticks with hummus, green tea", kcal: "150 kcal" },
      { time: "7:00 PM", name: "Protein Dinner", detail: "Grilled turkey breast, cauliflower rice, steamed asparagus", kcal: "420 kcal" },
      { time: "9:30 PM", name: "Optional Night", detail: "Casein shake or low-fat Greek yogurt if hungry", kcal: "180 kcal" },
    ],
    tips: [
      "Eat protein with every meal to preserve lean muscle during the cut.",
      "Fill half your plate with non-starchy vegetables at lunch and dinner.",
      "Aim for 2–3L of water per day — thirst is often mistaken for hunger.",
      "Incorporate 20–30 min of cardio 4× per week alongside weight training.",
      "Weigh yourself weekly (same time, same conditions) and track trends.",
    ],
    protein: "180g",
    carbs: "160g",
    fats: "60g",
  },
  maintain: {
    icon: "⚖️",
    title: "Maintenance Plan",
    desc: "Balanced meals to keep you at a healthy weight while feeling energized and nourished every day.",
    meals: [
      { time: "7:30 AM", name: "Balanced Breakfast", detail: "Overnight oats with berries, chia seeds, 2 boiled eggs", kcal: "480 kcal" },
      { time: "10:30 AM", name: "Morning Snack", detail: "Mixed nuts, seasonal fruit, green tea", kcal: "220 kcal" },
      { time: "1:00 PM", name: "Balanced Lunch", detail: "Grilled chicken, whole-grain pasta, tomato sauce, side salad", kcal: "620 kcal" },
      { time: "4:00 PM", name: "Afternoon Snack", detail: "Hummus with carrot & cucumber sticks, handful of seeds", kcal: "200 kcal" },
      { time: "7:30 PM", name: "Wholesome Dinner", detail: "Baked salmon or tofu, roasted sweet potato, green vegetables", kcal: "580 kcal" },
      { time: "9:00 PM", name: "Light Dessert", detail: "Small portion of dark chocolate or a piece of fruit", kcal: "100 kcal" },
    ],
    tips: [
      "Aim for a colorful plate — different colors = different micronutrients.",
      "Stick to a regular eating schedule to regulate hunger hormones.",
      "Stay active with 150 min of moderate exercise weekly (WHO guideline).",
      "Limit processed foods and added sugars to 10% of daily calories.",
      "Listen to hunger and fullness cues; eat mindfully without distractions.",
    ],
    protein: "150g",
    carbs: "260g",
    fats: "75g",
  },
};

function getBMIData(bmi) {
  if (bmi < 18.5) return { category: "Underweight", color: "#57c8f5", plan: "bulk", pct: Math.max(2, (bmi / 40) * 100) };
  if (bmi < 25)   return { category: "Normal Weight", color: "#c8f557", plan: "maintain", pct: (bmi / 40) * 100 };
  if (bmi < 30)   return { category: "Overweight", color: "#f5a623", plan: "cut", pct: (bmi / 40) * 100 };
  return             { category: "Obese", color: "#f55757", plan: "cut", pct: Math.min(98, (bmi / 40) * 100) };
}

export default function BMIApp() {
  const [form, setForm] = useState({ height: "", weight: "", age: "", gender: "male", activity: "moderate" });
  const [result, setResult] = useState(null);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const calculate = () => {
    const h = parseFloat(form.height);
    const w = parseFloat(form.weight);
    const age = parseInt(form.age);
    if (!h || !w || !age || h < 50 || h > 250 || w < 20 || w > 300) return;

    const hm = h / 100;
    const bmi = w / (hm * hm);
    const bmiData = getBMIData(bmi);

    // Harris-Benedict BMR
    let bmr = form.gender === "male"
      ? 88.362 + 13.397 * w + 4.799 * h - 5.677 * age
      : 447.593 + 9.247 * w + 3.098 * h - 4.330 * age;

    const actMult = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725 };
    const tdee = Math.round(bmr * (actMult[form.activity] || 1.55));

    const idealMin = Math.round(18.5 * hm * hm);
    const idealMax = Math.round(24.9 * hm * hm);

    setResult({ bmi: bmi.toFixed(1), tdee, idealMin, idealMax, weight: w, ...bmiData });
  };

  const plan = result ? MEAL_PLANS[result.plan] : null;

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="bg-orb orb1" />
        <div className="bg-orb orb2" />
        <div className="bg-orb orb3" />

        <div className="container">
          <div className="header">
            <div className="header-tag">Body Composition Tool</div>
            <h1>Know Your Body,<br /><span>Fuel It Right</span></h1>
            <p>Enter your stats and get a personalised BMI reading with a custom meal plan built for your goal.</p>
          </div>

          {!result && (
            <div className="card">
              <div className="card-title">
                <div className="icon">📋</div>
                Your Details
              </div>

              <div className="grid-2">
                <div className="field">
                  <label>Height</label>
                  <div className="input-wrap">
                    <input type="number" placeholder="175" value={form.height} onChange={e => set("height", e.target.value)} />
                    <span className="unit-label">cm</span>
                  </div>
                </div>

                <div className="field">
                  <label>Weight</label>
                  <div className="input-wrap">
                    <input type="number" placeholder="70" value={form.weight} onChange={e => set("weight", e.target.value)} />
                    <span className="unit-label">kg</span>
                  </div>
                </div>

                <div className="field">
                  <label>Age</label>
                  <div className="input-wrap">
                    <input type="number" placeholder="25" value={form.age} onChange={e => set("age", e.target.value)} />
                    <span className="unit-label">yrs</span>
                  </div>
                </div>

                <div className="field">
                  <label>Gender</label>
                  <div className="toggle-group">
                    <button className={`toggle-btn ${form.gender === "male" ? "active" : ""}`} onClick={() => set("gender", "male")}>Male</button>
                    <button className={`toggle-btn ${form.gender === "female" ? "active" : ""}`} onClick={() => set("gender", "female")}>Female</button>
                  </div>
                </div>

                <div className="field full">
                  <label>Activity Level</label>
                  <div className="toggle-group">
                    {[["sedentary","Sedentary"],["light","Light"],["moderate","Moderate"],["active","Active"]].map(([v,l]) => (
                      <button key={v} className={`toggle-btn ${form.activity === v ? "active" : ""}`} onClick={() => set("activity", v)}>{l}</button>
                    ))}
                  </div>
                </div>
              </div>

              <button className="calc-btn" style={{marginTop: "28px"}} onClick={calculate}>
                Calculate BMI & Get Meal Plan →
              </button>
            </div>
          )}

          {result && (
            <div className="results">
              {/* BMI DISPLAY */}
              <div className="bmi-display" style={{ "--bmi-color": result.color }}>
                <div className="bmi-label">Your BMI Score</div>
                <div className="bmi-number">{result.bmi}</div>
                <div className="bmi-category">{result.category}</div>
                <div className="bmi-subtitle">
                  {result.plan === "bulk" && "You're below the healthy range — let's build you up."}
                  {result.plan === "maintain" && "You're in the healthy range — let's keep it that way."}
                  {result.plan === "cut" && "You're above the healthy range — let's lean you down."}
                </div>

                <div className="bmi-bar-wrap">
                  <div className="bmi-bar">
                    <div className="bmi-marker" style={{ left: `${Math.min(98, Math.max(2, (result.bmi / 40) * 100))}%` }} />
                  </div>
                  <div className="bmi-scale-labels">
                    <span>Underweight<br />&lt;18.5</span>
                    <span>Normal<br />18.5–25</span>
                    <span>Overweight<br />25–30</span>
                    <span>Obese<br />&gt;30</span>
                  </div>
                </div>
              </div>

              {/* STATS */}
              <div className="stats-row">
                <div className="stat-box">
                  <div className="stat-value">{result.tdee.toLocaleString()}</div>
                  <div className="stat-label">Daily Calories</div>
                </div>
                <div className="stat-box">
                  <div className="stat-value">{result.idealMin}–{result.idealMax}</div>
                  <div className="stat-label">Ideal Weight (kg)</div>
                </div>
                <div className="stat-box">
                  <div className="stat-value">
                    {result.plan === "bulk" ? `+${result.idealMin - result.weight < 0 ? 0 : (result.idealMin - result.weight).toFixed(1)}kg` 
                     : result.plan === "cut" ? `-${(result.weight - result.idealMax < 0 ? 0 : result.weight - result.idealMax).toFixed(1)}kg`
                     : "On track"}
                  </div>
                  <div className="stat-label">Target Change</div>
                </div>
              </div>

              {/* MEAL PLAN */}
              {plan && (
                <div className="meal-plan-card">
                  <div className="plan-header">
                    <div className="plan-icon">{plan.icon}</div>
                    <div>
                      <div className="plan-title">{plan.title}</div>
                      <div className="plan-desc">{plan.desc}</div>
                    </div>
                  </div>

                  <div className="macro-grid">
                    <div className="macro-item protein">
                      <div className="macro-g">{plan.protein}</div>
                      <div className="macro-name">Protein</div>
                    </div>
                    <div className="macro-item carbs">
                      <div className="macro-g">{plan.carbs}</div>
                      <div className="macro-name">Carbs</div>
                    </div>
                    <div className="macro-item fats">
                      <div className="macro-g">{plan.fats}</div>
                      <div className="macro-name">Fats</div>
                    </div>
                  </div>

                  <div className="meals-title">Daily Meal Schedule</div>
                  {plan.meals.map((m, i) => (
                    <div className="meal-item" key={i}>
                      <div className="meal-time">{m.time}</div>
                      <div className="meal-content">
                        <div className="meal-name">{m.name}</div>
                        <div className="meal-detail">{m.detail}</div>
                      </div>
                      <div className="meal-kcal">{m.kcal}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* TIPS */}
              {plan && (
                <div className="tips-card">
                  <div className="tips-title">💡 Key Recommendations</div>
                  <div className="tip-list">
                    {plan.tips.map((t, i) => (
                      <div className="tip-item" key={i}>
                        <div className="tip-dot" />
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button className="reset-btn" onClick={() => { setResult(null); setForm({ height: "", weight: "", age: "", gender: "male", activity: "moderate" }); }}>
                ↩ Recalculate
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
