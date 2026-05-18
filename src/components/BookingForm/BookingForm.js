import { useState } from "react";
import "./BookingForm.css";

function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    guests: 1,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (formData.guests < 1 || formData.guests > 10) {
      newErrors.guests = "Guests must be between 1 and 10";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Booking Submitted!");
    }
  };

  return (
    <section className="booking-container">
      <form onSubmit={handleSubmit}>
        <h2>Book a Table</h2>

        <label htmlFor="name">Full Name</label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <label htmlFor="date">Choose Date</label>
        <input
          id="date"
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />
        {errors.date && <p className="error">{errors.date}</p>}

        <label htmlFor="guests">Guests</label>
        <input
          id="guests"
          type="number"
          min="1"
          max="10"
          name="guests"
          value={formData.guests}
          onChange={handleChange}
        />
        {errors.guests && <p className="error">{errors.guests}</p>}

        <button type="submit">Reserve Table</button>
      </form>
    </section>
  );
}

export default BookingForm;