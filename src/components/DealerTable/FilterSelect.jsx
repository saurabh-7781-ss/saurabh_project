import React from "react";
import { Form } from "react-bootstrap";

const FilterSelect = ({ value, onChange, options }) => {
  return (
    <Form.Group className="mb-3">
      <Form.Label>Status:</Form.Label>
      <Form.Select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((opt, idx) => (
          <option key={idx} value={opt}>
            {opt}
          </option>
        ))}
      </Form.Select>
    </Form.Group>
  );
};

export default FilterSelect;
