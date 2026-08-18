import { useParams, Link, useNavigate } from "react-router-dom";
import { FiUsers, FiDroplet, FiSettings, FiStar, FiCheckCircle, FiHeart } from "react-icons/fi";
import { useCars } from "../../context/CarsContext";
import CarGallery from "../../components/CarDetails/CarGallery";
import CarCard from "../../components/CarCard/CarCard";
import "./CarDetailsPage.css";

const CarDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars, getCarById, wishlist, handleToggleWishlist } = useCars();
  const car = getCarById(id);

  if (!car) {
    return (
      <div className="container text-center py-5">
        <h3>Car not found</h3>
        <p className="text-muted">The car you're looking for doesn't exist or has been removed.</p>
        <button className="btn-primary-custom" onClick={() => navigate("/cars")}>
          Back to Cars
        </button>
      </div>
    );
  }

  const relatedCars = cars.filter((c) => c.category === car.category && c.id !== car.id).slice(0, 3);
  const isWishlisted = wishlist.includes(car.id);

  return (
    <section className="de-details-page">
      <div className="container">
        <nav className="de-breadcrumb mb-4">
          <Link to="/">Home</Link> / <Link to="/cars">Cars</Link> / <span>{car.brand} {car.name}</span>
        </nav>

        <div className="row g-5">
          <div className="col-lg-7">
            <CarGallery images={car.gallery?.length ? car.gallery : [car.image]} alt={`${car.brand} ${car.name}`} />
          </div>

          <div className="col-lg-5">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                <span className={car.availability ? "badge-available" : "badge-unavailable"}>
                  {car.availability ? "Available" : "Currently Booked"}
                </span>
                <h1 className="de-details-title mt-2">{car.brand} {car.name}</h1>
                <p className="text-muted">{car.model} &bull; {car.year}</p>
              </div>
              <button
                className={`de-wishlist-toggle ${isWishlisted ? "active" : ""}`}
                onClick={() => handleToggleWishlist(car.id)}
              >
                <FiHeart fill={isWishlisted ? "#dc3545" : "none"} />
              </button>
            </div>

            <div className="d-flex align-items-center gap-2 mb-3">
              <FiStar fill="#ffc107" color="#ffc107" />
              <strong>{car.rating}</strong>
              <span className="text-muted">/ 5.0 rating</span>
            </div>

            <p className="text-muted">{car.description}</p>

            <div className="row g-3 my-4">
              <div className="col-6 col-md-3">
                <div className="de-spec-box">
                  <FiDroplet />
                  <span>{car.fuel}</span>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="de-spec-box">
                  <FiSettings />
                  <span>{car.transmission}</span>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="de-spec-box">
                  <FiUsers />
                  <span>{car.seatCapacity} Seats</span>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="de-spec-box">
                  <FiCheckCircle />
                  <span>{car.airCondition ? "AC" : "No AC"}</span>
                </div>
              </div>
            </div>

            <h6 className="fw-bold">Features</h6>
            <div className="de-features-list mb-4">
              {car.features.map((f) => (
                <span key={f} className="de-feature-chip">
                  <FiCheckCircle size={13} /> {f}
                </span>
              ))}
            </div>

            <div className="driveease-card p-4 d-flex justify-content-between align-items-center">
              <div>
                <span className="fs-3 fw-bold text-primary-custom">${car.pricePerDay}</span>
                <span className="text-muted"> /day</span>
              </div>
              <Link to={`/booking?carId=${car.id}`}>
                <button className="btn-primary-custom px-4" disabled={!car.availability}>
                  {car.availability ? "Book Now" : "Unavailable"}
                </button>
              </Link>
            </div>
          </div>
        </div>

        {relatedCars.length > 0 && (
          <div className="mt-5 pt-5">
            <h3 className="section-title">Related Cars</h3>
            <div className="row g-4">
              {relatedCars.map((c) => (
                <div className="col-lg-4 col-md-6" key={c.id}>
                  <CarCard car={c} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CarDetailsPage;
