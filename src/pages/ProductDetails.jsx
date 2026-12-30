
import { useParams } from 'react-router-dom';

function ProductDetails({ addToCart }) {
  const { id } = useParams();

  const plants = [
    {
      id: 1,
      name: "Monstera",
      price: 499,
      image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500",
      description: "A beautiful indoor plant with unique split leaves. Perfect for decorating your living space."
    },
    {
      id: 2,
      name: "Snake Plant",
      price: 299,
      image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=500",
      description: "A low-maintenance indoor plant that adds greenery to your home."
    },
    {
      id: 3,
      name: "Peace Lily",
      price: 399,
      image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
      description: "An elegant plant with beautiful green leaves and white flowers."
    },
    {
      id: 4,
      name: "Jade Plant",
      price: 199,
      image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
      description: "A compact succulent that is easy to maintain and ideal for desks and shelves."
    }
  ];

  const plant = plants.find(item => item.id === Number(id));

  if (!plant) {
    return <h2>Plant not found!</h2>;
  }

  return (
    <div className="product-details">
      <img src={plant.image} alt={plant.name} />

      <div>
        <h1>{plant.name}</h1>
        <h2>₹{plant.price}</h2>
        <p>{plant.description}</p>

        <button onClick={() => addToCart(plant)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
