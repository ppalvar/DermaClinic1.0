import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";

import PublicLayout from "./components/layout/PublicLayout";
import BackofficeLayout from "./components/layout/BackofficeLayout";

import Home from "./pages/public/Home";
import Login from "./pages/backoffice/Login";
import Dashboard from "./pages/backoffice/Dashboard";
import AppointmentRequests from "./pages/backoffice/AppointmentRequests";
import HomepagePage from "./pages/backoffice/HomepagePage";
import Users from "./pages/backoffice/Users";
import Patients from "./pages/backoffice/Patients";
import PatientHistory from "./pages/backoffice/PatientHistory";
import Nomenclators from "./pages/backoffice/Nomenclators";
import ProtectedRoute from "./components/shared/ProtectedRoute";

export default function App() {
    return (
        <AuthProvider>
            <LanguageProvider>
                <BrowserRouter>
                    <Routes>
                        <Route element={<PublicLayout />}>
                            <Route path="/" element={<Home />} />
                        </Route>

                        <Route path="/backoffice/login" element={<Login />} />

                        <Route element={<ProtectedRoute />}>
                            <Route element={<BackofficeLayout />}>
                                <Route path="/backoffice" element={<Dashboard />} />
                                <Route path="/backoffice/appointments" element={<AppointmentRequests />} />
                                <Route path="/backoffice/homepage" element={<HomepagePage />} />
                                <Route path="/backoffice/users" element={<Users />} />
                                <Route path="/backoffice/patients" element={<Patients />} />
                                <Route path="/backoffice/patients/:id" element={<PatientHistory />} />
                                <Route path="/backoffice/nomenclators" element={<Nomenclators />} />
                            </Route>
                        </Route>

                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </BrowserRouter>
            </LanguageProvider>
        </AuthProvider>
    );
}