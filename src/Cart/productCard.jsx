
import { useState } from "react"
import { products } from "./productList"


export function ProductCard({ handleSearch, filterProduct, cart, addItem, setCart }) {

    const totalItem = cart.reduce((acc,current) => acc + current.quantity, 0)
    const totalPrice = cart.reduce((acc,current) => acc + current.quantity * current.price, 0)
    
    const handleIncrease = (id) => {
        setCart(cart.map(item => item.id === id ? {...item, quantity: item.quantity + 1} : item ))
    }
    const handleDecrease = (id) => {
        setCart(cart.map(item => item.id ===id ? {...item, quantity: item.quantity - 1} : item).filter(item => item.quantity > 0))
    }
    const handleDel = (id) => {
        const delItem = cart.filter(item => item.id !== id)
        setCart(delItem)
    }
    const handleClear = (cart) => {
        setCart([])
    }

    return (
        <>
            <div className="mainContent">
                <div className="productCardContianer">
                    {filterProduct.map((pro) => {
                    const cartItem = cart.find(item => item.id === pro.id)
                     return (
                        <div key={pro.id} className="productCard" >
                            <div>
                                <span className="productEmoji"> {pro.emoji} </span>
                            </div>
                            <h4> {pro.name} </h4>
                            <p> {pro.spanish} </p>
                            <p> {pro.category} </p>
                            <span> ${pro.price} </span>
                            <div>
                                {cartItem ? (
                                    <div>
                                        <button onClick={() => handleDecrease(pro.id)} > - </button>
                                        <span> {cartItem.quantity} </span>
                                        <button onClick={() => handleIncrease(pro.id)}> + </button>
                                    </div>
                                ) : (<button onClick={() => addItem(pro)} > +Add </button>)}
                                
                            </div>
                        </div>
                    )})}
                </div>
                <div className="shoppingCategory" >
                    <div className="shoppingList" >
                        <h2> Shopping List</h2>
                        <div> {totalItem} items </div>
                    </div>
                    <div className="shoppingItems" >
                        <ul>
                            {cart.map(cart => (
                                <li className="cart_ul_li" >
                                    <div>
                                {cart ? (
                                    <div className="cartItemContent">
                                        <input type="checkbox" />
                                        <div> {cart.emoji} </div>
                                        <div className="cart_ul_li_detail">
                                        <span> {cart.name} </span>
                                        <p>{cart.spanish}</p>
                                        <p>{cart.price}</p>
                                        </div>
                                        <div className="cart_ul_li_incr_dec" >
                                            <button onClick={() => handleDecrease(cart.id)} > - </button>
                                        <span> {cart.quantity} </span>
                                        <button onClick={() => handleIncrease(cart.id)}> + </button>
                                        </div>
                                         <button onClick={() => handleDel(cart.id)} className="cart_ul_li_Del"> X </button>
                                    </div>
                                ) : null}
                                
                            </div>
                                </li>
                            ))}
                        </ul>
                        {cart.length > 0 ? (
                            <div className="cartSummaryDetails" >
                            {/* <div className="cartSummaryDetail" > 
                                <p> {TotalItem} item purchased </p>
                                <button > Remove </button>
                            </div> */}
                            <div className="cartSummaryDetail" > 
                                <h3> Total </h3>
                                <p> {totalPrice} </p>
                            </div>
                            <button onClick={()=> handleClear(cart)} className="clearCart" > Clear List </button>
                        </div>
                        ) : null}
                    </div>
                </div>
            </div>
        </>
    )
}