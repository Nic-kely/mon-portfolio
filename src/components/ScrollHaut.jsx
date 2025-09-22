import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollHaut = () => {
  const [visible, setVisible] = useState(false);

  // Afficher le bouton après un scroll de 300px
  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    visible && (
      <button
        className="btn btn-outline-warning position-fixed"
        onClick={scrollToTop}
        style={{
          bottom: "30px",
          right: "30px",
          borderRadius: "50%",
          padding: "10px 14px",
          zIndex: 1000,
        }}
        aria-label="Retour en haut"
      >
        <FaArrowUp />
      </button>
    )
  );
};

export default ScrollHaut;
