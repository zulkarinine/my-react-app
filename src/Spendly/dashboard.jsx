import { useState } from "react";
import { OverViewTab } from "./overViewTab";

export function DashBoard() {

    const sideBarBtn = ["Overview", "Transaction", "Budgets", "Settings"]

    const [sidebtn, setSidebtn] = useState("Overview")

    const handleSideBarBtn = (btn) => {
        setSidebtn(btn)
    }

    return (
        <>
            <div className="spendlyBody" >
                <div className="spendly_View" >
                    <div className="spendly_Header" >
                        <div className="s_img" > S </div>
                        <h2 className="spendly_Text" > Spendly </h2>
                    </div>

                    <div className="spendly_List" >

                        {sideBarBtn.map((btn) => (
                            <button onClick={() => handleSideBarBtn(btn)} className="spendly_Btn" style={{ background: btn === sidebtn ? "#E8F5E9" : "transparent" }} > {btn} </button>
                        ))}
                        {/* <button className="spendly_Btn" >Overview</button>
                    <button className="spendly_Btn" >Transactions</button>
                    <button className="spendly_Btn" >Budgets</button>
                    <button className="spendly_Btn" >Settings</button> */}
                    </div>
                    <div className="user_Info" >
                        <div className="spendly_Header" >
                            <div className="AO_img" > AO </div>
                            <div className="user_Name" > Amaka Obi </div>
                        </div>
                        <div className="user_Role" > Personal </div>
                    </div>
                </div>

                <OverViewTab />
            </div>
        </>
    )
}