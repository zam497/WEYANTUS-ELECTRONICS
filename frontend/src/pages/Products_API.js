// import ProductCard from "../components/ProductCard";

// function Products() {
//   const categories = [
//     {
//       id: "powerbanks",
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
//       id: "earphones",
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
//       id: "smartwatches",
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
//       id: "cameras",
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
//       id: "speakers",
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
//           specs: ["built in lithium battery","use high fidelity speakers","has two mics",] 
//         },
//       ],
//     },
//   ];

//   return (
//     <div className="products-page">
//       {/* Page Header */}
//       <div className="products-header">
//         <h1>Our Products</h1>
//         <p>Browse our complete collection of premium electronics</p>
//       </div>

//       {/* Products by Category */}
//       <div style={{ padding: "20px 0" }}>
//         {categories.map((category) => (
//           <div key={category.id} id={category.id} className="category-section">
//             <h1>{category.title}</h1>
//             <div className="product-grid">
//               {category.products.map((product) => (
//                 <ProductCard
//                   key={product.id}
//                   name={product.name}
//                   price={product.price}
//                   image={product.image}
//                   specs={product.specs}
//                 />
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Products;



import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

function Products() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch categories with products from Django API
    fetch('http://localhost:8000/api/categories/')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        return response.json();
      })
      .then(data => {
        setCategories(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="products-page">
        <div className="products-header">
          <h1>Our Products</h1>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="products-page">
        <div className="products-header">
          <h1>Our Products</h1>
          <p style={{ color: '#e74c3c' }}>Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      {/* Page Header */}
      <div className="products-header">
        <h1>Our Products</h1>
        <p>Browse our complete collection of premium electronics</p>
      </div>

      {/* Products by Category */}
      <div style={{ padding: "20px 0" }}>
        {categories.map((category) => (
          <div key={category.slug} id={category.slug} className="category-section">
            <h1>{category.name.toUpperCase()}</h1>
            <div className="product-grid">
              {category.products.map((product) => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  specs={product.specs}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;