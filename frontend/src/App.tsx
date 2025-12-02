import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TrafficAnalysis from './components/TrafficAnalysis';
import LocationTraffic from './components/LocationTraffic';
import LiveFeed from './components/LiveCard';
import { ThemeProvider } from './contexts/ThemeContext';


function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/live-feed" element={<LiveFeed />} />
            <Route path="/traffic-analysis" element={<TrafficAnalysis />} />
            <Route path="/location-traffic" element={<LocationTraffic />} />
          </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
