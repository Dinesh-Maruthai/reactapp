import React,{useState} from 'react'

export default function Cart() {
  
  let cart = [
    {
      productName : "Samsung S22 FE ",
      ram : "8GB ",
      rom : "128GB ",
      color : "purple ",
      price : 30000
    },
    {
      productName : "Samsung S24 ",
      ram : "8GB ",
      rom : "128GB ",
      color : "purple ",
      price : 39000
    },
    {
      productName : "Samsung S24 Ultra ",
      ram : "12GB ",
      rom : "256GB ",
      color : "white ",
      price : 76000
    },
    {
      productName : "Samsung S24 Ultra ",
      ram : "12GB ",
      rom : "256GB ",
      color : "purple ",
      price : 79000
    },
    {
      productName : "Vivo Y33 ",
      ram : "8GB ",
      rom : "128GB ",
      color : "purple ",
      price : 19000
    },
    {
      productName : "Pixel 8a",
      ram : "8GB ",
      rom : "128GB ",
      color : "white ",
      price : 36000
    },
    {
      productName : "Iphone 17",
      ram : "8GB ",
      rom : "128GB ",
      color : "white ",
      price : 79990
    },
    {
      productName : "Pixel 9",
      ram : "8GB ",
      rom : "128GB ",
      color : "white ",
      price : 60000
    },
    {
      productName : "Mouse ",
      color : "blue ",
      type : "wierd ",
      price : 420,
    }
  ]

  // let objects = cart.map( (item,index) => ( <div className='card'> <li>Name : {item.productName} <br />Price : {item.price} <br />Ram : {item.ram} <br />Rom : {item.rom} <br />Color : {item.color} <br />Type : {item.type="NA"} </li> </div> ) )

  let [cartItem,setCartItem] = useState(cart)

  function addItem(cart) {
    
    let name = window.prompt("Enter Name :")
    let price = window.prompt("price :")
    let ram = window.prompt("Ram :")
    let rom = window.prompt("Rom :")
    let color = window.prompt("color :")
    let obj = {
      productName : name,
      price : price,
      ram : ram,
      rom : rom,
      color : color

    }
    setCartItem([...cartItem ,obj])
   

  }

  function RemoveItem(){

    setCartItem(cartItem.slice(0,-1))

  }
  return (
    <div className="cart">
      <h1>Cart Items</h1>
      <ul>
      {cartItem.map( (item,index) => ( <div className='card'>
        <b> {item.productName} </b> <br />
        <b> {item.price} </b> <br />
        {item.ram || 'NA'} <br />
        {item.rom || 'NA'} <br />
        {item.color} <br />
        {item.type || 'NA' }        
         </div>) )}
      </ul>
 
      <button className='btn' onClick={addItem}>Add</button>
      <button className='btn' onClick={RemoveItem} >Remove</button>
    </div>
  )
}
