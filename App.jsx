
import React, { useState } from 'react';
import {
  Routes,
  Route,
  Link,
  NavLink,
  useNavigate
} from 'react-router-dom';

import {
  Utensils,
  CalendarDays,
  ArrowRight,
  Menu as MenuIcon,
  X,
  ChefHat,
  Leaf,
  Heart,
  Headset,
  MapPin,
  Clock,
  Phone,
  CheckCircle,
  Trash2
} from 'lucide-react';

import { dishes } from './data';

// Format price
const money = (price) => `₹${price}`;

// ================= NAVBAR =================

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ['Home', '/'],
    ['Menu', '/menu'],
    ['About', '/about'],
    ['Reservation', '/reservation'],
    ['My Bookings', '/bookings'],
    ['Contact', '/contact']
  ];

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <Utensils size={35} />

        <span>
          Dine<span className="gold">Ease</span>
          <small>RESTAURANT</small>
        </span>
      </Link>

      <button
        className="mobile-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X /> : <MenuIcon />}
      </button>

      <nav className={open ? 'navlinks open' : 'navlinks'}>
        {links.map(([name, path]) => (
          <NavLink
            key={path}
            to={path}
            onClick={() => setOpen(false)}
          >
            {name}
          </NavLink>
        ))}
      </nav>

      <Link className="nav-cta" to="/reservation">
        <CalendarDays size={17} />
        Reserve a Table
      </Link>
    </header>
  );
}

// ================= FOOTER =================

function Footer() {
  return (
    <footer className="footer">
      <div className="brand">
        <Utensils size={28} />

        <span>
          Dine<span className="gold">Ease</span>
          <small>RESTAURANT</small>
        </span>
      </div>

      <p>Good food. Great moments. Made with care.</p>

      <span>© 2026 DineEase Restaurant</span>
    </footer>
  );
}

// ================= DISH CARD =================

