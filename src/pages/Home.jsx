
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddProduct from '../components/AddProduct';
import SearchBar from '../components/SearchBar';
import ProductList from '../components/ProductList';
import Card from 'react-bootstrap/Card';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div>
      
      <Card border="primary" style={{ width: '25rem', margin:'auto',marginTop:'50px' }}>
        <Card.Header>---Home Page---  <button onClick={handleLogout}>Logout</button></Card.Header>
        <Card.Body>
        
      <AddProduct products={products} setProducts={setProducts} />
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <ProductList products={products} searchQuery={searchQuery} />
        
          
          <Card.Text>
            
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Home;
