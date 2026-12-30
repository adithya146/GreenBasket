import { Link } from 'react-router-dom';
function ProductCard(props) {
  return (
    <div className="product-card">

      <img
        src={props.image}
        alt={props.name}
      />

      <h3>
  <Link to={`/product/${props.id}`}>{props.name}</Link>
</h3>

      <p>₹{props.price}</p>

      <button onClick={props.onAddToCart}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;