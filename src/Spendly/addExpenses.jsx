
import { useState } from "react";

export function AddExpenses({ showInput, setShowInput, handleSave }) {

    const initialForm = {
        title: "",
        amount: "",
        category: "",
        date: "",
        note: ""
    };

    const [formData, setFormData] = useState(initialForm);

    const handleAddCancelBtn = () => {
        setShowInput(false);
        setFormData(initialForm);
    };

    const handleInput = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.title || !formData.amount ||
            !formData.category || !formData.date) {
            alert("Please fill in all required fields");
            return;
        }

        handleSave({
            ...formData,
            amount: Number(formData.amount)
        });

        setFormData(initialForm);
    };

    return (
        <>
            {showInput && (
                <form onSubmit={handleSubmit}>
                    <div className="addExpensesBody">
                        <div className="addExpenses">

                            <h2 className="textBox">Add expense</h2>

                            <div>
                                <h5 className="textBox">Title</h5>
                                <input
                                    value={formData.title}
                                    onChange={handleInput}
                                    name="title"
                                    required
                                />
                            </div>

                            <div className="overView_expenses">
                                <div>
                                    <h5 className="textBox">Amount (₦)</h5>
                                    <input
                                        type="number"
                                        value={formData.amount}
                                        onChange={handleInput}
                                        name="amount"
                                        min="0.01"
                                        step="0.01"
                                        required
                                    />
                                </div>

                                <div>
                                    <h5 className="textBox">Category</h5>
                                    <select
                                        value={formData.category}
                                        onChange={handleInput}
                                        name="category"
                                        required
                                    >
                                        <option value="">Select category</option>
                                        <option value="Food">Food</option>
                                        <option value="Transport">Transport</option>
                                        <option value="Bills">Bills</option>
                                        <option value="Shopping">Shopping</option>
                                        <option value="Health">Health</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <h5 className="textBox">Date</h5>
                                <input
                                    type="date"
                                    value={formData.date}
                                    onChange={handleInput}
                                    name="date"
                                    required
                                />
                            </div>

                            <div>
                                <h5 className="textBox">Note (optional)</h5>
                                <textarea
                                    value={formData.note}
                                    onChange={handleInput}
                                    name="note"
                                />
                            </div>

                            <div className="overView_expenses">
                                <button
                                    type="button"
                                    onClick={handleAddCancelBtn}
                                >
                                    Cancel
                                </button>

                                <button type="submit">
                                    Save Expense
                                </button>
                            </div>

                        </div>
                    </div>
                </form>
            )}
        </>
    );
}
