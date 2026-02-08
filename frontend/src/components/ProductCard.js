


function ProductCard({ name, price, image, specs = [] }) {
  console.log("product image prop:", image);
  return (
    <div className="product-card">
      
      <img  src={image}  alt={name} />
      <h3>{name}</h3>
      <p>KES {price}</p>
      <ul>
        {specs.map((spec, index) => (
          <li key={index}>{spec}</li>
        ))}
      </ul>
      <button>Buy Now</button>
    </div>
    
  );
}

export default ProductCard;