import React, { useEffect, useState } from "react";
import Select from "react-select";
import countriesData from "./countriesData"; // Your data file

const CountryCitySelector = ({
  selectedCountry,
  selectedCity,
  selectedTimezone,
  onChange,
}) => {
  const [countryOptions, setCountryOptions] = useState([]);
  const [cityOptions, setCityOptions] = useState([]);
  const [timezone, setTimezone] = useState(selectedTimezone || "");

  useEffect(() => {
    // Load countries as options for react-select
    const countryList = countriesData.map((c) => ({
      label: c.country,
      value: c.country,
    }));
    setCountryOptions(countryList);
  }, []);

  useEffect(() => {
    // Update cities and timezone when selectedCountry changes externally
    const selectedCountryData = countriesData.find(
      (c) => c.country === selectedCountry
    );
    const cities = selectedCountryData?.cities || [];
    const tz = selectedCountryData?.timezone || "";
    setCityOptions(cities.map((city) => ({ label: city, value: city })));
    setTimezone(tz);
  }, [selectedCountry]);

  const handleCountryChange = (selectedOption) => {
    if (!selectedOption) {
      // Clear selection
      setCityOptions([]);
      setTimezone("");
      onChange({ country: "", city: "", timezone: "" });
      return;
    }
    const selectedCountry = selectedOption.value;
    const selectedCountryData = countriesData.find(
      (c) => c.country === selectedCountry
    );
    const cities = selectedCountryData?.cities || [];
    const tz = selectedCountryData?.timezone || "";

    setCityOptions(cities.map((city) => ({ label: city, value: city })));
    setTimezone(tz);

    onChange({
      country: selectedCountry,
      city: "",
      timezone: tz,
    });
  };

  const handleCityChange = (selectedOption) => {
    if (!selectedOption) {
      onChange({ city: "" });
      return;
    }
    onChange({
      city: selectedOption.value,
    });
  };

  return (
    <div>
      <label className="fw-semibold">Country</label>
      <Select
        options={countryOptions}
        value={countryOptions.find((opt) => opt.value === selectedCountry) || null}
        onChange={handleCountryChange}
        placeholder="Select Country"
        isClearable
      />

      <label className="fw-semibold mt-3">City</label>
      <Select
        options={cityOptions}
        value={cityOptions.find((opt) => opt.value === selectedCity) || null}
        onChange={handleCityChange}
        placeholder="Select City"
        isDisabled={!selectedCountry}
        isClearable
      />

      {timezone && (
        <div className="mt-3">
          <strong>Timezone:</strong>{" "}
          <span className="text-muted">{timezone}</span>
        </div>
      )}
    </div>
  );
};

export default CountryCitySelector;
