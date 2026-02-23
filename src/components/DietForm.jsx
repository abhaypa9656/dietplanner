import React, { useState } from 'react';

function DietForm({ onSubmit, onReset }) {
    const [formData, setFormData] = useState({
        age: '',
        gender: 'male',
        height: '',
        weight: '',
        activity: 'moderate',
        goal: 'maintenance'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            ...formData,
            age: parseInt(formData.age),
            height: parseFloat(formData.height),
            weight: parseFloat(formData.weight)
        });
    };

    const handleReset = () => {
        setFormData({
            age: '', gender: 'male', height: '', weight: '', activity: 'moderate', goal: 'maintenance'
        });
        onReset();
    };

    return (
        <div className="modern-card">
            <h3 className="mb-4">Personal Details</h3>
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Age</label>
                        <input type="number" name="age" className="form-control" placeholder="Years" min="15" max="100" required value={formData.age} onChange={handleChange} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Gender</label>
                        <select name="gender" className="form-select" value={formData.gender} onChange={handleChange}>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Height (cm)</label>
                        <input type="number" name="height" className="form-control" placeholder="e.g. 175" min="100" max="250" required value={formData.height} onChange={handleChange} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Weight (kg)</label>
                        <input type="number" name="weight" className="form-control" placeholder="e.g. 70" min="30" max="200" required value={formData.weight} onChange={handleChange} />
                    </div>
                </div>

                <div className="mb-3">
                    <label className="form-label">Activity Level</label>
                    <select name="activity" className="form-select" value={formData.activity} onChange={handleChange}>
                        <option value="low">Low (Light exercise)</option>
                        <option value="moderate">Moderate (Active 3-5 days)</option>
                        <option value="high">High (Very Active)</option>
                    </select>
                </div>

                <div className="mb-4">
                    <label className="form-label">Your Goal</label>
                    <select name="goal" className="form-select" value={formData.goal} onChange={handleChange}>
                        <option value="loss">Weight Loss</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="gain">Weight Gain</option>
                        <option value="muscle">Muscle Gain</option>
                    </select>
                </div>

                <div className="d-grid gap-2">
                    <button type="submit" className="btn btn-primary d-flex justify-content-center align-items-center gap-2">
                        Calculate Plan
                    </button>
                    <button type="button" className="btn btn-outline-secondary" onClick={handleReset}>
                        Reset Form
                    </button>
                </div>
            </form>
        </div>
    );
}

export default DietForm;
