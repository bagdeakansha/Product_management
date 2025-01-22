import React, { useState } from 'react';

const AddProduct = ({ products, setProducts }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  const handleAddProduct = () => {
    if (!name || !price) {
      alert('Please fill in all fields');
      return;
    }
    if (products.find((product) => product.name === name)) {
      alert('Product already exists');
      return;
    }
    setProducts([...products, { name, price }]);
    setName('');
    setPrice('');
  };

  return (
    <div>
      <h2>Add Product</h2>
      Product Name: <input type="text" placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} /> <br/> <br/>
      Product Price: <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} /> <br/> <br/>
      <button onClick={handleAddProduct}>Add</button> <br/> <br/>
    </div>
  );
};

export default AddProduct;
