import { BrowserRouter, Routes, Route } from 'react-router-dom';

import GeneralLayout from './layouts/GeneralLayout';

import HomePage from './pages/pagefront/HomePage';
import AboutPage from './pages/pagefront/AboutPage';
import SpacesPage from './pages/pagefront/SpacesPage';
import SubscriptionPage from './pages/pagefront/SubscriptionPage';
import ContactPage from './pages/pagefront/ContactPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<GeneralLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/espaces" element={<SpacesPage />} />
          <Route path="/abonnement" element={<SubscriptionPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;