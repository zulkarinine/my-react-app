
export function Category({ category, setCategory }) {
    console.log("Category received:", category);

    const categories = [
        "All", "Food", "Transport", "Bills",
        "Shopping", "Health", "Other"
    ];

    return (
        <div className="categoryContainer">
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    style={{
                        backgroundColor: cat === category ? "black" : "#FAF6F1",
                        color: cat === category ? "white" : "black"
                    }}
                    className="categoryBtn"
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}
