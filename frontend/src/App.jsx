import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import SkillDevelopment from './pages/SkillDevelopment';
import CSRActivities from './pages/CSRActivities';
import WomenEmpowerment from './pages/WomenEmpowerment';
import MoUPartnerships from './pages/MoUPartnerships';
import IndustrialCollaboration from './pages/IndustrialCollaboration';
import OutreachPrograms from './pages/OutreachPrograms';
import Events from './pages/Events';
import StartupSubmission from './pages/StartupSubmission';
import Contact from './pages/Contact';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminEvents from './pages/admin/AdminEvents';
import AdminStartups from './pages/admin/AdminStartups';
import AdminContacts from './pages/admin/AdminContacts';

const ProtectedRoute = ({ children }) => {
  const { user, loading, isAdmin } = useAuth();
  if (loading) return <div className="page-loader"><div className="spinner"></div></div>;
  if (!user || !isAdmin) return <Navigate to="/admin/login" replace />;
  return children;
};

const PublicLayout = ({ children }) => (
  <>
    <Navbar />
    <main>{children}</main>
    <Footer />
  </>
);

const AdminLayout = ({ children }) => (
  <main>{children}</main>
);

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
      <Route path="/skill-development" element={<PublicLayout><SkillDevelopment /></PublicLayout>} />
      <Route path="/csr-activities" element={<PublicLayout><CSRActivities /></PublicLayout>} />
      <Route path="/women-empowerment" element={<PublicLayout><WomenEmpowerment /></PublicLayout>} />
      <Route path="/mou-partnerships" element={<PublicLayout><MoUPartnerships /></PublicLayout>} />
      <Route path="/industrial-collaboration" element={<PublicLayout><IndustrialCollaboration /></PublicLayout>} />
      <Route path="/outreach-programs" element={<PublicLayout><OutreachPrograms /></PublicLayout>} />
      <Route path="/events" element={<PublicLayout><Events /></PublicLayout>} />
      <Route path="/startup-submission" element={<PublicLayout><StartupSubmission /></PublicLayout>} />
      <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />

      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLayout><AdminLogin /></AdminLayout>} />
      <Route path="/admin" element={<ProtectedRoute><AdminLayout><AdminDashboard /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/events" element={<ProtectedRoute><AdminLayout><AdminEvents /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/startups" element={<ProtectedRoute><AdminLayout><AdminStartups /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/contacts" element={<ProtectedRoute><AdminLayout><AdminContacts /></AdminLayout></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1a1a2e',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
              fontFamily: "'DM Sans', sans-serif"
            }
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
