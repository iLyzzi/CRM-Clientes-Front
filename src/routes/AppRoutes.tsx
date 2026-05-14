import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '../components/ProtectedRoute/ProtectedRoute';
import { Layout } from '../components/Layout/Layout';
import { Login } from '../pages/Login/Login';
import { Register } from '../pages/Register/Register';
import { Dashboard } from '../pages/Dashboard/Dashboard';
import { ClientesList } from '../pages/Clientes/ClientesList';
import { ClienteForm } from '../pages/Clientes/ClienteForm';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout>
                <Navigate to="/dashboard" replace />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/clientes"
          element={
            <ProtectedRoute>
              <Layout>
                <ClientesList />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/clientes/novo"
          element={
            <ProtectedRoute>
              <Layout>
                <ClienteForm />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/clientes/:id/editar"
          element={
            <ProtectedRoute>
              <Layout>
                <ClienteForm />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