function DishCard({ dish }) {
  return (
    <article className="dish-card">
      <img
        src={dish.image}
        alt={dish.name}
        onError={(e) => {
          e.currentTarget.src =
            'https://images.unsplash.com/photo-1540181043851-6f2e5a5f3f15?auto=format&fit=crop&w=800&q=85';
        }}
      />

      <div className="dish-info">
        <div>
          <h3>{dish.name}</h3>
          <p>{dish.description}</p>
          <strong>{money(dish.price)}</strong>
        </div>

        <Link to="/reservation" className="small-btn">
          Reserve <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}

// ================= HOME PAGE =================

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">— Welcome to DineEase —</p>

          <h1>
            Good Food.
            <br />
            Great Moments.
          </h1>

          <p className="hero-sub">
            Enjoy delicious food in a cozy atmosphere.
            <br />
            Book your table for an unforgettable dining experience!
          </p>

          <div className="hero-buttons">
            <Link to="/reservation" className="btn gold-btn">
              <CalendarDays />
              Reserve a Table
              <ArrowRight />
            </Link>

            <Link to="/menu" className="btn outline-btn">
              Explore Menu
            </Link>
          </div>
        </div>
      </section>

      <section className="section menu-preview">
        <div className="section-heading">
          <span></span>
          <h2>Popular Dishes</h2>
          <span></span>

          <p>Discover our chef's special dishes</p>
        </div>

        <div className="dish-grid">
          {dishes.slice(0, 4).map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>

        <div className="center">
          <Link to="/menu" className="btn dark-btn">
            Explore Full Menu <ArrowRight />
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <ChefHat />
          <h3>Expert Chefs</h3>
          <p>World-class cuisine</p>
        </div>

        <div className="feature">
          <Leaf />
          <h3>Fresh Ingredients</h3>
          <p>Always fresh</p>
        </div>

        <div className="feature">
          <Heart />
          <h3>Cozy Ambience</h3>
          <p>Relax & enjoy</p>
        </div>

        <div className="feature">
          <Headset />
          <h3>Friendly Service</h3>
          <p>We're here to help</p>
        </div>
      </section>

      <section className="about-strip">
        <div className="about-photo"></div>

        <div>
          <p className="eyebrow">OUR STORY</p>
          <h2>About DineEase</h2>

          <p>
            A welcoming place for food lovers, where thoughtfully
            prepared dishes and warm hospitality turn every meal
            into a special moment.
          </p>

          <Link to="/about" className="btn gold-btn">
            Learn More <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}

// ================= MENU PAGE =================

function Menu() {
  const [category, setCategory] = useState('All');

  const categories = [
    'All',
    'Starters',
    'Main Course',
    'Desserts'
  ];

  const filteredDishes = dishes.filter((dish) => {
    return category === 'All' || dish.category === category;
  });

  return (
    <main className="page">
      <div className="page-head">
        <p className="eyebrow">MADE WITH LOVE</p>
        <h1>Our Menu</h1>
        <p>Explore favourites prepared fresh by our kitchen.</p>
      </div>

      <div className="filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={category === cat ? 'active' : ''}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="dish-grid">
        {filteredDishes.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </main>
  );
}

// ================= ABOUT PAGE =================

function About() {
  return (
    <main className="page about-page">
      <div className="page-head">
        <p className="eyebrow">OUR STORY</p>
        <h1>Good food brings us together.</h1>
      </div>

      <div className="about-content">
        <div className="about-photo large"></div>

        <div>
          <h2>Welcome to DineEase</h2>

          <p>
            We believe dining should feel like a celebration,
            whether it's a family dinner, a catch-up with friends
            or a special occasion.
          </p>

          <p>
            Our kitchen celebrates fresh ingredients,
            comforting favourites and thoughtful service.
            Come for the food, stay for the moments.
          </p>

          <Link className="btn gold-btn" to="/reservation">
            Book Your Visit <ArrowRight />
          </Link>
        </div>
      </div>
    </main>
  );
}

// ================= RESERVATION PAGE =================

function Reservation() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    requests: ''
  });

  const today = new Date().toISOString().split('T')[0];

  const times = [
    '12:00 PM',
    '12:30 PM',
    '1:00 PM',
    '1:30 PM',
    '2:00 PM',
    '6:00 PM',
    '6:30 PM',
    '7:00 PM',
    '7:30 PM',
    '8:00 PM',
    '8:30 PM',
    '9:00 PM'
  ];

  const updateForm = (key, value) => {
    setForm({
      ...form,
      [key]: value
    });
  };

  function submitBooking(e) {
    e.preventDefault();

    const booking = {
      ...form,
      id: Date.now(),
      status: 'Confirmed'
    };

    const existingBookings = JSON.parse(
      localStorage.getItem('dineeaseBookings') || '[]'
    );

    localStorage.setItem(
      'dineeaseBookings',
      JSON.stringify([booking, ...existingBookings])
    );

    localStorage.setItem(
      'latestDineEaseBooking',
      JSON.stringify(booking)
    );

    navigate('/success');
  }

  return (
    <main className="page reservation-page">
      <div className="page-head">
        <p className="eyebrow">YOUR TABLE AWAITS</p>
        <h1>Reserve a Table</h1>
        <p>
          Fill in your details to plan your perfect dining experience.
        </p>
      </div>

      <form className="booking-form" onSubmit={submitBooking}>
        <div className="form-grid">

          <label>
            Full Name
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => updateForm('name', e.target.value)}
              placeholder="Your name"
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => updateForm('email', e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <label>
            Phone Number
            <input
              type="tel"
              required
              pattern="[0-9+() -]{7,}"
              value={form.phone}
              onChange={(e) => updateForm('phone', e.target.value)}
              placeholder="+91 98765 43210"
            />
          </label>

          <label>
            Number of Guests
            <select
              value={form.guests}
              onChange={(e) => updateForm('guests', e.target.value)}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <option key={num} value={num}>
                  {num}
                </option>
              ))}
            </select>
          </label>

          <label>
            Reservation Date
            <input
              type="date"
              min={today}
              required
              value={form.date}
              onChange={(e) => updateForm('date', e.target.value)}
            />
          </label>

          <label>
            Preferred Time
            <select
              required
              value={form.time}
              onChange={(e) => updateForm('time', e.target.value)}
            >
              <option value="">Choose a time</option>

              {times.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
          </label>

          <label className="full">
            Special Requests
            <textarea
              rows="3"
              value={form.requests}
              onChange={(e) => updateForm('requests', e.target.value)}
              placeholder="Birthday, seating preferences, dietary notes..."
            />
          </label>
        </div>

        <button className="btn gold-btn submit-btn" type="submit">
          Confirm Reservation <ArrowRight />
        </button>

        <p className="form-note">
          Demo project: bookings are saved locally in this browser.
        </p>
      </form>
    </main>
  );
}

