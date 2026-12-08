import { useEffect, useState } from 'react'
// import { CartHeader } from './Cart/header'
// import { CardContent } from './Cart/cardContent'
// import { Category } from './Cart/category'
// import { ProductCard } from './Cart/productCard'
// import { products } from './Cart/productList'
// import { MyForm } from './form/CreateForm'
// import { UncontrolledForm } from './form/UncontrolledForm'
import { DashBoard } from './Spendly/dashboard'
// import { SignUpForm } from './form/SignUpForm'
// import { UncontrolledSignUpForm } from './form/SignUpForm'

// import './App.css'

// export default function App() {

//   const [input, setInput] = useState("")
//   const [todo, setTodo] = useState([])
//   const [countTodo, setCountTodo] = useState(0)
//   const [editing, setEditing] = useState("")



//   const handleInput = (e) => {
//     setInput(e.target.value)
//   }

//   const handleEdit = (e) => {
//     setEditing(e.target.value)
//   }
//   console.log(input)
//   console.log(editing)
//   console.log(todo)

//   const API = "http://localhost:3001/todos"

//   const getTodo = () => {
//     fetch(API)
//     .then((response) => response.json())
//     .then((data) => {
//       setTodo(data);
//       console.log(data)
//     });
//   };

//   useEffect(() => {
//     getTodo();
//   },[])


//   const addtodo = () => {
//     const myTodo = {
//     id: Date.now(),
//     title: input,
//     status: false,
//     edit: false
//     };
//     fetch(API, {
//   method: 'POST',
//   body: JSON.stringify(myTodo),
//   headers: {
//     'Content-type': 'application/json; charset=UTF-8',
//   },
// })
//   .then(() => getTodo())
// };

//  const delTodo = (id) => {
//     fetch(`${API}/${id} `, {
//       method: "DELETE",
//       headers: {'Content-type': 'application/json; charset=UTF-8',
//   },
// })
//   .then(() => getTodo())
// };

// const checkTodo = (id, status) => {
//   fetch(`${API}/${id}`, {
//   method: 'PATCH',
//   body: JSON.stringify({status: !status}),
//   headers: {'Content-type': 'application/json; charset=UTF-8',
//   },
// })
// .then(() => getTodo())
// };

// const editTodo = (id, edit, title ) => {
//    setEditing(title);

//   fetch(`${API}/${id}`, {
//   method: 'PATCH',
//   body: JSON.stringify({edit: !edit}),
//   headers: {'Content-type': 'application/json; charset=UTF-8',
//   },
// })
// .then(() => getTodo())
// }

//  const saveEdit = (id) => {
//     const myEdit = {
//     title: editing,
//     edit: false
//     };
//     fetch(`${API}/${id}`, {
//   method: 'PATCH',
//   body: JSON.stringify(myEdit),
//   headers: {
//     'Content-type': 'application/json; charset=UTF-8',
//   },
// })
// .then(() => setEditing(""))
// .then(() => getTodo())
// };

//   return (
//     <>
//     <div className="container">
//       <form onSubmit={addtodo}>
//         <input type='text' value={input} onChange={handleInput} className="textInput" />
//         <button type='submit' className="addButton">Add</button>
//       </form>
//       <div>My Todo List : {countTodo + todo.length} </div>
//       <div className="list">
//         <ul>
//             {todo.map((todo)=> {
//               return <li key={todo.id}>
//                 <label>
//                   <input checked = {todo.status} onChange={() => checkTodo (todo.id, todo.status)} type='checkbox'></input>
//                   <span onClick={() => editTodo(todo.id)} className ={todo.status ? 'text' : " "} > {todo.edit ? (<input value={editing} onChange={handleEdit} ></input>) : todo.title } </span>
//                 </label>
//                 <button onClick={() => delTodo(todo.id)} >Delete</button>
//                 <button onClick={() => todo.edit ? saveEdit(todo.id) : editTodo(todo.id, todo.edit, todo.title)} > {todo.edit ? "Save" : "Edit"} </button>
//               </li>
//             })}
//         </ul>
//       </div>
//    </div>
//     </>
//   )
// }

// export default function Cart() {

//   const [input, setInput] = useState("")
//   const [category, setCategory] = useState("All")
//   const [sort, setSort] = useState("name")
//   const [cart, setCart] = useState([])


//   const handleCategory = (cat) => {
//     setCategory(cat)
//   }

//   const handleSearch = (e) => {
//     setInput(e.target.value)
//   }

//   const handleSort = (e) => {
//     setSort(e.target.value)
//   }

//   const addItem = (products) => {
//     setCart([...cart,{...products, quantity: 1}])
//   }

//   console.log("test")

//   const filterProduct = products.filter ((pro) => {
//     const getProductbySearch =  pro.name.toLowerCase().includes(input.toLowerCase())
//     const getProductbyFilter = category === "All" || pro.category === category

//     return getProductbyFilter && getProductbySearch
//   })
//   .sort((a,b) => {
//     if (sort === "name") return a.name - b.name
//     if (sort === "price") return a.price - b.price
//   })


//   return(

//     <>
//     <div className='cartContainer' >
//      <CartHeader />
//      <CardContent handleSearch={handleSearch} handleSort={handleSort}  sort={sort}  />
//      <Category handleCategory={handleCategory} category={category}  />
//      <ProductCard 
//      handleSearch={handleSearch} 
//      products={products} 
//      filterProduct={filterProduct} 
//      addItem={addItem} 
//      cart={cart}
//      setCart={setCart}
//       />
//     </div>
//     </>
//   )


// }

// export default function Cart() {



//   return(
//     <>
//     <div>
//       <SignUpForm /> <br />
//       <UncontrolledSignUpForm/>
//     </div>

//     </>

//   )
// }

// export default function Cart() {


//   return (

//     <MyForm />
//     <UncontrolledForm />
//   )
// }

export default function Cart() {




  return (

    <>
      <div>
        <DashBoard />
      </div>
    </>
  )
}




