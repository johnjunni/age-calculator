import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import AgeCalculator from './pages/AgeCalculator.jsx';
import DobToAge from './pages/DobToAge.jsx';
import BirthdayCountdown from './pages/BirthdayCountdown.jsx';
import DateDifference from './pages/DateDifference.jsx';
import AgeInDays from './pages/AgeInDays.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/age-calculator" element={<AgeCalculator />} />
          <Route path="/dob-to-age" element={<DobToAge />} />
          <Route path="/birthday-countdown" element={<BirthdayCountdown />} />
          <Route path="/date-difference" element={<DateDifference />} />
          <Route path="/age-in-days" element={<AgeInDays />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}