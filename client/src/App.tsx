import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PatientList from './pages/PatientList';
import PatientRegister from './pages/PatientRegister';
import PrescriptionList from './pages/PrescriptionList';
import PrescriptionCreate from './pages/PrescriptionCreate';
import Layout from './layouts/Layout';
import GuardedRoute from './components/GuardedRoute';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme/theme';
import CssBaseline from '@mui/material/CssBaseline';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route element={<GuardedRoute />}>
              <Route element={<Layout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/users" element={<div>Users Page (Coming Soon)</div>} />
                <Route path="/patients" element={<PatientList />} />
                <Route path="/patients/register" element={<PatientRegister />} />
                <Route path="/prescriptions" element={<PrescriptionList />} />
                <Route path="/prescriptions/create" element={<PrescriptionCreate />} />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
              </Route>
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
