import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
function Home({ addToCart }) {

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

  return (
    <div>

      <section className="hero">
        <div className="hero-content">
          <h1>Bring Nature Into Your Home</h1>

          <p>
            Discover beautiful plants and transform
            your living space into a green paradise.
          </p>

          <Link to="/shop">
  <button>Shop Now</button>
</Link>
        </div>
      </section>

      <section className="featured">

        <h2>Our Featured Plants</h2>

        <p>Bring freshness and beauty to your home.</p>

        <div className="product-container">

          {plants.map((plant) => (
            <ProductCard
              key={plant.id}
              name={plant.name}
              price={plant.price}
              image={plant.image}
              onAddToCart={() => addToCart(plant)}
            />
          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;