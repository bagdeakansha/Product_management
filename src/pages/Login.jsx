
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from 'react-bootstrap/Card';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await fetch('https://reqres.in/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.token);
        navigate('/login');
      } else {
        alert('Incorrect!!');
      }
    } catch (error) {
      alert('Login failed!!');
    }
  };

  return (
    <div>
      
      
      <Card border="primary" style={{ width: '15rem', margin:'auto',marginTop:'50px' }}>
        <Card.Header>---Login Page---</Card.Header>
        <Card.Body>
        Enter your Mail: <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /> <br/> <br/>
        Enter your Password: <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} /> <br/> <br/>
        <button onClick={handleLogin}>Login</button>
          
          <Card.Text>
            
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Login;

