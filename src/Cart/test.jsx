
import { useEffect, useState } from 'react'
import { CartHeader } from './Cart/header'
import { CardContent } from './Cart/cardContent'
import { Category } from './Cart/category'
import { ProductCard } from './Cart/productCard'


export default function Cart() {
const [cart,setCart] = useState([])
const [count,setCount] = useState(1)

  console.log(cart)

  return(

    <>
    <div className='cartContainer' >
     <CartHeader />
     <CardContent />
     <Category />
     <ProductCard count={count} setCount={setCount} cart={cart} setCart={setCart} />
    </div>
    </>
  )

  
}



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





export function CardContent() {

    return (
        <>
        <div className="cartContent" >
            <input className="searchProduct" placeholder="Search Products..." />
            <select className="selectOption" >
                <option> Sort by name </option>
                <option> Sort by price </option>
            </select>
            <button className="favoriteBtn"> Favorite </button>
        </div>
        </>
    )
}




export function Category () {

     const categories = [
        "All","Fruits","Vegetables","Dairy","Meat","Seafood","Bakery","Grains","Beverages","Condiments"
    ]

    return (
        <div className="categoryConatiner">
            
            {categories.map((cat => (
                <button className="category"> {cat} </button>
            )))}

            {/* <button className="category"> All </button>
            <button className="category"> Fruits </button>
            <button className="category"> Vegetables </button>
            <button className="category"> Dairy </button>
            <button className="category"> Meat </button>
            <button className="category"> Seafood </button>
            <button className="category"> Bakery </button>
            <button className="category"> Grains </button>
            <button className="category"> Beverages </button>
            <button className="category"> Condiments </button> */}
        </div>
    )
}






