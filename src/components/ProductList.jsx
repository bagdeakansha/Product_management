import React from 'react';

const ProductList = ({ products, searchQuery }) => {
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filteredProducts.length === 0) {
    return <p>No Product Found</p>;
  }

  return (
    <ul>
      {filteredProducts.map((product, index) => (
        <li key={index}>
          {product.name} - ${product.price}
        </li>
      ))}
    </ul>
  );
};

export default ProductList;
