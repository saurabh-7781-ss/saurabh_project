import React from "react";
import { Navbar, Container } from "react-bootstrap";

const Header = () => {
  return (
    <Navbar
      expand="lg"
      className="shadow-lg"
      style={{
        position: "fixed",
        top: 0,
        left: "250px", // sidebar width ke saath start
        width: "calc(100% - 250px)", // sidebar ke baad full width
        zIndex: 999,
        background: "rgba(34, 51, 84, 0.85)", // GLASS LOOK
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        padding: "1rem 2rem",
      }}
    >
      <Container fluid className="d-flex justify-content-center">
        <Navbar.Brand
          className="text-white fw-bold fs-3 text-center"
          style={{
            letterSpacing: "1px",
            textShadow: "0 2px 6px rgba(0,0,0,0.4)"
          }}
        >
          Smart Dashboard for Dealer Management
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default Header;
