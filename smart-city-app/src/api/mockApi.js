import axios from 'axios';


export async function fetchCitiesFromRemote(){
try {
// example public endpoint - replace if you have one
const res = await axios.get('https://mocki.io/v1/0f80c0b2-9d9f-4b92-9c83-45e0b3fa6b40');
return res.data;
} catch (err){
console.warn('Remote fetch failed, use local data');
return null;
}
}