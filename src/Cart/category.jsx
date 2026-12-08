


export function Category ({ handleCategory, category}) {

     const categories = [
        "All","Fruits","Vegetables","Dairy","Meat","Seafood","Bakery","Grains","Beverages","Condiments"
    ]


    return (
        <div className="categoryConatiner">
            
            {categories.map((cat => (
                <button style={{backgroundColor: category === cat ? "brown" : "#FFDAB9"}} onClick={() => {handleCategory(cat)}} className="category"> {cat} </button>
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