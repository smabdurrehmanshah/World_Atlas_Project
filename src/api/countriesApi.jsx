import axios from "axios";

const api = axios.create({
  baseURL: "https://restcountries.com/v3.1",
});

// Get All Countries
export const getAllCountries = () => {
  return api.get("/all?fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags");
};

// Get Single Country Details
export const getCountryDetails = (name) => {
  return api.get(
    `/name/${name}?fullText=true&fields=name,population,region,subregion,capital,tld,currencies,languages,borders,flags`
  );
};
