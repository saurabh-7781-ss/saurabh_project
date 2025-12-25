import React, { useState } from "react";
import { Table, Badge } from "react-bootstrap";
import SearchBar from "./SearchBar";
import FilterSelect from "./FilterSelect";
import Pagination from "./Pagination";
import DealerModal from "../DealerModal/DealerModal";

const DealerTable = ({ dealers, updateDealer }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [modalData, setModalData] = useState(null);
  const [modalMode, setModalMode] = useState("view"); // 'view' or 'edit'
  const recordsPerPage = 10;

  // FILTER + SEARCH + PAGINATION
  const filtered = dealers
    .filter(d => statusFilter === "All" || d.status === statusFilter)
    .filter(d =>
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const totalPages = Math.ceil(filtered.length / recordsPerPage);
  const start = (currentPage - 1) * recordsPerPage;
  const currentRecords = filtered.slice(start, start + recordsPerPage);

  // Open modal
  const openModal = (dealer, mode = "view") => {
    setModalData(dealer);
    setModalMode(mode);
  };

  return (
    <>
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <SearchBar
          value={searchTerm}
          onChange={v => {
            setSearchTerm(v);
            setCurrentPage(1);
          }}
        />
        <FilterSelect
          value={statusFilter}
          onChange={v => {
            setStatusFilter(v);
            setCurrentPage(1);
          }}
          options={["All", "Active", "Inactive", "Pending"]}
        />
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Dealer Name</th>
            <th>Location</th>
            <th>Contact</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentRecords.map(d => (
            <tr key={d.id}>
              <td>{d.name}</td>
              <td>{d.location}</td>
              <td>{d.contact}</td>
              <td>
                <Badge bg={
                  d.status === "Active" ? "success" :
                  d.status === "Inactive" ? "secondary" :
                  "warning"
                }>
                  {d.status}
                </Badge>
              </td>
              <td>
                <button
                  className="btn btn-sm btn-info me-2"
                  onClick={() => openModal(d, "view")}
                >
                  View
                </button>
                <button
                  className="btn btn-sm btn-warning"
                  onClick={() => openModal(d, "edit")}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPrev={() => setCurrentPage(p => Math.max(p - 1, 1))}
        onNext={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
      />

      {modalData && (
        <DealerModal
          dealer={modalData}
          mode={modalMode}
          onClose={() => setModalData(null)}
          onSave={updateDealer}
        />
      )}
    </>
  );
};

export default DealerTable;
