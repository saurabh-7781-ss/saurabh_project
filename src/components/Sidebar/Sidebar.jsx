import React from "react";
import { Nav } from "react-bootstrap";

const Sidebar = () => {
  return (
    <Nav className="flex-column p-3" style={{ height: "100vh", backgroundColor: "#343a40" }}>
      <h4 style={{ color: "#fff", marginBottom: "20px" }}>Dealer Dashboard</h4>
      <Nav.Link href="#" style={{ color: "#fff", marginBottom: "10px" }}>Home</Nav.Link>
      <Nav.Link href="#" style={{ color: "#fff", marginBottom: "10px" }}>Dealers</Nav.Link>
      <Nav.Link href="#" style={{ color: "#fff", marginBottom: "10px" }}>Profile</Nav.Link>
      <Nav.Link href="#" style={{ color: "#fff" }}>Logout</Nav.Link>
    </Nav>
  );
};

export default Sidebar;
