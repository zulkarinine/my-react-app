

import { CardContent } from "./cardContent"

export function CartHeader() {
    return (
        <>
         <div className='cartHeader' >
            <div className="cartHeaderLeft" >
                <span className="cartHeaderLeftText" > 🇪🇸 El Mercado </span>
                <button className="cartHeaderLeftBtn" > Spanish Practice </button>
            </div>
            <div className="cartHeaderRight" >
                <button className="cartHeaderRightBtn" >Practice</button>
                <button className="cartHeaderRightBtn2" >Shopping</button>
            </div>
         </div>       
        </>
    )
}