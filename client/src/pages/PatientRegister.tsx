import React, { useState } from 'react';
import {
    Typography, Paper, TextField, Button, Box, Grid,
    MenuItem, FormControl, InputLabel, Select, Alert
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const PatientRegister = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        gender: '',
        bloodGroup: '',
        contactNumber: '',
        email: '',
        address: '',
        type: 'OPD'
    });
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
        const name = e.target.name as string;
        const value = e.target.value;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/patients', formData);
            navigate('/patients');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error registering patient');
        }
    };

    return (
        <Paper sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
            <Typography variant="h5" gutterBottom>Register New Patient</Typography>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField required fullWidth label="First Name" name="firstName" onChange={handleChange} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField required fullWidth label="Last Name" name="lastName" onChange={handleChange} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField required fullWidth type="date" label="Date of Birth" name="dateOfBirth" InputLabelProps={{ shrink: true }} onChange={handleChange} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <FormControl fullWidth required>
                            <InputLabel>Gender</InputLabel>
                            <Select name="gender" label="Gender" value={formData.gender} onChange={handleChange as any}>
                                <MenuItem value="MALE">Male</MenuItem>
                                <MenuItem value="FEMALE">Female</MenuItem>
                                <MenuItem value="OTHER">Other</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField fullWidth label="Contact Number" name="contactNumber" required onChange={handleChange} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField fullWidth label="Email" name="email" onChange={handleChange} />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                        <TextField fullWidth label="Address" name="address" required multiline rows={3} onChange={handleChange} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <FormControl fullWidth>
                            <InputLabel>Patient Type</InputLabel>
                            <Select name="type" label="Patient Type" value={formData.type} onChange={handleChange as any}>
                                <MenuItem value="OPD">OPD</MenuItem>
                                <MenuItem value="IPD">IPD</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                    <Button variant="contained" type="submit">Register Patient</Button>
                </Box>
            </Box>
        </Paper>
    );
};

export default PatientRegister;