export const products = [
  {
    id: 1,
    emoji: "🍎",
    name: "Apple",
    spanish: "Manzana",
    category: "Fruits",
    price: 0.89,
    favorite: false,
    count : 0
  },
  {
    id: 2,
    emoji: "🥑",
    name: "Avocado",
    spanish: "Aguacate",
    category: "Vegetables",
    price: 1.49,
    favorite: false,
    count : 0
  },
  {
    id: 3,
    emoji: "🥯",
    name: "Bagel",
    spanish: "Bagel",
    category: "Bakery",
    price: 1.29,
    favorite: false,
    count : 0
  },
  {
    id: 4,
    emoji: "🍌",
    name: "Banana",
    spanish: "Plátano",
    category: "Fruits",
    price: 0.59,
    favorite: false,
    count : 0
  },
  {
    id: 5,
    emoji: "🫘",
    name: "Beans",
    spanish: "Frijoles",
    category: "Grains",
    price: 1.49,
    favorite: false,
    count : 0,
  },
  {
    id: 6,
    emoji: "🥩",
    name: "Beef",
    spanish: "Carne de res",
    category: "Meat",
    price: 8.99,
    favorite: false,
    count : 0,
  },
  {
    id: 7,
    emoji: "🍞",
    name: "Bread",
    spanish: "Pan",
    category: "Bakery",
    price: 2.49,
    favorite: false,
    count : 0,
  },
  {
    id: 8,
    emoji: "🥦",
    name: "Broccoli",
    spanish: "Brócoli",
    category: "Vegetables",
    price: 1.99,
    favorite: false,
  },
  {
    id: 9,
    emoji: "🧈",
    name: "Butter",
    spanish: "Mantequilla",
    category: "Dairy",
    price: 2.79,
    favorite: false,
    count : 0,
  },
  {
    id: 10,
    emoji: "🥕",
    name: "Carrot",
    spanish: "Zanahoria",
    category: "Vegetables",
    price: 0.99,
    favorite: false,
    count : 0,
  },
  {
    id: 11,
    emoji: "🧀",
    name: "Cheese",
    spanish: "Queso",
    category: "Dairy",
    price: 3.49,
    favorite: false,
    count : 0
  },
  {
    id: 12,
    emoji: "🍗",
    name: "Chicken",
    spanish: "Pollo",
    category: "Meat",
    price: 5.99,
    favorite: false,
    count : 0
  },
  {
    id: 13,
    emoji: "☕",
    name: "Coffee",
    spanish: "Café",
    category: "Beverages",
    price: 4.99,
    favorite: false,
    count : 0
  },
  {
    id: 14,
    emoji: "🥐",
    name: "Croissant",
    spanish: "Croissant",
    category: "Bakery",
    price: 1.49,
    favorite: false,
    count : 0
  },
  {
    id: 15,
    emoji: "🥚",
    name: "Egg",
    spanish: "Huevo",
    category: "Dairy",
    price: 3.99,
    favorite: false,
    count : 0
  },
  {
    id: 16,
    emoji: "🐟",
    name: "Fish",
    spanish: "Pescado",
    category: "Seafood",
    price: 6.99,
    favorite: false,
    count : 0
  },
  {
    id: 17,
    emoji: "🍇",
    name: "Grape",
    spanish: "Uva",
    category: "Fruits",
    price: 1.99,
    favorite: false,
    count : 0
  },
  {
    id: 18,
    emoji: "🍖",
    name: "Ham",
    spanish: "Jamón",
    category: "Meat",
    price: 4.49,
    favorite: false,
    count : 0
  },
  {
    id: 19,
    emoji: "🥬",
    name: "Lettuce",
    spanish: "Lechuga",
    category: "Vegetables",
    price: 1.79,
    favorite: false,
    count : 0
  },
  {
    id: 20,
    emoji: "🥭",
    name: "Mango",
    spanish: "Mango",
    category: "Fruits",
    price: 1.49,
    favorite: false,
    count : 0
  },
  {
    id: 21,
    emoji: "🥛",
    name: "Milk",
    spanish: "Leche",
    category: "Dairy",
    price: 1.29,
    favorite: false,
    count : 0
  },
  {
    id: 22,
    emoji: "🌾",
    name: "Oats",
    spanish: "Avena",
    category: "Grains",
    price: 2.49,
    favorite: false,
    count : 0
  },
  {
    id: 23,
    emoji: "🫒",
    name: "Olive Oil",
    spanish: "Aceite de oliva",
    category: "Condiments",
    price: 5.99,
    favorite: false,
    count : 0
  },
  {
    id: 24,
    emoji: "🧅",
    name: "Onion",
    spanish: "Cebolla",
    category: "Vegetables",
    price: 0.79,
    favorite: false,
    count : 0
  },
  {
    id: 25,
    emoji: "🍊",
    name: "Orange",
    spanish: "Naranja",
    category: "Fruits",
    price: 0.99,
    favorite: false,
    count : 0
  },
  {
    id: 26,
    emoji: "🍹",
    name: "Orange Juice",
    spanish: "Jugo de naranja",
    category: "Beverages",
    price: 2.99,
    favorite: false,
    count : 0
  },
  {
    id: 27,
    emoji: "🍝",
    name: "Pasta",
    spanish: "Pasta",
    category: "Grains",
    price: 1.99,
    favorite: false,
    count : 0
  },
  {
    id: 28,
    emoji: "🍍",
    name: "Pineapple",
    spanish: "Piña",
    category: "Fruits",
    price: 2.99,
    favorite: false,
    count : 0
  },
  {
    id: 29,
    emoji: "🥔",
    name: "Potato",
    spanish: "Papa",
    category: "Vegetables",
    price: 1.29,
    favorite: false,
    count : 0
  },
  {
    id: 30,
    emoji: "🌾",
    name: "Rice",
    spanish: "Arroz",
    category: "Grains",
    price: 2.99,
    favorite: false,
    count : 0
  },
  {
    id: 31,
    emoji: "🐠",
    name: "Salmon",
    spanish: "Salmón",
    category: "Seafood",
    price: 11.99,
    favorite: false,
    count : 0
  },
  {
    id: 32,
    emoji: "🧂",
    name: "Salt",
    spanish: "Sal",
    category: "Condiments",
    price: 0.99,
    favorite: false,
    count : 0
  },
  {
    id: 33,
    emoji: "🦐",
    name: "Shrimp",
    spanish: "Camarón",
    category: "Seafood",
    price: 9.99,
    favorite: false,
    count : 0
    
  },
  {
    id: 34,
    emoji: "🌿",
    name: "Spinach",
    spanish: "Espinaca",
    category: "Vegetables",
    price: 2.29,
    favorite: false,
    count : 0
  },
  {
    id: 35,
    emoji: "🍓",
    name: "Strawberry",
    spanish: "Fresa",
    category: "Fruits",
    price: 2.49,
    favorite: false,
    count : 0
  },
  {
    id: 36,
    emoji: "🍬",
    name: "Sugar",
    spanish: "Azúcar",
    category: "Condiments",
    price: 1.49,
    favorite: false,
    count : 0
  },
  {
    id: 37,
    emoji: "🍵",
    name: "Tea",
    spanish: "Té",
    category: "Beverages",
    price: 3.49,
    favorite: false,
    count : 0
  },
  {
    id: 38,
    emoji: "🍅",
    name: "Tomato",
    spanish: "Tomate",
    category: "Vegetables",
    price: 1.49,
    favorite: false,
    count : 0
  },
  {
    id: 39,
    emoji: "💧",
    name: "Water",
    spanish: "Agua",
    category: "Beverages",
    price: 0.99,
    favorite: false,
    count : 0
  },
  {
    id: 40,
    emoji: "🫙",
    name: "Yogurt",
    spanish: "Yogur",
    category: "Dairy",
    price: 1.99,
    favorite: false,
    count : 0
  },
];


