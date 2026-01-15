import React, {useState, useEffect} from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Contact from "./pages/ContactUs";
import AboutUs from './pages/AboutUs';
import Feedback from "./pages/Feedback";
import Login from './pages/Login';
import Register from './pages/Register';
import ReportCrime from './pages/ReportCrime';
import MyReports from './pages/MyReports';
import MissingPersons from "./pages/MissingPersons";
import AdminDashboard from './pages/AdminDashboard';
import axios from 'axios';


export default function App(){
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('cap_user')) || null);

  useEffect(()=>{
    if(user){
      localStorage.setItem('cap_user', JSON.stringify(user));
    } else localStorage.removeItem('cap_user');
  },[user]);

  const login = (data)=> setUser(data);
  const logout = ()=> setUser(null);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar user={user} logout={logout} />
        <main className="flex-1 container mx-auto px-4 py-8">
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
             <Route path="/feedback" element={<Feedback />} />
            <Route path="/login" element={!user ? <Login onLogin={login}/> : <Navigate to="/" />} />
            <Route path="/register" element={!user ? <Register onRegister={login}/> : <Navigate to="/" />} />
            <Route path="/report" element={user ? <ReportCrime user={user}/> : <Navigate to="/login" />} />
            <Route path="/my-reports" element={user ? <MyReports user={user}/> : <Navigate to="/login" />} />
            <Route path="/admin" element={user?.user?.role==='admin' ? <AdminDashboard user={user}/> : <Navigate to="/" />} />
            <Route path='/missing' element={<MissingPersons />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
