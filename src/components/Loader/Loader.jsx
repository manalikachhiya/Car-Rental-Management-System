import "./Loader.css";

// Full page loading spinner shown during initial data "fetch" simulation.
const Loader = () => {
  return (
    <div className="de-loader-wrap">
      <div className="de-loader-spinner" role="status" aria-label="Loading" />
      <p className="mt-3 text-primary-custom fw-semibold">Loading DriveEase...</p>
    </div>
  );
};

export default Loader;
