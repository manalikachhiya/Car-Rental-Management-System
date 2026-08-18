import { useState } from "react";
import { Link } from "react-router-dom";
import { FiTrash2, FiEye, FiX } from "react-icons/fi";
import { getBookings, deleteBooking } from "../../utils/localStorage";
import { useToast } from "../../context/ToastContext";
import SearchBar from "../../components/SearchBar/SearchBar";
import "./BookingHistory.css";

const BookingHistory = () => {
  const [bookings, setBookings] = useState(getBookings());
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const { showToast } = useToast();

  const handleDelete = (bookingId) => {
    const updated = deleteBooking(bookingId);
    setBookings(updated);
    showToast("Booking deleted successfully", "info");
    if (selected?.bookingId === bookingId) setSelected(null);
  };

  const filtered = bookings.filter((b) => {
    const q = search.toLowerCase();
    return (
      b.bookingId.toLowerCase().includes(q) ||
      b.carName?.toLowerCase().includes(q) ||
      b.fullName?.toLowerCase().includes(q)
    );
  });

  return (
    <section className="de-history-page">
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="section-title">Your Booking History</h2>
          <p className="section-subtitle mb-0">All bookings made on this device, stored locally in your browser</p>
        </div>

        <div className="row justify-content-center mb-4">
          <div className="col-lg-6">
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-5">
            <h5>No bookings found</h5>
            <p className="text-muted mb-4">You haven't made any bookings yet.</p>
            <Link to="/booking">
              <button className="btn-primary-custom">Book a Car</button>
            </Link>
          </div>
        ) : (
          <div className="table-responsive driveease-card p-3">
            <table className="table de-booking-table align-middle mb-0">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Car</th>
                  <th>Customer</th>
                  <th>Pickup</th>
                  <th>Return</th>
                  <th>Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => (
                  <tr key={b.bookingId}>
                    <td className="fw-semibold">{b.bookingId}</td>
                    <td>{b.carName}</td>
                    <td>{b.fullName}</td>
                    <td>{b.pickupDate}</td>
                    <td>{b.returnDate}</td>
                    <td>
                      <span className="badge-available">{b.status}</span>
                    </td>
                    <td className="text-end">
                      <button className="de-icon-btn" onClick={() => setSelected(b)} aria-label="View details">
                        <FiEye />
                      </button>
                      <button
                        className="de-icon-btn de-icon-btn-danger"
                        onClick={() => handleDelete(b.bookingId)}
                        aria-label="Delete booking"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selected && (
        <div className="de-modal-overlay" onClick={() => setSelected(null)}>
          <div className="de-modal driveease-card p-4" onClick={(e) => e.stopPropagation()}>
            <div className="d-flex justify-content-between align-items-start mb-3">
              <h5 className="mb-0">Booking Details</h5>
              <button className="de-icon-btn" onClick={() => setSelected(null)}>
                <FiX />
              </button>
            </div>
            <ul className="de-detail-list">
              <li><strong>Booking ID:</strong> {selected.bookingId}</li>
              <li><strong>Car:</strong> {selected.carName}</li>
              <li><strong>Customer:</strong> {selected.fullName}</li>
              <li><strong>Email:</strong> {selected.email}</li>
              <li><strong>Phone:</strong> {selected.phone}</li>
              <li><strong>Pickup Location:</strong> {selected.pickupLocation}</li>
              <li><strong>Pickup:</strong> {selected.pickupDate} at {selected.pickupTime}</li>
              <li><strong>Return:</strong> {selected.returnDate} at {selected.dropTime}</li>
              <li><strong>Driver Required:</strong> {selected.driverRequired ? "Yes" : "No"}</li>
              <li><strong>Price/Day:</strong> ${selected.pricePerDay}</li>
              {selected.specialRequest && <li><strong>Special Request:</strong> {selected.specialRequest}</li>}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};

export default BookingHistory;
