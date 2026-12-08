



export function ExpensesCard({ expense }) {

    const totalExpense = expense.reduce((acc, curr) => {
        return acc + Number(curr.amount)
    }, 0)

    const Monthly = Number(250000)

    const totalRemaining = Monthly - totalExpense

    const percentageUsed = (totalExpense / Monthly) * 100;
    const progressPercentage = Math.min(percentageUsed, 100);

    return (
        <>

            <div className="overView_expenses">
                <div className="card" >
                    <div className="card_content" > Total spent </div>
                    <h2 className="card_content" style={{ fontSize: "30px", font: "bold", color: "black" }} > ₦ {totalExpense} </h2>
                    <div className="card_content" > {expense.length} expenses this month </div>
                </div>
                <div className="card" >
                    <div className="card_content" > Monthly budget </div>
                    <h2 className="card_content" style={{ fontSize: "30px", font: "bold", color: "black" }} > ₦ {Number(Monthly)} </h2>
                    <div className="card_content" > Resets on 1 October </div>
                </div>
                <div className="card" >
                    <div
                        className="card_content"
                        style={{
                            color: totalRemaining < 0 ? "red" : "green",
                            fontWeight: "bold"
                        }}
                    >
                        {percentageUsed.toFixed(1)}% used
                    </div>
                    <h2 className="card_content" style={{ fontSize: "30px", font: "bold", color: "black" }} > ₦ {totalRemaining} </h2>
                    <div className="progress-bar-fill">
                        <div
                            style={{
                                width: `${progressPercentage}%`,
                                height: "100%",
                                backgroundColor: "#6b3fa0",
                                borderRadius: "10px",
                                transition: "width 0.3s ease"
                            }}
                        ></div>
                    </div>
                </div>
            </div>

        </>
    )
}