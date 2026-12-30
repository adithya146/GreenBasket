
import { useState } from 'react';
import ProductCard from '../components/ProductCard';

function Shop({ addToCart }) {
  const [search, setSearch] = useState('');

  const plants = [
    {
      id: 1,
      name: "Monstera",
      price: 499,
      image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500"
    },
    {
      id: 2,
      name: "Snake Plant",
      price: 299,
      image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=500"
    },
    {
      id: 3,
      name: "Peace Lily",
      price: 399,
      image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500"
    },
    {
      id: 4,
      name: "Jade Plant",
      price: 199,
      image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500"
    }
  ];

  const filteredPlants = plants.filter(plant =>
    plant.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="shop-page">

      <h1>Explore Our Plants 🌱</h1>

      {/* Search box */}
      <input
        type="text"
        className="search-box"
        placeholder="🔍 Search plants..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="product-container">
        {filteredPlants.length > 0 ? (
          filteredPlants.map(plant => (
            <ProductCard
              key={plant.id}
              id={plant.id}
              name={plant.name}
              price={plant.price}
              image={plant.image}
              onAddToCart={() => addToCart(plant)}
            />
          ))
        ) : (
          <h3>No plants found!</h3>
        )}
      </div>

    </div>
  );
}

export default Shop;
