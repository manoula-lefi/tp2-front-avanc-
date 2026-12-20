import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Campaigns from './pages/Campaigns';
import Audience from './pages/Audience';
import Reports from './pages/Reports';
import './styles/global.css'; // en dernier : complète les autres styles

function App() {
  return (
    <div className="App">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/trafic" element={<Analytics />} />
          <Route path="/campagnes" element={<Campaigns />} />
          <Route path="/audience" element={<Audience />} />
          <Route path="/rapports" element={<Reports />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
