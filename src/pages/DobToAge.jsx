import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  parseDate, todayMidnight, diffYMD, totalDays, weekdayName, fmt
} from '../utils/dateHelpers.js';
import ShareBar from '../components/ShareBar.jsx';
import ResultGrid from '../components/ResultGrid.jsx';
import Faq from '../components/Faq.jsx';
import { Helmet } from 'react-helmet-async';

const faqs = [
  {
    q: 'What is the difference between this and the Age Calculator?',
    a: "This converter uses today's date automatically. The Age Calculator lets you choose a custom 'age as on' date."
  },
  {
    q: 'Does it show my age in weeks?',
    a: 'Yes. The result includes total weeks and total days lived.'
  },
  {
    q: 'Can I use this for official forms?',
    a: 'Yes. The calculation is day-accurate and matches the standard method used on official documents.'
  },
  {
    q: 'Why do I need to know my birth weekday?',
    a: 'Many application forms ask for the day of the week you were born. This tool gives it instantly.'
  },
  {
    q: 'Is the tool free?',
    a: 'Yes — completely free, PKR 0, no account needed.'
  },
];

export default function DobToAge() {
  const [dob, setDob] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const onSubmit = e => {
    e.preventDefault();
    setError('');
    if (!dob) { setResult(null); return setError('Please enter your date of birth.'); }

    const birth = parseDate(dob);
    const today = todayMidnight();
    if (birth > today) {
      setResult(null);
      return setError('Date of birth cannot be in the future.');
    }

    const ymd = diffYMD(birth, today);
    const td = totalDays(birth, today);
    setResult({ ...ymd, td, weeks: Math.floor(td / 7), born: weekdayName(birth) });
  };

  const shareText = result
    ? `I am ${result.years} years, ${result.months} months, ${result.days} days old — born on a ${result.born}`
    : '';

  return (
    <section className="page active">
      <Helmet>
        <title>Age in Days, Hours, Minutes &amp; Seconds - Live Counter</title>
        <meta name="description" content="See your age in total days, hours, minutes and live seconds. Free life-in-numbers calculator." />
        <link rel="canonical" href="https://age-calculator-ten-kohl.vercel.app/#/age-in-days" />
      </Helmet>
      <Link to="/" className="back-link">← All tools</Link>
      <h1>Date of Birth to Age Converter</h1>
      <p className="lede">
        Enter your date of birth and instantly convert it into your current age,
        birth weekday, total weeks and total days lived.
      </p>

      <div className="card calc-card">
        <form onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="dob-input">Date of Birth</label>
            <input id="dob-input" type="date" value={dob}
              onChange={e => setDob(e.target.value)} />
          </div>
          <button className="btn btn-primary" type="submit">Convert to Age</button>
        </form>

        <div className="result">
          {error && <p className="error">{error}</p>}
          {result && (
            <>
              <div className="result-highlight">
                You are <span className="result-big">{result.years}</span> years,
                <span className="result-big">{result.months}</span> months,
                <span className="result-big">{result.days}</span> days old
              </div>
              <ResultGrid items={[
                { label: 'Born On', value: result.born },
                { label: 'Total Days', value: fmt(result.td) },
                { label: 'Total Weeks', value: fmt(result.weeks) },
              ]} />
            </>
          )}
        </div>
      </div>

      <ShareBar text={shareText} />

      <div className="example-card">
        <h3>📘 Example</h3>
        <p>DOB <strong>5 January 2000</strong> → on <strong>20 August 2025</strong>:</p>
        <p className="example-result">
          <strong>25 years, 7 months, 15 days</strong> · born on a <strong>Wednesday</strong> ·
          <strong>9,359</strong> total days lived.
        </p>
      </div>

      <h2>About This Converter</h2>
      <p>
        This is the simplified, single-field version of the age calculator. It is designed
        for the most common situation: someone hands you a date of birth and you need the age
        right now, without selecting extra dates.
      </p>
      <p>
        Along with the standard years-months-days result, the converter also tells you the
        <strong> day of the week you were born</strong> — a detail often required on
        government and visa forms.
      </p>

      <h2>Frequently Asked Questions</h2>
      <Faq items={faqs} />

      <div className="related">
        <h2>Related Tools</h2>
        <ul>
          <li><Link to="/age-calculator">Age Calculator</Link> — full version with custom date.</li>
          <li><Link to="/age-in-days">Age in Days / Hours</Link> — live seconds counter.</li>
          <li><Link to="/date-difference">Date Difference Calculator</Link> — compare any two dates.</li>
        </ul>
      </div>
    </section>
  );
}