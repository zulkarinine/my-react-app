import { Category } from "./category";
import { useState } from "react";

export function ExpensesTab({ expense, setExpenses, handleEdit }) {

    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("newest");
    const [category, setCategory] = useState("All");


    const handleDelete = (id) => {
        setExpenses((prev) => {
            return prev.filter((exp) => exp.id !== id);
        });
    };
    console.log("Selected category:", category);
    console.log("Saved expenses:", expense);

    const filteredExpenses = expense.filter((exp) => {

        const matchesSearch = exp.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesCategory =
            category === "All" || exp.category === category;

        return matchesSearch && matchesCategory;
    });

    console.log("Filtered expenses:", filteredExpenses);
    const sortedExpenses = [...filteredExpenses].sort((a, b) => {
        if (sortBy === "newest") {
            return new Date(b.date) - new Date(a.date);
        }

        if (sortBy === "oldest") {
            return new Date(a.date) - new Date(b.date);
        }

        if (sortBy === "highest") {
            return Number(b.amount) - Number(a.amount);
        }

        return 0;
    });
    const categoryTotals = expense.reduce((totals, exp) => {

        const category = exp.category;
        const amount = Number(exp.amount);

        totals[category] = (totals[category] || 0) + amount;

        return totals;

    }, {});

    const totalSpending = Object.values(categoryTotals).reduce(
        (total, amount) => total + amount,
        0
    );

    return (
        <>
            <div className="overView_expenses">
                <div className="expenses_card">
                    <div className="overView_expenses">
                        <h2 className="overView" > Expenses </h2>
                        <div className="overView_expenses">
                            <div className="overView" style={{ fontSize: "18px", fontWeight: "bold", color: "gray", textAlign: "left", width: "auto", display: "flex", justifyContent: "centre", alignItems: "center" }} > Sort </div>
                            <select className="overView" value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ fontSize: "18px", color: "black", borderRadius: "10px" }}>
                                <option value="newest">Newest first</option>
                                <option value="oldest">Oldest first</option>
                                <option value="highest">Highest amount</option>
                            </select>
                        </div>
                    </div>
                    <input className="search_input" placeholder="Search by title" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

                    <Category category={category} setCategory={setCategory}
                    />

                    {sortedExpenses.map((exp) => (

                        <div className="overView_expenses" key={exp.id} >
                            <div className="exp_ItemDetail" >
                                <div className="overView_expenses">
                                    <div className="s_img" style={{ height: "50px" }}>F</div>
                                    <div className="overView_expenses" style={{ flexDirection: "column" }}>
                                        <div className="exp_ItemProfile"> {exp.title} </div>
                                        <div className="exp_ItemProfile">
                                            <div className="overView_expenses">
                                                <div className="exp_ItemProfile"> {exp.category} </div>
                                                <div className="exp_ItemProfile"> {exp.date} </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="overView_expenses" style={{ height: "20px", margin: "5px", gap: "5px" }}>
                                <div className="exp_ItemProfile"  > ₦{Number(exp.amount)} </div>
                                <button onClick={() => handleEdit(exp)} className="exp_ItemProfile"> Edit </button>
                                <button onClick={() => handleDelete(exp.id)} className="exp_ItemProfile"> Delete </button>
                            </div>
                        </div>

                    ))}

                </div>
                <div className="category_card">
                    <h2 className="header">By Category</h2>

                    {Object.entries(categoryTotals).map(([category, total]) => {

                        const percentage = totalSpending > 0
                            ? (total / totalSpending) * 100
                            : 0;

                        return (
                            <div key={category} className="overView_expenses">

                                <p>{category}</p>

                                <p>₦{total.toLocaleString()}</p>

                                <div className="categoryProgress">
                                    <div
                                        className="categoryProgressFill"
                                        style={{ width: `${percentage}%` }}
                                    ></div>
                                </div>

                                <p>{percentage.toFixed(1)}%</p>

                            </div>
                        );

                    })}
                </div>
            </div>
        </>

    )
}