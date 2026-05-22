import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LowDataProvider } from './hooks/useLowData';
import { PageLayout } from './layouts/PageLayout';
import { PageTransition } from './components/PageTransition';
import { Hub } from './pages/Hub';
import { Commodity } from './pages/Commodity';
import { Info } from './pages/Info';
import { ServiceDirectory } from './pages/ServiceDirectory';

function AnimatedRoutes() {
  return (
    <PageTransition>
      <Routes>
        <Route path="/" element={<Hub />} />
        <Route path="/distribute" element={<Commodity />} />
        <Route path="/learn" element={<Info />} />
        <Route path="/clinics" element={<ServiceDirectory />} />
      </Routes>
    </PageTransition>
  );
}

function App() {
  return (
    <LowDataProvider>
      <BrowserRouter>
        <PageLayout>
          <AnimatedRoutes />
        </PageLayout>
      </BrowserRouter>
    </LowDataProvider>
  );
}

export default App;
