import facts from "../api/facts.json";
import { Card } from "../components/UI/Card";

export const About = () => {
  return (
    <section className="container">
      <h1 className="about-h1">
        Here are the Interesting Facts <br /> we’re proud of
      </h1>

      <ul className="grid grid-three-cols cards">
        {facts.map((curElem) => (
          <Card key={curElem.id} curElem={curElem} />
        ))}
      </ul>
    </section>
  );
};
