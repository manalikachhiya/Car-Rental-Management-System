import { Link } from "react-router-dom";
import { FiHeart, FiUsers, FiDroplet, FiStar, FiRepeat } from "react-icons/fi";
import { useCars } from "../../context/CarsContext";
import "./CarCard.css";

// Card used on the Home (featured) and Cars listing pages.
const CarCard = ({ car }) => {
  const { wishlist, compareList, handleToggleWishlist, handleToggleCompare } = useCars();
  const isWishlisted = wishlist.includes(car.id);
  const isCompared = compareList.includes(car.id);

  return (
    <div className="driveease-card car-card h-100 fade-in-up">
      <div className="zoom-img position-relative" style={{ height: 200 }}>
        <img src={car.image} alt={`${car.brand} ${car.name}`} loading="lazy" />
        <span className={`car-badge ${car.availability ? "badge-available" : "badge-unavailable"}`}>
          {car.availability ? "Available" : "Booked"}
        </span>
        <button
          className={`car-wishlist-btn ${isWishlisted ? "active" : ""}`}
          onClick={() => handleToggleWishlist(car.id)}
          aria-label="Toggle wishlist"
        >
          <FiHeart fill={isWishlisted ? "#dc3545" : "none"} />
        </button>
      </div>

      <div className="p-3">
        <div className="d-flex justify-content-between align-items-start mb-1">
          <div>
            <h5 className="mb-0">{car.brand} {car.name}</h5>
            <span className="text-muted small">{car.category}</span>
          </div>
          <div className="car-rating">
            <FiStar fill="#ffc107" color="#ffc107" size={14} /> {car.rating}
          </div>
        </div>

        <div className="d-flex gap-3 text-muted small my-3">
          <span className="d-flex align-items-center gap-1"><FiDroplet size={14} /> {car.fuel}</span>
          <span className="d-flex align-items-center gap-1"><FiUsers size={14} /> {car.seatCapacity} Seats</span>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <span className="fw-bold fs-5 text-primary-custom">${car.pricePerDay}</span>
            <span className="text-muted small"> /day</span>
          </div>
          <button
            className={`compare-btn ${isCompared ? "active" : ""}`}
            onClick={() => handleToggleCompare(car.id)}
            title="Add to compare"
          >
            <FiRepeat size={14} /> {isCompared ? "Added" : "Compare"}
          </button>
        </div>

        <div className="d-flex gap-2">
          <Link to={`/cars/${car.id}`} className="flex-fill">
            <button className="btn-outline-dark-custom w-100">View Details</button>
          </Link>
          <Link to={`/booking?carId=${car.id}`} className="flex-fill">
            <button className="btn-primary-custom w-100" disabled={!car.availability}>
              Book Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
