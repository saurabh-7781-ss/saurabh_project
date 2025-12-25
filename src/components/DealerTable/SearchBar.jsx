import React from "react";
import { Form, InputGroup } from "react-bootstrap";

const SearchBar = ({ value, onChange }) => {
  return (
    <div
      style={{
        width: "50%",
        marginLeft: "auto",   // 👈 pushes to right
      }}
    >
      <InputGroup>
        <Form.Control
          placeholder="Search by name or location..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            borderRadius: "6px",
            padding: "10px",
          }}
        />
      </InputGroup>
    </div>
  );
};

export default SearchBar;
