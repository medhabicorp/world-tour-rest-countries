import "./Country.css";

import React, { useState } from "react";

const Country = ({ country, handleVisitedCountries, handleVisitedFlags }) => {
  const { name, flags, capital, population, region } = country;

  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    setVisited(!visited);
  };

  return (
    <div className={`country-card ${visited && "visited"}`}>
      <img className="country-flag" src={flags.png} alt={flags.alt} />

      <h2 className="country-name">{name.common}</h2>

      <p className="country-info">
        <strong>Capital:</strong> {capital?.[0]}
      </p>
      <p className="country-info">
        <strong>Region:</strong> {region}
      </p>
      <p className="country-info">
        <strong>Population:</strong> {population.toLocaleString()}
      </p>
      <button className="" onClick={handleVisited}>
        {visited ? "Visited" : "Want to Visit"}
      </button>
      {visited ? "Already visited" : "Not visited"}
      <br />
      <button onClick={() => handleVisitedCountries(country)}>
        Mark Visited
      </button>
      <button onClick={() => handleVisitedFlags(country.flags.png)}>
        Add Flag
      </button>
    </div>
  );
};

export default React.memo(Country);