import { useState } from "react"
import { products } from "./productList"

export function ProductCard( {count, setCount, cart, setCart} ) {
    const [items, setItems] = useState(products)
    

    const increaseAdd = (id) => {
        setItems(
        items.map((item) =>
            item.id === id ? {...item, count: item.count + 1} : item
        ));
    }
    
    return (
        <>
        <div className="mainContent">
        <div className="productCardContianer">
            
                  {items.map((item) => (
                    <div key={item.id} className="productCard" >
                        <div>
                            <span> {item.emoji} </span>
                        </div>
                        <h3> {item.name} </h3>
                        <p> {item.spanish} </p>
                        <p> {item.category} </p>
                        <div>
                            <span> {item.price} </span>
                            <button onClick={() => 
                            {setCart([...cart, item]);
                            increaseAdd(item.id);}} > {item.count} +Add </button>
                        </div>                        
                    </div>
                  ))}
            </div>
            <div className="shoppingCategory" >
                <div className="shoppingList" >
                    <h2> Shopping List</h2>
                    <div> {cart.length} items </div>
                </div>
                <div className="shoppingItems" >
                    <ul >
                         {cart.map((cart, index) => (
                            <li key={cart.index} >
                                <div className="listCard" >
                                    <p> {cart.name} </p>
                                    <p> {cart.spanish} </p>
                                    <p> {cart.price} </p>
                                    
                                    
                                      
                                </div>
                        </li>
                         ))}
                        
                    </ul>
                </div>
            </div>
        </div>
        </>
    )
}



.cartContainer {
  border: 2px solid black;
  width: auto;
  height: auto;
  /* display: flex; */
  background-color: #FAF7F2;
}
.cartHeader {
  border: 1px solid black;
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: space-between;
}
.cartHeaderLeft {
  border: 1px solid black;
  width: auto;
  height: 50px; 
  display: flex;
  align-items: center;
}
.cartHeaderLeftText {
  font-size: 30px;
  color: black;
}
.cartHeaderLeftBtn {
  border: 1px solid black;
  width: 120px;
  height: 20px; 
  border-radius: 10px;
}
.cartHeaderRight {
  border: 1px solid black;
  width: auto;
  height: 50px; 
  display: flex;
  align-items: center;
}
.cartHeaderRightBtn {
  border: 1px solid black;
  width: 120px;
  height: 20px; 
  border-radius: 10px;
}
.cartHeaderRightBtn2 {
  border: 1px solid black;
  width: 120px;
  height: 20px; 
  border-radius: 10px;
}
.cartContent {
  border: 1px solid black;
  width: auto;
  height: auto; 
}
.searchProduct {
  border: 1px solid black;
  width: 1000px;
  height: 30px; 
  border-radius: 10px;
  margin: 5px;
}
.selectOption {
  border: 1px solid black;
  width: 200px;
  height: 30px; 
  border-radius: 10px;
  margin: 5px;
}
.favoriteBtn {
  border: 1px solid black;
  width: 200px;
  height: 30px; 
  border-radius: 10px;
  margin: 5px;
}
.categoryConatiner {
  border: 1px solid black;
  width: auto;
  height: 50px; 
  /* border-radius: 10px;
  margin: 5px; */
}
.category {
  border: 1px solid black;
  width: 90px;
  height: 20px; 
  border-radius: 10px;
  margin: 5px;
  text-align: center;
}
.productCard {
  border: 1px solid black;
  width: 250px;
  height: 200px; 
  border-radius: 10px;
  margin: 5px;
  /* text-align: center; */
}
.productCardContianer {
  border: 1px solid black;
  width: 1050px;
  height: auto; 
  display: flex;
  flex-wrap: wrap;
  /* border-radius: 10px;
  margin: 5px; */
  /* text-align: center; */
}
.shoppingCategory {
  border: 1px solid black;
  width: 500px;
  height: auto; 
  /* display: flex; */
  /* flex-wrap: wrap; */
  /* border-radius: 10px;
  margin: 5px; */
  /* text-align: center; */
}
.mainContent {
    display: flex;
    gap: 25px;
    align-items: flex-start;
    padding: 20px;
}
.shoppingList {
  border: 2px solid black;
  width: 500px;
  height: 100px; 
  /* border-bottom: #FAF7F2; */
  /* display: flex; */
  /* flex-wrap: wrap; */
  border-radius: 10px;
  /* margin: 5px; */
  /* text-align: center; */
}
.shoppingItems {
  border: 2px solid red;
  width: 500px;
  height: auto; 
  /* border-radius: 10px; */
}
.listCard {
  border: 2px solid black;
  width: 400px;
  height: auto; 
  border-radius: 10px;
}

