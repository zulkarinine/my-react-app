import { useState } from "react"


export function CardContent( {handleSearch, handleSort, sort} ) {

    
    



    return (
        <>
        <div className="cartContent" >
            <input type="text" onChange={handleSearch} className="searchProduct" placeholder="Search Products..." />
            <select value={sort} onChange={handleSort} className="selectOption" >
                <option value="name" > Sort by name </option>
                <option value= "price" > Sort by price </option>
            </select>
            <button className="favoriteBtn"> Favorite </button>
        </div>
        </>
    )
}