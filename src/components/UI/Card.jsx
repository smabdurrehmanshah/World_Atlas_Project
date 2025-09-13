export const Card = ({curElem}) => {
  return <li className="card">
    <h2>{curElem.countryName}</h2>
    <p><span>Capital: </span> {curElem.capital}</p>
    <p><span>Population: </span> {curElem.population}</p>
    <p><span>Intersting Fact: </span> {curElem.interestingFact}</p>
  </li>
}