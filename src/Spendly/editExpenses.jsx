
import { useState, useEffect } from "react";

export function EditExpenses({
    showEdit,
    setShowEdit,
    selectedExpense,
    handleUpdate
}) {

    const [formData, setFormData] = useState({
        title: "",
        amount: "",
        category: "",
        date: "",
        note: ""
    });

    useEffect(() => {
        if (selectedExpense) {
            setFormData({
                title: selectedExpense.title,
                amount: selectedExpense.amount,
                category: selectedExpense.category,
                date: selectedExpense.date,
                note: selectedExpense.note || ""
            });
        }
    }, [selectedExpense]);

    const handleInput = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleCancel = () => {
        setShowEdit(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.title || !formData.amount ||
            !formData.category || !formData.date) {
            alert("Please complete all required fields");
            return;
        }

        handleUpdate({
            ...formData,
            id: selectedExpense.id,
            amount: Number(formData.amount)
        });
    };

    return (
        <>
            {showEdit && selectedExpense && (
                <div className="addExpensesBody">
                    <form onSubmit={handleSubmit}>
                        <div className="addExpenses">

                            <h2 className="textBox">Edit expense</h2>

                            <div>
                                <h5 className="textBox">Title</h5>
                                <input
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInput}
                                    required
                                />
                            </div>

                            <div className="overView_expenses">
                                <div>
                                    <h5 className="textBox">Amount (₦)</h5>
                                    <input
                                        type="number"
                                        name="amount"
                                        value={formData.amount}
                                        onChange={handleInput}
                                        min="0.01"
                                        step="0.01"
                                        required
                                    />
                                </div>

                                <div>
                                    <h5 className="textBox">Category</h5>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInput}
                                        required
                                    >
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
                                    name="date"
                                    value={formData.date}
                                    onChange={handleInput}
                                    required
                                />
                            </div>

                            <div>
                                <h5 className="textBox">Note (optional)</h5>
                                <textarea
                                    name="note"
                                    value={formData.note}
                                    onChange={handleInput}
                                />
                            </div>

                            <div className="overView_expenses">
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </button>

                                <button type="submit">
                                    Save Changes
                                </button>
                            </div>

                        </div>
                    </form>
                </div>
            )}
        </>
    );
}
