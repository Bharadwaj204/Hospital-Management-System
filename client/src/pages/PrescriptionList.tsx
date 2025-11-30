import { useState, useEffect } from 'react';
import {
    Typography, Paper, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Button, Box
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

interface Prescription {
    _id: string;
    prescriptionId: string;
    patientId: { firstName: string; lastName: string; patientId: string };
    doctorId: { firstName: string; lastName: string };
    diagnosis: string;
    date: string;
}

const PrescriptionList = () => {
    const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchPrescriptions();
    }, []);

    const fetchPrescriptions = async () => {
        try {
            const response = await api.get('/prescriptions');
            setPrescriptions(response.data);
        } catch (error) {
            console.error('Error fetching prescriptions:', error);
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h4">Prescriptions</Typography>
                <Button variant="contained" onClick={() => navigate('/prescriptions/create')}>
                    Create Prescription
                </Button>
            </Box>
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Patient</TableCell>
                            <TableCell>Doctor</TableCell>
                            <TableCell>Diagnosis</TableCell>
                            <TableCell>Date</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {prescriptions.map((p) => (
                            <TableRow key={p._id}>
                                <TableCell>{p.prescriptionId}</TableCell>
                                <TableCell>{p.patientId?.firstName} {p.patientId?.lastName}</TableCell>
                                <TableCell>Dr. {p.doctorId?.firstName} {p.doctorId?.lastName}</TableCell>
                                <TableCell>{p.diagnosis}</TableCell>
                                <TableCell>{new Date(p.date).toLocaleDateString()}</TableCell>
                                <TableCell>
                                    <Button size="small">View</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                        {prescriptions.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={6} align="center">
                                    No prescriptions found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default PrescriptionList;
