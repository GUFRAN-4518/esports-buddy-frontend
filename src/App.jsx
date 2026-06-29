import Dashboard from './pages/Dashboard';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import JobBoard from './pages/JobBoard';
import MyApplications from './pages/MyApplications';
import Profile from './pages/Profile';
import ForgotPassword from './pages/ForgotPassword';
import { Toaster } from 'react-hot-toast';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0b0f19',
            color: '#fff',
            border: '1px solid rgba(56, 189, 248, 0.3',
            padding: '20px',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontSize: '14px',
            fontWeight: 'bold',
          },
          success: {
            iconTheme: { primary: '#10b981', secondary: '#151a28' },
            style: { border: '4px solid green' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: 'black' },
            style: { border: '4px solid red' },
          },
        }}
      />
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-esports-dark flex flex-col">
            <Navbar />
            <main className="grow">
              <Routes>
                <Route path="/" element={<JobBoard />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/my-applications" element={<MyApplications />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </>
  );
}

export default App;