import { FaLongArrowAltRight } from "react-icons/fa";

export const Hero = () => {
  return (
    <main className="hero-section">
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1>
            Explore the World, One
            <br />
            Country at a Time.
          </h1>
          <p>
            Discover the history, culture, and beauty of every nation. Sort,
            search, and filter through countries to find the details you need.
          </p>
          <button>
            <span>Start Exploring</span> <FaLongArrowAltRight />
          </button>
        </div>

        <div className="hero-img">
          <img src="/images/world.png" alt="World Beauty Image" />
        </div>
      </div>
    </main>
  );
};
