import "./Countries.css";

import { useEffect, useState } from "react";

import Country from "../Country/Country";

const Countries = () => {
  const [countries, setCountries] = useState([]);
  const [visitedCountries, setVisitedCountries] = useState([]);
  const [visitedFlags, setVisitedFlags] = useState([]);
  const [visibleCount, setVisibleCount] = useState(20);

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population"
    )
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);

  // -----------------------------
  // 1. ADD COUNTRY (NO DUPLICATES)
  // -----------------------------
  const handleVisitedCountries = (country) => {
    const exists = visitedCountries.find(
      (item) => item.name.common === country.name.common
    );

    if (exists) {
      alert("This country has already been marked as visited!");
      return;
    }

    setVisitedCountries([...visitedCountries, country]);
  };

  // -----------------------------
  // 2. ADD FLAG (NO DUPLICATES)
  // -----------------------------
  const handleVisitedFlags = (flagUrl) => {
    const exists = visitedFlags.includes(flagUrl);

    if (exists) {
      alert("This flag has already been added!");
      return;
    }

    setVisitedFlags([...visitedFlags, flagUrl]);
  };

  // -----------------------------
  // 3. REMOVE COUNTRY
  // -----------------------------
  const removeVisitedCountry = (countryName) => {
    const filtered = visitedCountries.filter(
      (item) => item.name.common !== countryName
    );
    setVisitedCountries(filtered);
  };

  // -----------------------------
  // 4. REMOVE FLAG
  // -----------------------------
  const removeVisitedFlag = (flagUrl) => {
    const filtered = visitedFlags.filter((item) => item !== flagUrl);
    setVisitedFlags(filtered);
  };

  return (
    <div className="container">
      {/* VISITED COUNTRIES SECTION */}
      <div>
        <h3>Visited Countries: {visitedCountries.length}</h3>

        <div className="visited-container">
          {visitedCountries.map((visitedCountry, idx) => (
            <div key={idx} className="visited-item">
              <p>{visitedCountry.name.common}</p>

              {/* Remove Button */}
              <button
                onClick={() => removeVisitedCountry(visitedCountry.name.common)}
              >
                Remove Country
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* VISITED FLAGS SECTION */}
      <div className="flags-container">
        {visitedFlags.map((flag, idx) => (
          <div key={idx} className="visited-item">
            <img src={flag} alt="flag" />

            {/* Remove Button */}
            <button onClick={() => removeVisitedFlag(flag)}>Remove Flag</button>
          </div>
        ))}
      </div>

      {/* ALL COUNTRIES SECTION */}
      <div>
        <div className="countries-grid">
          {countries.slice(0, visibleCount).map((country) => (
            <Country
              key={country.cca3}
              country={country}
              handleVisitedCountries={handleVisitedCountries}
              handleVisitedFlags={handleVisitedFlags}
            />
          ))}
        </div>
        {/* load More Button */}
        <div>
          {visibleCount < countries.length && (
            <button
              className="load-more-btn"
              onClick={() => setVisibleCount(visibleCount + 20)}
            >
              Load More
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Countries;
