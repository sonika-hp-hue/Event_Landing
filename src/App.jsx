import './App.css';

function App() {
  return (
    <div className="container">
      <h1>TechSpark 2025</h1>
      <p>Welcome to our event landing page.</p>

      <section>
        <h2>Event Details</h2>
        <p>Date: October 15, 2025</p>
        <p>Time: 10:00 AM - 4:00 PM</p>
        <p>Venue: Yenepoya Auditorium, Mangaluru</p>
      </section>

      <section>
        <h2>Speakers</h2>
        <p>Dr. Asha Rao & Mr. Kiran Dev</p>
      </section>

      <section>
        <h2>Schedule</h2>
        <ul>
          <li>10:00 AM  Opening Ceremony</li>
          <li>11:00 AM  Keynote</li>
        </ul>
      </section>

      <button>Register Now</button>

      <footer>
        <p>Contact: techspark2025@eventmail.com</p>
      </footer>
    </div>
  );
}

export default App;
