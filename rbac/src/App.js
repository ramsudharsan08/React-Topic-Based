import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './Pages/Login'
import HomeDashboard from './Pages/HomeDashboard';
import AdminDashboard from './Pages/AdminDashboard';
import ProtectedRoute from './ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/home' element={
          <ProtectedRoute allowedRoles={['user', 'admin']}>
            <HomeDashboard/>
          </ProtectedRoute>
          }/>
        <Route path='/admin' element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard/>
          </ProtectedRoute>
          }/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
