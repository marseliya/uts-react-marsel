import React, { useState } from 'react';
import './index.css';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';

const App = () => {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <div className="app">
      <Header cartCount={cartCount} />
      <MainContent addToCart={addToCart} />
      <Footer />
    </div>
  );
};

export default App;