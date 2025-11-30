import React, { useState, useEffect } from 'react';
import {
    Typography, Paper, TextField, Button, Box, Grid,
    MenuItem, FormControl, InputLabel, Select, Alert, IconButton
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

interface Patient {
    _id: string;
    firstName: string;
    lastName: string;
    patientId: string;
}

const PrescriptionCreate = () => {
    const navigate = useNavigate();
    const [patients, setPatients] = useState<Patient[]>([]);
    const [formData, setFormData] = useState({
        patientId: '',
        diagnosis: '',
        notes: ''
    });
    const [medicines, setMedicines] = useState([
        { name: '', dosage: '', frequency: '', duration: '', instructions: '' }
    ]);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                const response = await api.get('/patients');
                setPatients(response.data);
            } catch (err) {
                console.error('Error fetching patients', err);
            }
        };
        fetchPatients();
    }, []);

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
        const name = e.target.name as string;
        const value = e.target.value;
        setFormData({ ...formData, [name]: value });
    };

    const handleMedicineChange = (index: number, field: string, value: string) => {
        const newMedicines = [...medicines];
        (newMedicines[index] as any)[field] = value;
        setMedicines(newMedicines);
    };

    const addMedicine = () => {
        setMedicines([...medicines, { name: '', dosage: '', frequency: '', duration: '', instructions: '' }]);
    };

    const removeMedicine = (index: number) => {
        const newMedicines = [...medicines];
        newMedicines.splice(index, 1);
        setMedicines(newMedicines);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/prescriptions', { ...formData, medicines });
            navigate('/prescriptions');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error creating prescription');
        }
    };

    return (
        <Paper sx={{ p: 4, maxWidth: 900, mx: 'auto' }}>
            <Typography variant="h5" gutterBottom>Create Prescription</Typography>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <FormControl fullWidth required>
                            <InputLabel>Select Patient</InputLabel>
                            <Select
                                name="patientId"
                                label="Select Patient"
                                value={formData.patientId}
                                onChange={handleFormChange as any}
                            >
                                {patients.map((p) => (
                                    <MenuItem key={p._id} value={p._id}>
                                        {p.firstName} {p.lastName} ({p.patientId})
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <TextField required fullWidth label="Diagnosis" name="diagnosis" onChange={handleFormChange} />
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                        <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>Medicines</Typography>
                        {medicines.map((med, index) => (
                            <Paper key={index} variant="outlined" sx={{ p: 2, mb: 2 }}>
                                <Grid container spacing={2} alignItems="center">
                                    <Grid size={{ xs: 12, sm: 3 }}>
                                        <TextField fullWidth label="Medicine Name" value={med.name} onChange={(e) => handleMedicineChange(index, 'name', e.target.value)} required />
                                    </Grid>
                                    <Grid size={{ xs: 6, sm: 2 }}>
                                        <TextField fullWidth label="Dosage" value={med.dosage} onChange={(e) => handleMedicineChange(index, 'dosage', e.target.value)} required />
                                    </Grid>
                                    <Grid size={{ xs: 6, sm: 2 }}>
                                        <TextField fullWidth label="Freq" value={med.frequency} onChange={(e) => handleMedicineChange(index, 'frequency', e.target.value)} required />
                                    </Grid>
                                    <Grid size={{ xs: 6, sm: 2 }}>
                                        <TextField fullWidth label="Duration" value={med.duration} onChange={(e) => handleMedicineChange(index, 'duration', e.target.value)} required />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 2 }}>
                                        <TextField fullWidth label="Instructions" value={med.instructions} onChange={(e) => handleMedicineChange(index, 'instructions', e.target.value)} />
                                    </Grid>
                                    <Grid size={{ xs: 1 }}>
                                        <IconButton color="error" onClick={() => removeMedicine(index)} disabled={medicines.length === 1}>
                                            <DeleteIcon />
                                        </IconButton>
                                    </Grid>
                                </Grid>
                            </Paper>
                        ))}
                        <Button startIcon={<AddIcon />} onClick={addMedicine}>Add Medicine</Button>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                        <TextField fullWidth label="Notes" name="notes" multiline rows={3} onChange={handleFormChange} />
                    </Grid>
                </Grid>
                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                    <Button variant="contained" type="submit">Save Prescription</Button>
                </Box>
            </Box>
        </Paper>
    );
};

export default PrescriptionCreate;
