import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Upload from './pages/Upload';
import Results from './pages/Results';
import OrderReview from './pages/OrderReview';
import Payment from './pages/Payment';
import PDFPreview from './pages/PDFPreview';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/results" element={<Results />} />
        <Route path="/order-review" element={<OrderReview />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/pdf-preview" element={<PDFPreview />} />
      </Routes>
    </Router>
  );
}

export default App;