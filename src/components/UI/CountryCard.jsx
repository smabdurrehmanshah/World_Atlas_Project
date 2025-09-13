import { NavLink } from "react-router-dom";

export const CountryCard = ({ country }) => {
  return (
    <li className="country-card card">
      <img src={country.flags.svg} alt={country.flags.alt} />

      <div className="country-info">
        <h2>
          {country.name.common.length > 10
            ? country.name.common.slice(0, 11) + "..."
            : country.name.common}
        </h2>
        <p>
          <span>Population: </span> {country.population}
        </p>
        <p>
          <span>Region: </span> {country.region}
        </p>
        <p>
          <span>Capital: </span> {country.capital[0]}
        </p>

        <NavLink to={`/country/${country.name.common}`} state={country}>
          <button>Read More</button>
        </NavLink>
      </div>
    </li>
  );
};
