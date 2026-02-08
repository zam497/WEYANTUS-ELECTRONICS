


// function ProductCard({ name, price, image, specs = [] }) {
//   console.log("product image prop:", image);
//   return (
//     <div className="product-card">
      
//       <img  src={image}  alt={name} />
//       <h3>{name}</h3>
//       <p>KES {price}</p>
//       <ul>
//         {specs.map((spec, index) => (
//           <li key={index}>{spec}</li>
//         ))}
//       </ul>
//       <button>Buy Now</button>
//     </div>
    
//   );
// }

// export default ProductCard;

function ProductCard({ name, price, image, specs = [] }) {
  console.log("product image prop:", image);
  return (
    <div className="product-card">
      {/* Image container for consistent sizing */}
      <div className="product-card-image-container">
        <img src={image} alt={name} />
      </div>
      
      {/* Product info section */}
      <div className="product-card-info">
        <h3>{name}</h3>
        <p>KES {price.toLocaleString()}</p>
        <ul>
          {specs.map((spec, index) => (
            <li key={index}>{spec}</li>
          ))}
        </ul>
        <button>Buy Now</button>
      </div>
    </div>
  );
}

export default ProductCard;