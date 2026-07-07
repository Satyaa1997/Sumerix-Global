import { FaBolt, FaMobile, FaRocket } from "react-icons/fa";

const Features = () => {
  const data = [
    {
      icon: <FaBolt />,
      title: "Fast",
      desc: "High performance and optimized solutions",
    },
    {
      icon: <FaMobile />,
      title: "Responsive",
      desc: "Works perfectly on all devices",
    },
    {
      icon: <FaRocket />,
      title: "Scalable",
      desc: "Grow your business easily",
    },
  ];
  return (
    <section className="features">
      <h2>Our Features</h2>
      <div className="cards">
        {data.map((item, index) => (
          <div className="card" key={index}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
