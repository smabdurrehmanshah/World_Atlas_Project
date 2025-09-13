export const SearchFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
  countries,
  setCountries,
}) => {
  const handleInputChange = (event) => {
    setSearch(event.target.value);
  };

  const handleSelectChange = (event) => {
    setFilter(event.target.value);
  };

  const sortCountries = (order) => {
    const sortedCountries = [...countries].sort((a, b) => {
      return order === "asc"
        ? a.name.common.toLowerCase().localeCompare(b.name.common)
        : b.name.common.toLowerCase().localeCompare(a.name.common);
    });

    setCountries(sortedCountries);
  };
  return (
    <section className="container searchFilter-section">
      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={handleInputChange}
      />
      <button onClick={() => sortCountries("asc")}>Asc</button>
      <button onClick={() => sortCountries("desc")}>Desc</button>
      <select name="filter" value={filter} onChange={handleSelectChange}>
        <option value="all">All</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
    </section>
  );
};
