import React from "react";
import { Button } from "react-bootstrap";

const Pagination = ({ currentPage, totalPages, onPrev, onNext }) => {
  return (
    <div className="d-flex justify-content-between mt-3">
      <Button variant="outline-primary" disabled={currentPage === 1} onClick={onPrev}>
        ⬅ Prev
      </Button>

      <span className="fw-bold">
        Page {currentPage} of {totalPages}
      </span>

      <Button
        variant="outline-primary"
        disabled={currentPage === totalPages}
        onClick={onNext}
      >
        Next ➡
      </Button>
    </div>
  );
};

export default Pagination;
