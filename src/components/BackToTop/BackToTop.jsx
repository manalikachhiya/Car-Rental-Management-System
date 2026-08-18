import { FiArrowUp } from "react-icons/fi";
import useScrollTop from "../../hooks/useScrollTop";

// Floating button that scrolls the page back to top, shown after scrolling down.
const BackToTop = () => {
  const visible = useScrollTop(300);

  if (!visible) return null;

  return (
    <button
      className="back-to-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      <FiArrowUp size={20} />
    </button>
  );
};

export default BackToTop;
