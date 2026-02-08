// import ProductCard from "../components/ProductCard";

// function Home() {
//   const categories = [
//     {
//       title: "POWER BANKS",
//       products: [
//         { 
//           id: 1,
//           name: "Fast14max 10,000mAh",
//           price: 1800,
//           image: "/images/pb-10000.jpeg",
//           specs: ["10000mAh","3 USB ports","Fast Charge 22.5W",]
//         },
//         { 
//           id: 2,
//           name: "Fast209 20,000mAh",
//           price: 2400,
//           image: "/images/pb-20000.jpeg",
//           specs: ["20000mAh","4 USB ports","Fast Charge 22.5W",]  
//         },
//         { 
//           id: 3, 
//           name: "Fast309 30,000mAh", 
//           price: 3200,
//           image: "/images/pb-30000.jpeg",
//           specs: ["30000mAh","4 USB ports","Fast Charge 22.5W",]  
//         },
//         {   
//           id: 4, 
//           name: "FastH40 40,000mAh", 
//           price: 4100,
//           image: "/images/pb-40000.jpeg",
//           specs: ["40000mAh","4 USB ports","Fast Charge 22.5W",]  
//         },
//         {   
//           id: 5, 
//           name: "FastH50 50,000mAh", 
//           price: 5400,
//           image: "/images/pb-50000.jpeg",
//           specs: ["50000mAh","4 USB ports","Fast Charge 22.5W",]  
//         },
//       ],
//     },
//     {
//       title: "EARPHONES",
//       products: [
//         { 
//           id: 6, 
//           name: "X20 Pro",
//           price: 2300,
//           image: "/images/ep-X20.jpeg",
//           specs: ["300mAh","5h call time","4h music time",]  
//         },
//         { 
//           id: 7,
//           name: "Blue P12",
//           price: 2100,
//           image: "/images/ep-P12.jpeg",
//           specs: ["200mAh","3.2h talk time","4h music time",]   
//         }, 
//         { 
//           id: 8,
//           name: "Blue p13",
//           price: 2300,
//           image: "/images/ep-P13.jpeg",
//           specs: ["200mAh","4h talk time","4.2h music time",]   
//         }, 
//         { 
//           id: 9,
//           name: "Blue P15",
//           price: 2500,
//           image: "/images/ep-P15.jpeg",
//           specs: ["300mAh","4.5h talk time","5h music time",]   
//         }, 
//         { 
//           id: 10,
//           name: "Bottle 2",
//           price: 2500,
//           image: "/images/ep-B2.jpeg",
//           specs: ["300mAh","4h talk time","8h music time",]   
//         }, 
//       ],
//     },
//     {
//       title: "SMARTWATCHES",
//       products: [
//         { 
//           id: 11,
//           name: "SQ-18",
//           price: 5800, 
//           image: "/images/sm-18.jpeg",
//           specs: ["waterproof","10 days use","scratch resistance",]     
//         },
//         { 
//           id: 12,
//           name: "HainoTeko-20",
//           price: 5200,
//           image: "/images/sm-20.jpeg",
//           specs: ["waterproof","20 days use","built-in 1GB memory",]    
//         },
//       ],
//     },
//     {
//       title: "CAMERAS (Security)",
//       products: [
//         { 
//           id: 13,
//           name: "NVS8-8",
//           price: 4500,
//           image: "/images/cm-8.jpeg",
//           specs: ["2-way audio","500gb hard drive",]   
//         },
//         { 
//           id: 14,
//           name: "NVS11-4", 
//           price: 4000, 
//           image: "/images/cm-4.jpeg",
//           specs: ["4 channels","500gb hard drive",] 
//         },
//       ],
//     },
//     {
//       title: "SPEAKERS",
//       products: [
//         { 
//           id: 15,
//           name: "S128 Pro",
//           price: 5000,
//           image: "/images/sp-128.jpeg",
//           specs: ["built in lithium battery","use high fidelity speakers",] 
//         },
//         { 
//           id: 16,
//           name: "S128 MAX",
//           price: 12000,
//           image: "/images/sp-128m.jpeg",
//           specs: ["built in lithium","batteryuse high fidelity speakers","has two mics",] 
//         },
//       ],
//     },
//   ];

//   return (
//    <div style={{ padding: "20px" }}>
//   {categories.map((category) => (
//     <div
//     className="cards"
//       key={category.title}
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center", // centers children horizontally
//         marginBottom: "40px",
//       }}
//     >
//       <h1 style={{ textAlign: "center", margin: "20px 0" }}>
//         {category.title}
//       </h1>
//       <div className="product-grid">
//         {category.products.map((product) => (
//           <ProductCard
//             key={product.id}
//             name={product.name}
//             price={product.price}
//             image={product.image}
//             specs={product.specs}
//           />
//         ))}
//       </div>
//     </div>
//   ))}
// </div>
//   );
// }

// export default Home;


import { Link } from "react-router-dom";

function Home() {
  const featuredCategories = [
    {
      title: "Power Banks",
      image: "/images/pb-30000.jpeg",
      description: "High capacity power banks from 10,000mAh to 50,000mAh with fast charging",
      link: "/products#powerbanks"
    },
    {
      title: "Earphones",
      image: "/images/ep-X20.jpeg",
      description: "Premium wireless earphones with long battery life and crystal clear sound",
      link: "/products#earphones"
    },
    {
      title: "Smartwatches",
      image: "/images/sm-18.jpeg",
      description: "Feature-packed smartwatches with fitness tracking and waterproof design",
      link: "/products#smartwatches"
    },
    {
      title: "Security Cameras",
      image: "/images/cm-8.jpeg",
      description: "Advanced security systems with 2-way audio and high-quality recording",
      link: "/products#cameras"
    },
    {
      title: "Speakers",
      image: "/images/sp-128.jpeg",
      description: "High-fidelity speakers with powerful sound and long-lasting battery",
      link: "/products#speakers"
    },
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to WEYANTUS ELECTRONICS</h1>
          <p className="hero-subtitle">
            Your trusted source for premium electronics in Kenya
          </p>
          <p className="hero-description">
            Discover high-quality power banks, earphones, smartwatches, security cameras, and speakers at unbeatable prices
          </p>
          <Link to="/products" className="hero-cta">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="features-section">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✓</div>
            <h3>Quality Products</h3>
            <p>Only genuine, high-quality electronics from trusted brands</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast Delivery</h3>
            <p>Quick and reliable delivery across Kenya</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Best Prices</h3>
            <p>Competitive prices with great value for money</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Warranty</h3>
            <p>All products come with manufacturer warranty</p>
          </div>
        </div>
      </section>

      {/* Featured Categories Section */}
      <section className="categories-section">
        <h2 className="section-title">Browse Our Categories</h2>
        <div className="categories-grid">
          {featuredCategories.map((category, index) => (
            <Link to={category.link} key={index} className="category-card">
              <div className="category-image-wrapper">
                <img src={category.image} alt={category.title} />
              </div>
              <div className="category-info">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <span className="category-link-text">View Products →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>Ready to Shop?</h2>
        <p>Browse our full collection of premium electronics</p>
        <Link to="/products" className="cta-button">
          View All Products
        </Link>
      </section>
    </div>
  );
}

export default Home;