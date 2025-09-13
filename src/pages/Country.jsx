import { useEffect, useState, useTransition } from "react";
import { getAllCountries } from "../api/countriesApi";
import { CountryCard } from "../components/UI/CountryCard";
import { Loading } from "../components/UI/Loading";
import { SearchFilter } from "../components/UI/SearchFilter";
import { useQuery } from "@tanstack/react-query";

export const Country = () => {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const { data = [], isLoading } = useQuery({
    queryKey: ["countries"],
    queryFn: getAllCountries,
    staleTime: 5 * 60 * 1000,
    select: (res) => res.data
  });

  useEffect(() => {
    if (data.length) setCountries(data);
  }, [data]);

  const getFilteredCountry = (country) => {
    if (search)
      return country.name.common.toLowerCase().includes(search.toLowerCase());

    return true;
  };

  const getRegion = (country) => {
    if (filter === "all") return true;

    return country.region === filter;
  };

  const filteredCountries = countries.filter(
    (country) => getFilteredCountry(country) && getRegion(country)
  );

  if (isLoading) return <Loading />;

  return (
    <section className="container country-section">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        countries={countries}
        setCountries={setCountries}
      />

      <ul className="cards grid grid-four-cols">
        {filteredCountries.map((curCountry, index) => (
          <CountryCard key={index} country={curCountry} />
        ))}
      </ul>
    </section>
  );
};