// ================= SUCCESS PAGE =================

function Success() {
  const booking = JSON.parse(
    localStorage.getItem('latestDineEaseBooking') || 'null'
  );

  return (
    <main className="page success-page">
      <CheckCircle size={58} />

      <h1>Reservation Confirmed!</h1>

      <p>
        Your table request has been saved.
        We look forward to welcoming you.
      </p>

      {booking && (
        <div className="confirm-card">
          <h2>Booking Details</h2>

          <p><b>Name:</b> {booking.name}</p>
          <p><b>Date:</b> {booking.date}</p>
          <p><b>Time:</b> {booking.time}</p>
          <p><b>Guests:</b> {booking.guests}</p>
          <p><b>Contact:</b> {booking.phone}</p>
        </div>
      )}

      <Link className="btn dark-btn" to="/bookings">
        View My Bookings
      </Link>
    </main>
  );
}

// ================= MY BOOKINGS PAGE =================

function Bookings() {
  const [bookings, setBookings] = useState(() =>
    JSON.parse(localStorage.getItem('dineeaseBookings') || '[]')
  );

  function cancelBooking(id) {
    const updatedBookings = bookings.filter(
      (booking) => booking.id !== id
    );

    setBookings(updatedBookings);

    localStorage.setItem(
      'dineeaseBookings',
      JSON.stringify(updatedBookings)
    );
  }

  return (
    <main className="page">
      <div className="page-head">
        <p className="eyebrow">YOUR VISITS</p>
        <h1>My Bookings</h1>
        <p>Reservations saved in this browser.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="empty">
          <CalendarDays size={42} />

          <h2>No bookings yet</h2>

          <p>
            Reserve a table and your booking will appear here.
          </p>

          <Link to="/reservation" className="btn gold-btn">
            Book a Table
          </Link>
        </div>
      ) : (
        <div className="bookings">
          {bookings.map((booking) => (
            <article className="booking-card" key={booking.id}>
              <div>
                <span className="status">{booking.status}</span>

                <h2>{booking.name}</h2>

                <p>
                  <CalendarDays />
                  {booking.date} · {booking.time}
                </p>

                <p>
                  <Utensils />
                  {booking.guests} guest(s)
                </p>

                <p>
                  <Phone />
                  {booking.phone}
                </p>
              </div>

              <button
                className="cancel"
                onClick={() => cancelBooking(booking.id)}
              >
                <Trash2 /> Cancel booking
              </button>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

// ================= CONTACT PAGE =================

function Contact() {
  return (
    <main className="page contact-page">
      <div className="page-head">
        <p className="eyebrow">WE'D LOVE TO HEAR FROM YOU</p>
        <h1>Contact Us</h1>
      </div>

      <div className="contact-grid">
        <div className="contact-card">
          <MapPin />
          <h3>Visit Us</h3>
          <p>123 Food Street, Kolkata, India</p>
        </div>

        <div className="contact-card">
          <Clock />
          <h3>Opening Hours</h3>
          <p>Daily · 12:00 PM – 10:00 PM</p>
        </div>

        <div className="contact-card">
          <Phone />
          <h3>Call Us</h3>
          <p>+91 98765 43210</p>
        </div>
      </div>
    </main>
  );
}

// ================= MAIN APP =================

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/success" element={<Success />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}
