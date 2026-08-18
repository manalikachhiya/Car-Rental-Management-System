import BookingForm from "../../components/BookingForm/BookingForm";
import "./Booking.css";

const Booking = () => {
  return (
    <section className="de-booking-page">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Book Your Car</h2>
          <p className="section-subtitle mb-0">Fill in your details below and we'll take care of the rest</p>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
