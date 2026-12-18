import "../styles/features.css"; 

const features = [ 
  { id: 1, title: "Four lamp types", text: "Table, ceiling, wall and outdoor lamps in one place." }, 
  { id: 2, title: "Clear specs", text: "Power in watts and LED count shown on every card." }, 
  { id: 3, title: "Trusted brands", text: "Osram, Philips, IKEA, Xiaomi and more." }, 
]; 

function Features() { 
  return ( 
    <section className="features"> 
      <ul className="features__list"> 
        {features.map((f) => ( 
          <li className="features__item" key={f.id}> 
            <h3 className="features__title">{f.title}</h3> 
            <p className="features__text">{f.text}</p> 
          </li> 
        ))} 
      </ul> 
    </section> 
  ); 
} 

export default Features; 