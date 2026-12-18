import { useContext, useState } from "react";
import Hero from "../components/Hero.jsx";
import Features from "../components/Features.jsx";
import LampList from "../components/LampList.jsx";
import { LampsContext } from "../context/LampsContext.jsx";

function HomePage() {
  const { lamps } = useContext(LampsContext); // бере лампи з контексту
  const [count, setCount] = useState(3);

  const shownLamps = lamps.slice(0, count);

  return (
    <>
      <Hero />
      <Features />
      <LampList
        title="Popular lamps"
        lamps={shownLamps}
        hasMore={count < lamps.length}
        onMore={() => setCount(count + 3)}
      />
    </>
  );
}

export default HomePage;


