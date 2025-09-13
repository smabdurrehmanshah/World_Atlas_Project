import { NavLink, useLocation, useParams } from "react-router-dom";
import { Loading } from "../UI/Loading";
import { getCountryDetails } from "../../api/countriesApi";
import { useQuery } from "@tanstack/react-query";

export const CountryDetails = () => {
  const params = useParams();
  const location = useLocation();

  const passedCountry = location.state;
  
  const { data, isLoading } = useQuery({
    queryKey: ["country", params.id],
    queryFn: () => getCountryDetails(params.id),
    enabled: !passedCountry,
    select: (res) => res.data[0]
  });

  const country = passedCountry || data;

  if (isLoading) return <Loading />;
  
  return (
    <section className="country-details container">
      {country && (
        <div className="content grid grid-two-cols">
          <img src={country.flags.svg} alt={country.flags.alt} />

          <div className="content-details">
            <h2>{country.name.official}</h2>
            <p>
              <span>Native Names: </span>{" "}
              {Object.keys(country.name.nativeName)
                .map((key) => country.name.nativeName[key].common)
                .join(", ")}
            </p>
            <p>
              <span>Population: </span> {country.population}
            </p>
            <p>
              <span>Region: </span> {country.region}
            </p>
            <p>
              <span>Sub Region: </span> {country.subregion}
            </p>
            <p>
              <span>Capital: </span> {country.capital[0]}
            </p>
            <p>
              <span>Top Level Domain: </span> {country.tld[0]}
            </p>
            <p>
              <span>Currencies: </span>{" "}
              {Object.keys(country.currencies)
                .map((key) => country.currencies[key].name)
                .join(", ")}
            </p>
            <p>
              <span>Languages: </span>{" "}
              {Object.keys(country.languages)
                .map((key) => country.languages[key])
                .join(", ")}
            </p>

            <NavLink to="/country">
              <button>Go Back</button>
            </NavLink>
          </div>
        </div>
      )}
    </section>
  );
};
