import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useCars } from "../../context/CarsContext";
import { validateBookingForm } from "../../utils/validators";
import { saveBooking } from "../../utils/localStorage";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";
import "./BookingForm.css";

const PICKUP_LOCATIONS = ["Mumbai Airport", "Delhi Airport", "Bengaluru City Center", "Pune Downtown", "Goa Beach Office"];

// Full booking form with validation and success modal, used on the Booking page.
const BookingForm = () => {
  const { cars, getCarById } = useCars();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const buildInitialForm = () => ({
    fullName: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    carId: "",
    pickupDate: "",
    returnDate: "",
    pickupTime: "",
    dropTime: "",
    driverRequired: false,
    pickupLocation: "",
    specialRequest: "",
    acceptTerms: false,
  });

  const [form, setForm] = useState(buildInitialForm);
  const [errors, setErrors] = useState({});
  const [successBooking, setSuccessBooking] = useState(null);

  useEffect(() => {
    const carIdFromQuery = searchParams.get("carId");
    if (carIdFromQuery) {
      setForm((prev) => ({ ...prev, carId: carIdFromQuery }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      showToast("Please fix the errors in the form", "error");
      return;
    }

    const selectedCar = getCarById(form.carId);
    const booking = saveBooking({
      ...form,
      carName: selectedCar ? `${selectedCar.brand} ${selectedCar.name}` : "Unknown Car",
      pricePerDay: selectedCar?.pricePerDay || 0,
    });

    setSuccessBooking(booking);
    setForm(buildInitialForm());
  };

  const closeModal = () => {
    setSuccessBooking(null);
    navigate("/booking-history");
  };

  return (
    <div className="driveease-card p-4 p-md-5">
      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-4">
          <div className="col-md-6">
            <label>Full Name *</label>
            <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="John Doe" />
            {errors.fullName && <span className="de-error">{errors.fullName}</span>}
          </div>

          <div className="col-md-6">
            <label>Email Address *</label>
            <input name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" />
            {errors.email && <span className="de-error">{errors.email}</span>}
          </div>

          <div className="col-md-6">
            <label>Phone Number *</label>
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
            {errors.phone && <span className="de-error">{errors.phone}</span>}
          </div>

          <div className="col-md-6">
            <label>Address *</label>
            <input name="address" value={form.address} onChange={handleChange} placeholder="Your address" />
            {errors.address && <span className="de-error">{errors.address}</span>}
          </div>

          <div className="col-md-6">
            <label>Select Car *</label>
            <select name="carId" value={form.carId} onChange={handleChange}>
              <option value="">Choose a car</option>
              {cars.map((c) => (
                <option key={c.id} value={c.id} disabled={!c.availability}>
                  {c.brand} {c.name} — ${c.pricePerDay}/day {!c.availability ? "(Unavailable)" : ""}
                </option>
              ))}
            </select>
            {errors.carId && <span className="de-error">{errors.carId}</span>}
          </div>

          <div className="col-md-6">
            <label>Pickup Location *</label>
            <select name="pickupLocation" value={form.pickupLocation} onChange={handleChange}>
              <option value="">Choose location</option>
              {PICKUP_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
            {errors.pickupLocation && <span className="de-error">{errors.pickupLocation}</span>}
          </div>

          <div className="col-md-6">
            <label>Pickup Date *</label>
            <input type="date" name="pickupDate" value={form.pickupDate} onChange={handleChange} />
            {errors.pickupDate && <span className="de-error">{errors.pickupDate}</span>}
          </div>

          <div className="col-md-6">
            <label>Return Date *</label>
            <input type="date" name="returnDate" value={form.returnDate} onChange={handleChange} />
            {errors.returnDate && <span className="de-error">{errors.returnDate}</span>}
          </div>

          <div className="col-md-6">
            <label>Pickup Time *</label>
            <input type="time" name="pickupTime" value={form.pickupTime} onChange={handleChange} />
            {errors.pickupTime && <span className="de-error">{errors.pickupTime}</span>}
          </div>

          <div className="col-md-6">
            <label>Drop Time *</label>
            <input type="time" name="dropTime" value={form.dropTime} onChange={handleChange} />
            {errors.dropTime && <span className="de-error">{errors.dropTime}</span>}
          </div>

          <div className="col-md-6 d-flex align-items-center">
            <label className="d-flex align-items-center gap-2 mb-0 mt-4">
              <input
                type="checkbox"
                name="driverRequired"
                checked={form.driverRequired}
                onChange={handleChange}
              />
              Driver Required
            </label>
          </div>

          <div className="col-12">
            <label>Special Request</label>
            <textarea
              name="specialRequest"
              value={form.specialRequest}
              onChange={handleChange}
              rows="3"
              placeholder="Any special requirements? (optional)"
            />
          </div>

          <div className="col-12">
            <label className="d-flex align-items-center gap-2 mb-0">
              <input
                type="checkbox"
                name="acceptTerms"
                checked={form.acceptTerms}
                onChange={handleChange}
              />
              I accept the Terms &amp; Conditions and Privacy Policy *
            </label>
            {errors.acceptTerms && <span className="de-error">{errors.acceptTerms}</span>}
          </div>

          <div className="col-12">
            <button type="submit" className="btn-primary-custom w-100 py-3 fs-6">
              Confirm Booking
            </button>
          </div>
        </div>
      </form>

      {successBooking && (
        <div className="de-modal-overlay">
          <div className="de-modal driveease-card p-4 text-center">
            <div className="de-success-icon">✓</div>
            <h4 className="mt-3">Booking Confirmed!</h4>
            <p className="text-muted">
              Your booking ID is <strong>{successBooking.bookingId}</strong>. A confirmation has
              been saved to your booking history.
            </p>
            <button className="btn-primary-custom mt-2" onClick={closeModal}>
              View Booking History
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
