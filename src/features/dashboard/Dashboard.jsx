import React, { useState } from "react";
import { Container, Button } from "react-bootstrap";
import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../../components/Header/Header";
import DealerTable from "../../components/DealerTable/DealerTable";
import DealerForm from "../../components/DealerForm/DealerForm";
import DealerModal from "../../components/DealerModal/DealerModal";  
import { dealers as initialDealers } from "../dealers/dealerData";

const Dashboard = () => {
  const [dealers, setDealers] = useState(initialDealers);
  const [showForm, setShowForm] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [modalMode, setModalMode] = useState("view");

  const addDealer = (dealer) => {
    setDealers([...dealers, { ...dealer, id: dealers.length + 1, status: "Active" }]);
    setShowForm(false);
  };

  const openModal = (dealer, mode) => {
    setModalData(dealer);
    setModalMode(mode);
  };

  const handleSaveModal = (updatedDealer) => {
    setDealers(dealers.map(d => (d.id === updatedDealer.id ? updatedDealer : d)));
    setModalData(null);
  };

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <div style={{ width: "250px", position: "fixed", top: 0, left: 0, height: "100vh", backgroundColor: "#343a40", overflowY: "auto" }}>
        <Sidebar />
      </div>

      {/* Main section */}
      <div style={{ marginLeft: "250px", width: "100%", height: "100vh", overflowY: "auto", background: "#f6f7fb" }}>
        <Header />

        {/* Content below header */}
        <Container style={{ paddingTop: "100px", paddingBottom: "20px" }}> 
          {/* 👆 paddingTop ensures button/search bar is below fixed header */}

          {/* Add Dealer + Search bar row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
            <Button variant="primary" onClick={() => setShowForm(true)}>Add New Dealer</Button>
            
          </div>

          {/* Dealer Table */}
          <div style={{ position: "relative", zIndex: showForm ? -1 : 0 }}>
            <h3 className="mb-3">Dealer List</h3>
            <DealerTable
              dealers={dealers}
              onView={(dealer) => openModal(dealer, "view")}
              onEdit={(dealer) => openModal(dealer, "edit")}
            />
          </div>

          {/* Dealer Form Overlay */}
          {showForm && <DealerForm addDealer={addDealer} onClose={() => setShowForm(false)} />}

          {/* Dealer Modal */}
          {modalData && (
            <DealerModal
              show={!!modalData}
              dealer={modalData}
              mode={modalMode}
              onClose={() => setModalData(null)}
              onSave={handleSaveModal}
            />
          )}
        </Container>
      </div>
    </div>
  );
};

export default Dashboard;
