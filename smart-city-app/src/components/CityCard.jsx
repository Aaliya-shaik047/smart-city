import React from 'react';
import { Card, CardContent, Typography, CardActions, Button } from '@mui/material';
import { Link } from 'react-router-dom';


export default function CityCard({ city }){
return (
<Card sx={{ mb: 2 }}>
<CardContent>
<Typography variant='h6'>{city.name}</Typography>
<Typography variant='body2'>Population: {city.population}</Typography>
<Typography variant='body2'>Infrastructure Score: {city.infrastructureScore}</Typography>
</CardContent>
<CardActions>
<Button size='small' component={Link} to={`/city/${city.id}`}>Details</Button>
</CardActions>
</Card>
);
}