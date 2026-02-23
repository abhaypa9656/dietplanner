import React from 'react';

function GroceryList() {
    const categories = [
        {
            name: "🥬 Produce (Vegetables & Fruits)",
            items: [
                "Onions (Ulli) & Small Onions (Kunjulli)",
                "Tomatoes (Thakkali)",
                "Green Chilies, Ginger, Garlic",
                "Curry Leaves, Coriander Leaves",
                "Coconut (Grated/Whole)",
                "Carrots, Beans, Cabbage, Potatoes",
                "Drumsticks (Muringakka), Okra (Vendakka)",
                "Pumpkin (Mathanga), Ivy Gourd (Kovakka)",
                "Bananas (Nendran/Ethapazham, Cherupazham)",
                "Lemons, Papaya/Apples"
            ]
        },
        {
            name: "🍚 Pantry & Grains",
            items: [
                "Kerala Matta Rice",
                "Puttu Podi (Rice/Wheat/Ragi)",
                "Appam/Idiyappam Podi",
                "Dosa/Idli Batter (or Rice & Urad Dal to make it)",
                "Wheat Flour (Atta)",
                "Green Gram (Cherupayar), Toor Dal (Parippu), Kadala (Black Chickpeas)",
                "Coconut Oil (for authentic taste)",
                "Jaggery (Sarkara)",
                "Pappadam, Pickles"
            ]
        },
        {
            name: "🥩 Proteins & Dairy",
            items: [
                "Eggs",
                "Milk, Curd/Buttermilk (Moru)",
                "Chicken (Breast & Regular Cuts)",
                "Fish (Ayala, Mathi, Seer Fish, etc.)",
                "Beef/Mutton (Optional, for weekend)",
                "Paneer (Optional)"
            ]
        },
        {
            name: "🌶️ Spices & Condiments",
            items: [
                "Mustard Seeds, Cumin Seeds, Fenugreek",
                "Turmeric, Red Chili, Coriander powders",
                "Garam Masala / Meat Masala / Fish Masala",
                "Black Pepper (Whole & Powder)",
                "Dry Red Chilies, Tamarind (Valanpuli / Kudampuli)",
                "Salt, Tea Powder, Coffee/Dry Ginger (Chukku) Coffee Powder"
            ]
        }
    ];

    return (
        <div className="modern-card mt-4 bg-light">
            <h3 className="mb-3 text-primary-dark">🛒 Weekly Grocery List for Kerala Diet</h3>
            <p className="text-muted mb-4">Stock up on these essentials to prepare your 7-day meal plan.</p>

            <div className="row g-4">
                {categories.map((cat, index) => (
                    <div className="col-md-6" key={index}>
                        <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                            <div className="card-header bg-white border-bottom-0 pt-3 pb-0">
                                <h5 className="fw-bold mb-0">{cat.name}</h5>
                            </div>
                            <div className="card-body">
                                <ul className="list-group list-group-flush">
                                    {cat.items.map((item, i) => (
                                        <li className="list-group-item px-0 border-0 d-flex align-items-center gap-2" key={i}>
                                            <input className="form-check-input mt-0" type="checkbox" aria-label="Checkbox for following text input" />
                                            <span className="text-secondary">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default GroceryList;
