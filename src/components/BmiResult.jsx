import React from 'react';

function BmiResult({ bmi, category }) {
    const getProgressWidth = () => {
        if (bmi < 15) return '10%';
        if (bmi > 35) return '100%';
        return `${((bmi - 15) / 20) * 100}%`;
    };

    const getCategoryClass = () => {
        switch (category.toLowerCase()) {
            case 'underweight': return 'bg-underweight';
            case 'normal': return 'bg-normal';
            case 'overweight': return 'bg-overweight';
            case 'obese': return 'bg-obese';
            default: return 'bg-normal';
        }
    };

    return (
        <div className="modern-card mb-3">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="mb-0">Your BMI</h4>
                <span className={`badge ${getCategoryClass()} px-3 py-2 fs-6`}>{category}</span>
            </div>

            <div className="text-center mb-4">
                <h1 className="display-4 fw-bold">{bmi}</h1>
            </div>

            <div className="custom-progress">
                <div
                    className={`progress-bar ${getCategoryClass()}`}
                    style={{ width: getProgressWidth() }}
                ></div>
            </div>

            <div className="d-flex justify-content-between mt-2 text-muted small">
                <span>Underweight</span>
                <span>Normal</span>
                <span>Overweight</span>
                <span>Obese</span>
            </div>
        </div>
    );
}

export default BmiResult;
