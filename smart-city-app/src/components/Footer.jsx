import React from 'react';
import { Box, Typography } from '@mui/material';


export default function Footer(){
return (
<Box sx={{ textAlign: 'center', py: 3, bgcolor: 'background.paper', mt: 4 }}>
<Typography variant='caption'>© SmartCity Portal — Demo project</Typography>
</Box>
);
}