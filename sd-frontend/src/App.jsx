import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import InterviewPage from './pages/InterviewPage'
import ThankYouPage from './pages/ThankYouPage'
import HRDashboard from './pages/HRDashboard'
import InterviewDetail from './pages/InterviewDetail'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/interview" element={<InterviewPage />} />
        <Route path="/thankyou" element={<ThankYouPage />} />
        <Route path="/hr/dashboard" element={<HRDashboard />} />
        <Route path="/hr/interview/:id" element={<InterviewDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App