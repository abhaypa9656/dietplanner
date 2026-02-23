import React, { useState } from 'react';

function DietPlan({ goal, calories, weight }) {

    // Water intake calculation (e.g., 35ml per kg of body weight, min 2L, max 4L)
    const calculateWaterIntake = () => {
        let liters = (weight * 35) / 1000;
        if (liters < 2.0) liters = 2.0;
        if (liters > 4.0) liters = 4.0;
        return liters.toFixed(1);
    };

    const waterIntake = calculateWaterIntake();

    // Kerala Diet Plan Generator
    const getWeeklyKeralaDiet = () => {
        const isVegetarian = false; // We can expand this later, hardcoding mixed for now

        let basePlan = [
            {
                day: 'Monday',
                breakfast: 'Puttu with Kadala Curry and a small banana.',
                lunch: 'Kerala Matta Rice, Sambar, Cabbage Thoran, and a small piece of fried Ayala (Mackerel).',
                dinner: 'Appam with Vegetable Stew.',
                snacks: 'Pazham Pori (Banana Fritters) - baked/air-fried, with Chukku Kaapi (Dry Ginger Coffee).'
            },
            {
                day: 'Tuesday',
                breakfast: 'Idiyappam with Egg Curry.',
                lunch: 'Matta Rice, Parippu (Dal) Curry, Beans Mezhukkupuratti, and Moru (Spiced Buttermilk).',
                dinner: 'Dosa with Coconut Chutney and Sambar.',
                snacks: 'Roasted Peanuts and Green Tea.'
            },
            {
                day: 'Wednesday',
                breakfast: 'Uppumavu (Upma) with a side of steamed Banana (Ethapazham).',
                lunch: 'Matta Rice, Kerala Fish Curry (Meen Mulakittathu), Avial, and Pappadam.',
                dinner: 'Kanji (Rice Gruel) with Cherupayar (Green Gram) and Chammanthi.',
                snacks: 'Ela Ada (Steamed rice parcel with coconut and jaggery) and Black Tea.'
            },
            {
                day: 'Thursday',
                breakfast: 'Dosa with Tomato Chutney.',
                lunch: 'Matta Rice, Pulissery, Vendakka (Okra) Pachadi, and Chicken Roast (dry/less oil).',
                dinner: 'Chapathi with Vegetable Kurma.',
                snacks: 'Sundal (Spiced Chickpeas) and Coffee.'
            },
            {
                day: 'Friday',
                breakfast: 'Vellayappam with Chicken Stew or Potato Mappas.',
                lunch: 'Matta Rice, Fish Moilee, Mathanga (Pumpkin) Erissery, and Pickle.',
                dinner: 'Wheat Dosa with Ulli (Onion) Chammanthi.',
                snacks: 'A handful of Cashews/Almonds and Lime Juice.'
            },
            {
                day: 'Saturday',
                breakfast: 'Idli with Sambar and Coconut Chutney.',
                lunch: 'Matta Rice, Beef Ularthiyathu (if preferred, else Mushroom Pepper Fry), Rasam, and Kovakka (Ivy Gourd) Fry.',
                dinner: 'Kerala Parotta (Limit to 2) with Paneer Butter Masala or Egg Roast.',
                snacks: 'Kozhukkatta (Sweet rice dumplings) and Tea.'
            },
            {
                day: 'Sunday',
                breakfast: 'Pathiri with Mutton Curry or Chicken Curry.',
                lunch: 'Kerala Chicken Biryani with Raita and Lemon Pickle. (Cheat Meal option)',
                dinner: 'Light Kanji or Oats with Milk to balance lunch.',
                snacks: 'Fresh Fruits (Papaya, Apple) or tender coconut water.'
            }
        ];

        // Adjust portions/items slightly based on goal
        if (goal === 'loss') {
            basePlan = basePlan.map(day => ({
                ...day,
                dinner: day.dinner.replace('Parotta', 'Chapathi').replace('Biryani', 'Half portions of Biryani'),
                snacks: day.snacks.includes('Pazham Pori') ? 'Fresh Fruit Bowl and Chukku Kaapi' : day.snacks
            }));
        } else if (goal === 'gain' || goal === 'muscle') {
            basePlan = basePlan.map(day => ({
                ...day,
                breakfast: day.breakfast + ' + 2 Boiled Eggs',
                snacks: day.snacks + ' + Protein Shake or Milk'
            }));
        }

        return basePlan;
    };

    const weeklyPlan = getWeeklyKeralaDiet();
    const [activeDay, setActiveDay] = useState(0);

    return (
        <div className="modern-card">
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                <div>
                    <h3 className="text-primary-dark mb-1">Your 7-Day Kerala Diet Plan</h3>
                    <p className="text-muted mb-0">Target: {calories} kcal/day | Goal: {goal.toUpperCase()}</p>
                </div>
                <div className="text-end bg-light p-3 rounded-3 border border-info">
                    <h6 className="text-info-dark mb-1"><i className="bi bi-droplet-fill text-primary"></i> Daily Water Intake</h6>
                    <h4 className="mb-0 text-primary fw-bold">{waterIntake} Litres</h4>
                </div>
            </div>

            {/* Day Selector Tabs */}
            <ul className="nav nav-pills mb-4 d-flex flex-nowrap overflow-auto" style={{ whiteSpace: 'nowrap' }}>
                {weeklyPlan.map((plan, index) => (
                    <li className="nav-item me-2" key={plan.day}>
                        <button
                            className={`nav-link ${activeDay === index ? 'active bg-primary' : 'bg-light text-dark'}`}
                            onClick={() => setActiveDay(index)}
                            style={{ borderRadius: '20px', padding: '0.5rem 1.5rem' }}
                        >
                            {plan.day.substring(0, 3)}
                        </button>
                    </li>
                ))}
            </ul>

            {/* Selected Day Content */}
            <div className="fade-in" key={activeDay}>
                <h5 className="mb-3 text-primary-dark"><span className="border-bottom border-primary border-3 pb-1">{weeklyPlan[activeDay].day}'s Plan</span></h5>
                <div className="row g-3">
                    <div className="col-md-6">
                        <div className="meal-card h-100 shadow-sm">
                            <h5 className="meal-title text-warning">☀️ Breakfast</h5>
                            <p className="mb-0 text-secondary">{weeklyPlan[activeDay].breakfast}</p>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="meal-card h-100 shadow-sm border-start border-5 border-success">
                            <h5 className="meal-title text-success">🍲 Lunch</h5>
                            <p className="mb-0 text-secondary">{weeklyPlan[activeDay].lunch}</p>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="meal-card h-100 shadow-sm border-start border-5 border-danger">
                            <h5 className="meal-title text-danger">🍽️ Dinner</h5>
                            <p className="mb-0 text-secondary">{weeklyPlan[activeDay].dinner}</p>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="meal-card h-100 shadow-sm border-start border-5 border-info">
                            <h5 className="meal-title text-info">🍎 Snacks</h5>
                            <p className="mb-0 text-secondary">{weeklyPlan[activeDay].snacks}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DietPlan;
