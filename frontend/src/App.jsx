import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import StrategiesPage from './components/Strategies/StrategiesPage';

export default function App() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Quant Portal – Strategies
        </Typography>
        <StrategiesPage />
      </Box>
    </Container>
  );
}
