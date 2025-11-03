import React, { createContext, useContext, useState, useEffect } from 'react';
import citiesLocal from '../data/cities.json';
import { fetchCitiesFromRemote } from '../api/mockApi';


const CityContext = createContext();


export function CityProvider({ children }){
const [cities, setCities] = useState([]);
const [loading, setLoading] = useState(true);


useEffect(() => {
let mounted = true;
(async function load(){
const remote = await fetchCitiesFromRemote();
if(!mounted) return;
setCities(remote && remote.length ? remote : citiesLocal);
setLoading(false);
})();
return () => mounted = false;
}, []);


const addCity = (city) => setCities(prev => [...prev, city]);
const updateCity = (id, changes) => setCities(prev => prev.map(c => c.id === id ? { ...c, ...changes } : c));


return (
<CityContext.Provider value={{ cities, loading, addCity, updateCity }}>
{children}
</CityContext.Provider>
);
}


export function useCityContext(){
return useContext(CityContext);
}