import { useMemo, useState } from "react";
import { useCars } from "../../context/CarsContext";
import SearchBar from "../../components/SearchBar/SearchBar";
import FilterBar from "../../components/FilterBar/FilterBar";
import CarCard from "../../components/CarCard/CarCard";
import { FiFilter } from "react-icons/fi";
import "./Cars.css";

const DEFAULT_FILTERS = {
  category: "All",
  maxPrice: 700,
  fuel: "All",
  transmission: "All",
  seats: "All",
  minRating: 0,
  onlyAvailable: false,
  sort: "default",
};

const Cars = () => {
  const { cars } = useCars();
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredCars = useMemo(() => {
    let result = cars.filter((car) => {
      const q = search.toLowerCase();
      const matchesSearch =
        car.name.toLowerCase().includes(q) ||
        car.brand.toLowerCase().includes(q) ||
        car.model.toLowerCase().includes(q);

      const matchesCategory = filters.category === "All" || car.category === filters.category;
      const matchesFuel = filters.fuel === "All" || car.fuel === filters.fuel;
      const matchesTransmission = filters.transmission === "All" || car.transmission === filters.transmission;
      const matchesSeats = filters.seats === "All" || String(car.seatCapacity) === filters.seats;
      const matchesPrice = car.pricePerDay <= filters.maxPrice;
      const matchesRating = car.rating >= filters.minRating;
      const matchesAvailability = !filters.onlyAvailable || car.availability;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesFuel &&
        matchesTransmission &&
        matchesSeats &&
        matchesPrice &&
        matchesRating &&
        matchesAvailability
      );
    });

    switch (filters.sort) {
      case "price-asc":
        result = [...result].sort((a, b) => a.pricePerDay - b.pricePerDay);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.pricePerDay - a.pricePerDay);
        break;
      case "newest":
        result = [...result].sort((a, b) => b.year - a.year);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return result;
  }, [cars, search, filters]);

  return (
    <section className="de-cars-page">
      <div className="container">
        <div className="text-center mb-4">
          <h2 className="section-title">Explore Our Fleet</h2>
          <p className="section-subtitle mb-0">{cars.length} premium vehicles ready for your next journey</p>
        </div>

        <div className="row mb-4 g-3 align-items-center">
          <div className="col-lg-9">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <div className="col-lg-3 d-lg-none">
            <button
              className="btn-outline-dark-custom w-100 d-flex align-items-center justify-content-center gap-2"
              onClick={() => setShowMobileFilters((s) => !s)}
            >
              <FiFilter /> {showMobileFilters ? "Hide Filters" : "Show Filters"}
            </button>
          </div>
        </div>

        <div className="row g-4">
          <div className={`col-lg-3 ${showMobileFilters ? "d-block" : "d-none"} d-lg-block`}>
            <FilterBar filters={filters} setFilters={setFilters} onReset={() => setFilters(DEFAULT_FILTERS)} />
          </div>

          <div className="col-lg-9">
            {filteredCars.length === 0 ? (
              <div className="text-center py-5">
                <h5>No cars match your filters</h5>
                <p className="text-muted">Try adjusting your search or filters.</p>
              </div>
            ) : (
              <div className="row g-4">
                {filteredCars.map((car) => (
                  <div className="col-lg-4 col-md-6" key={car.id}>
                    <CarCard car={car} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cars;
