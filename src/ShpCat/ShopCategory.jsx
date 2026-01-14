import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ShopCategory.css';

const petData = [
  { name: 'Dogs', image: '/dog-avatar.png', route: "/dogs" },
  { name: 'Cats', image: '/cat-avatar.png', route: "/cats" },
  { name: 'Birds', image: '/bird-avatar.png', route: "/" },
  { name: 'Fishes', image: '/fish-avatar.png', route: "/" }, 
];

function ShopCategory() {
  const navigate = useNavigate();

  const handleClick = (route) => {
    navigate(route);
  };

  return (
    <div className="shop-by-pet">
      <h2>LETS SHOP BY PET</h2>
      <p>Explore Our Specialized Range</p>
      <div className="pet-grid">
        {petData.map((pet, index) => (
          <div
            key={index}
            className="pet-link"
            style={{ cursor: pet.route === "/" ? 'default' : 'pointer' }}
            onClick={() => pet.route !== "/" && handleClick(pet.route)}
          >
            <div>
              <div className="pet-image">
                <img src={pet.image} alt={pet.name} />
              </div>
              <p className="pet-name">{pet.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShopCategory;
