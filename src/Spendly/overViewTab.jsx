
import { useState } from "react";
import { ExpensesCard } from "./expensesCard";
import { ExpensesTab } from "./expensesTab";
import { AddExpenses } from "./addExpenses";
import { EditExpenses } from "./editExpenses";

export function OverViewTab() {

    const [showInput, setShowInput] = useState(false);
    const [showEdit, setShowEdit] = useState(false);
    const [expense, setExpenses] = useState([]);
    const [selectedExpense, setSelectedExpense] = useState(null);

    const handleSave = (newExpenses) => {
        setExpenses((prev) => [
            ...prev,
            {
                ...newExpenses,
                id: Date.now()
            }
        ]);

        setShowInput(false);
    };

    const handleEdit = (exp) => {
        setSelectedExpense(exp);
        setShowEdit(true);
    };

    const handleUpdate = (updatedExpense) => {
        setExpenses((prev) =>
            prev.map((exp) =>
                exp.id === updatedExpense.id
                    ? updatedExpense
                    : exp
            )
        );

        setShowEdit(false);
        setSelectedExpense(null);
    };

    return (
        <>
            <div className="overView_Body">

                <div className="date">September 2026</div>

                <div className="overView_expenses">
                    <h2 className="overView">Overview</h2>

                    <button
                        className="addExpsBtn"
                        onClick={() => setShowInput(true)}
                    >
                        + Add expenses
                    </button>
                </div>

                <ExpensesCard expense={expense} />

                <ExpensesTab
                    expense={expense}
                    setExpenses={setExpenses}
                    handleEdit={handleEdit}
                />

            </div>

            <AddExpenses
                showInput={showInput}
                setShowInput={setShowInput}
                handleSave={handleSave}
            />

            <EditExpenses
                showEdit={showEdit}
                setShowEdit={setShowEdit}
                selectedExpense={selectedExpense}
                handleUpdate={handleUpdate}
            />
        </>
    );
}
