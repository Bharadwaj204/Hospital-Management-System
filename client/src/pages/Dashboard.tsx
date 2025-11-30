import { useEffect, useState } from 'react';
import { Typography, Paper, Grid } from '@mui/material';
import api from '../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalPatients: 0,
        appointmentsToday: 0,
        totalDoctors: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/dashboard/stats');
                setStats(response.data);
            } catch (error) {
                console.error('Error fetching dashboard stats:', error);
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            <Typography variant="h4" gutterBottom>
                Dashboard
            </Typography>
            <Grid container spacing={3}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Typography variant="h6">Total Patients</Typography>
                        <Typography variant="h3" color="primary">{stats.totalPatients}</Typography>
                    </Paper>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Typography variant="h6">Appointments Today</Typography>
                        <Typography variant="h3" color="secondary">{stats.appointmentsToday}</Typography>
                    </Paper>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Typography variant="h6">Doctors Available</Typography>
                        <Typography variant="h3" color="success.main">{stats.totalDoctors}</Typography>
                    </Paper>
                </Grid>
            </Grid>
        </div>
    );
};

export default Dashboard;
