
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider } from './pages/DataContext';
import { UserAuthProvider } from './pages/UserAuthContext';
import ScrollToTop from './pages/ScrollToTop';
import MainPage from './pages/MainPage';
import Hero from './pages/Hero';
import UserAuth from './pages/UserAuth';
import UserProfile from './pages/UserProfile';
import DamageRepaired from './pages/DamageRepaired';
import DamageNotRepaired from './pages/DamageNotRepaired';
import EngineerInspection from './pages/EngineerInspection';
import SuccessPage from './pages/SuccessPage';
import ManagerPage from './pages/ManagerPage';
import CompanyPage from './pages/CompanyPage';
import './App.css'


export default function App() {
  return (
    <UserAuthProvider>
      <DataProvider>
        <div className="app-container">
          <Router basename="/">
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<MainPage />} />
              <Route path="/portal" element={<Hero />} />
              <Route path="/user" element={<UserAuth />} />
              <Route path="/user/profile" element={<UserProfile />} />
              <Route path="/user/damage-repaired" element={<DamageRepaired />} />
              <Route path="/user/damage-not-repaired" element={<DamageNotRepaired />} />
              <Route path="/user/engineer-inspection" element={<EngineerInspection />} />
              <Route path="/user/success" element={<SuccessPage />} />
              <Route path="/success" element={<SuccessPage />} />
              <Route path="/manager" element={<ManagerPage />} />
              <Route path="/company" element={<CompanyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </div>
      </DataProvider>
    </UserAuthProvider>
  );
}
