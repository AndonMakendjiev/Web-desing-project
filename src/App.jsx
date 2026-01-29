import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Home from './pages/Home.jsx';
import Details from './pages/Details.jsx';
import './index.css'; // ВАЖНО: Трябва да е тук

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post/:id" element={<Details />} />
          </Routes>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;