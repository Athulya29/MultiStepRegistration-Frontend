import { useEffect, useState } from "react";

export default function Step2({ formData, setFormData, next, back }) {
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);

  const [loadingCountries, setLoadingCountries] = useState(true);
  const [loadingCities, setLoadingCities] = useState(false);

  const [error, setError] = useState("");

  
  useEffect(() => {
    fetch("https://countriesnow.space/api/v0.1/countries/positions")
      .then(res => res.json())
      .then(data => {
        setCountries(data.data.map(c => c.name));
        setLoadingCountries(false);
      })
      .catch(() => {
        setError("Failed to load countries");
        setLoadingCountries(false);
      });
  }, []);

  
  useEffect(() => {
    if (!formData.country) return;

    setLoadingCities(true);
    setCities([]);
    setError("");

    fetch("https://countriesnow.space/api/v0.1/countries/cities", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ country: formData.country })
    })
      .then(res => res.json())
      .then(data => {
        setCities(data.data);
        setLoadingCities(false);
      })
      .catch(() => {
        setError("Failed to load cities");
        setLoadingCities(false);
      });
  }, [formData.country]);

  function handleSubmit(e) {
    e.preventDefault();
    if (formData.address1 && formData.country && formData.city) {
      next();
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset>
        <legend>Address Information</legend>

        <label>
          Address Line 1
          <input
            type="text"
            value={formData.address1}
            onChange={e =>
              setFormData({ ...formData, address1: e.target.value })
            }
          />
        </label>

        <label>
          Address Line 2
          <input
            type="text"
            value={formData.address2}
            onChange={e =>
              setFormData({ ...formData, address2: e.target.value })
            }
          />
        </label>

        <label>
          Country
          {loadingCountries ? (
            <p>Loading countries...</p>
          ) : (
            <select
              value={formData.country}
              onChange={e =>
                setFormData({
                  ...formData,
                  country: e.target.value,
                  city: "" // reset city when country changes
                })
              }
            >
              <option value="">Select country</option>
              {countries.map(country => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          )}
        </label>

        <label>
          City
          {loadingCities ? (
            <p>Loading cities...</p>
          ) : (
            <select
              value={formData.city}
              disabled={!formData.country}
              onChange={e =>
                setFormData({ ...formData, city: e.target.value })
              }
            >
              <option value="">Select city</option>
              {cities.map(city => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          )}
        </label>

        {error && <span>{error}</span>}

        <div className="buttons">
          <button type="button" onClick={back}>
            Back
          </button>
          <button type="submit">
            Next
          </button>
        </div>
      </fieldset>
    </form>
  );
}
