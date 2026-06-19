import React, { useEffect, useState } from 'react'
import "./Fake.css"
const App = () => {
const [product,setproduct] = useState([]);
const [category, setCategory] = useState("all");

useEffect(()=>{

fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => 
    setproduct(data)
  );
  
},[])
const filteredProducts =
  category === "all"
    ? product
    : product.filter(
        item => item.category.includes( category)
      );

  return (
   <>
<h1 style={{textAlign:"center"}} >FAKE STORE</h1>

<select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="all">All Products</option>
  <option value="electronics">Electronics</option>
  <option value="jewelery">Jewelery</option>
  <option value="men's clothing">Men's Clothing</option>
  <option value="women's clothing">Women's Clothing</option>
</select>
    <div className="products">
        
        

      {filteredProducts.map(product => (

        <div className="card" key={product.id}>

          <img src={product.image} alt={product.name} />

          <h3>{product.title}</h3>

          <p>{product.price}</p>
          <p>{product.description}</p>
          <p>{product.rating.rate}</p>

        </div>

      ))}

    </div>
    </>

  );
}

export default App
