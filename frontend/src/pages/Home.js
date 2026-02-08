import ProductCard from "../components/ProductCard";

function Home() {
  const categories = [
    {
      title: "POWER BANKS",
      products: [
        { 
          id: 1,
          name: "Fast14max 10,000mAh",
          price: 1800,
          image: "/images/pb-10000.jpeg",
          specs: ["10000mAh","3 USB ports","Fast Charge 22.5W",]
        },
        { 
          id: 2,
          name: "Fast209 20,000mAh",
          price: 2400,
          image: "/images/pb-20000.jpeg",
          specs: ["20000mAh","4 USB ports","Fast Charge 22.5W",]  
        },
        { 
          id: 3, 
          name: "Fast309 30,000mAh", 
          price: 3200,
          image: "/images/pb-30000.jpeg",
          specs: ["30000mAh","4 USB ports","Fast Charge 22.5W",]  
        },
        {   
          id: 4, 
          name: "FastH40 40,000mAh", 
          price: 4100,
          image: "/images/pb-40000.jpeg",
          specs: ["40000mAh","4 USB ports","Fast Charge 22.5W",]  
        },
        {   
          id: 5, 
          name: "FastH50 50,000mAh", 
          price: 5400,
          image: "/images/pb-50000.jpeg",
          specs: ["50000mAh","4 USB ports","Fast Charge 22.5W",]  
        },
      ],
    },
    {
      title: "EARPHONES",
      products: [
        { 
          id: 6, 
          name: "X20 Pro",
          price: 2300,
          image: "/images/ep-X20.jpeg",
          specs: ["300mAh","5h call time","4h music time",]  
        },
        { 
          id: 7,
          name: "Blue P12",
          price: 2100,
          image: "/images/ep-P12.jpeg",
          specs: ["200mAh","3.2h talk time","4h music time",]   
        }, 
        { 
          id: 8,
          name: "Blue p13",
          price: 2300,
          image: "/images/ep-P13.jpeg",
          specs: ["200mAh","4h talk time","4.2h music time",]   
        }, 
        { 
          id: 9,
          name: "Blue P15",
          price: 2500,
          image: "/images/ep-P15.jpeg",
          specs: ["300mAh","4.5h talk time","5h music time",]   
        }, 
        { 
          id: 10,
          name: "Bottle 2",
          price: 2500,
          image: "/images/ep-B2.jpeg",
          specs: ["300mAh","4h talk time","8h music time",]   
        }, 
      ],
    },
    {
      title: "SMARTWATCHES",
      products: [
        { 
          id: 11,
          name: "SQ-18",
          price: 5800, 
          image: "/images/sm-18.jpeg",
          specs: ["waterproof","10 days use","scratch resistance",]     
        },
        { 
          id: 12,
          name: "HainoTeko-20",
          price: 5200,
          image: "/images/sm-20.jpeg",
          specs: ["waterproof","20 days use","built-in 1GB memory",]    
        },
      ],
    },
    {
      title: "CAMERAS (Security)",
      products: [
        { 
          id: 13,
          name: "NVS8-8",
          price: 4500,
          image: "/images/cm-8.jpeg",
          specs: ["2-way audio","500gb hard drive",]   
        },
        { 
          id: 14,
          name: "NVS11-4", 
          price: 4000, 
          image: "/images/cm-4.jpeg",
          specs: ["4 channels","500gb hard drive",] 
        },
      ],
    },
    {
      title: "SPEAKERS",
      products: [
        { 
          id: 15,
          name: "S128 Pro",
          price: 5000,
          image: "/images/sp-128.jpeg",
          specs: ["built in lithium battery","use high fidelity speakers",] 
        },
        { 
          id: 16,
          name: "S128 MAX",
          price: 12000,
          image: "/images/sp-128m.jpeg",
          specs: ["built in lithium","batteryuse high fidelity speakers","has two mics",] 
        },
      ],
    },
  ];

  return (
   <div style={{ padding: "20px" }}>
  {categories.map((category) => (
    <div
      key={category.title}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center", // centers children horizontally
        marginBottom: "40px",
      }}
    >
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>
        {category.title}
      </h1>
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
  );
}

export default Home;