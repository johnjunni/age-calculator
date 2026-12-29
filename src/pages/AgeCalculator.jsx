import { useState } from 'react';
import { Link } from 'react-router-dom';
import { parseDate, todayMidnight, diffYMD, totalDays, fmt } from '../utils/dateHelpers.js';
import ShareBar from '../components/ShareBar.jsx';
import ResultGrid from '../components/ResultGrid.jsx';
import Faq from '../components/Faq.jsx';
import { Helmet } from 'react-helmet-async';

const faqs = [
  {
    q: 'How is my exact age calculated?',
    a: 'The calculator finds full years, then months, then remaining days.'
  },
  {
    q: 'What if I leave the "age as on" field empty?',
    a: "It uses today's date automatically."
  },
  {
    q: 'Can I find my age on a future date?',
    a: 'Yes — enter any future date in the "Age as on" field.'
  },
  {
    q: 'Does it work for people born on 29 February?',
    a: 'Yes, leap years are handled correctly.'
  },
  {
    q: 'Is this tool free?',
    a: 'Yes — PKR 0, no signup.'
  },
];

export default function AgeCalculator() {
  const [dob, setDob] = useState('');
  const [asof, setAsof] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const onSubmit = e => {
    e.preventDefault();
    setError('');
    if (!dob) { setResult(null); return setError('Please enter your date of birth.'); }

    const start = parseDate(dob);
    const end = asof ? parseDate(asof) : todayMidnight();
    if (start > end) { setResult(null); return setError('DOB cannot be after "age as on" date.'); }

    const ymd = diffYMD(start, end);
    const td = totalDays(start, end);
    setResult({ ...ymd, td, wks: Math.floor(td / 7), hrs: td * 24 });
  };

  const shareText = result
    ? `I am ${result.years} years, ${result.months} months, ${result.days} days old`
    : '';

  return (

    <section className="page active">
      <Helmet>
        <title>Age Calculator - Calculate Exact Age from DOB Free</title>
        <meta name="description" content="Calculate your exact age in years, months and days. Free age calculator with custom 'age as on' date." />
        <link rel="canonical" href="https://age-calculator-ten-kohl.vercel.app/#/age-calculator" />
      </Helmet>
      <Link to="/" className="back-link">← All tools</Link>
      <h1>Age Calculator</h1>
      <p className="lede">
        Calculate your exact age in years, months and days.
      </p>

      <div className="card calc-card">
        <form onSubmit={onSubmit}>
          <div className="grid-2">
            <div className="field">
              <label htmlFor="age-dob">Date of Birth</label>
              <input id="age-dob" type="date" value={dob}
                onChange={e => setDob(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="age-asof">Age as on Date</label>
              <input id="age-asof" type="date" value={asof}
                onChange={e => setAsof(e.target.value)} />
              <small className="hint">Leave empty to use today's date.</small>
            </div>
          </div>
          <button className="btn btn-primary" type="submit">Calculate Age</button>
        </form>

        <div className="result">
          {error && <p className="error">{error}</p>}
          {result && (
            <>
              <div className="result-highlight">
                <span className="result-big">{result.years}</span> years
                <span className="result-big">{result.months}</span> months
                <span className="result-big">{result.days}</span> days
              </div>
              <ResultGrid items={[
                { label: 'Total Days', value: fmt(result.td) },
                { label: 'Total Weeks', value: fmt(result.wks) },
                { label: 'Total Hours', value: fmt(result.hrs) },
              ]} />
            </>
          )}
        </div>
      </div>

      <ShareBar text={shareText} />

      <div className="example-card">
        <h3>📘 Example</h3>
        <p>DOB <strong>15 March 1998</strong> → on <strong>10 June 2025</strong>:</p>
        <p className="example-result">
          Result: <strong>27 years, 2 months, 26 days</strong> · 9,950 total days.
        </p>
      </div>

      <h2>Frequently Asked Questions</h2>
      <Faq items={faqs} />
    </section>
  );
}