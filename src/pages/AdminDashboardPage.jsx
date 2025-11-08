import { useState } from "react";
import { ref, update, remove } from 'firebase/database';
import { database } from "../firebase/config";

import StatsCard from "../components/cards/StatsCard";
import ClinicCard from "../components/cards/ClinicCard";
import EditClinicModal from "../components/models/EditClinicModal";
import DeleteConfirmModal from "../components/models/DeleteConfirmModal";

const AdminDashboardPage = ({ clinics, pendingRequests, queries, onEditClinic, onDeleteClinic }) => {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [selectedClinicId, setSelectedClinicId] = useState(null);

  // Handle edit clinic - this function will be called by ClinicCard
  const handleEditClinic = (clinicId, clinic) => {
    console.log('handleEditClinic called:', clinicId, clinic);
    setSelectedClinic(clinic);
    setSelectedClinicId(clinicId);
    setEditModalOpen(true);
  };

  // Handle delete clinic - this function will be called by ClinicCard
  const handleDeleteClinic = (clinicId, clinic) => {
    console.log('handleDeleteClinic called:', clinicId, clinic);
    setSelectedClinic(clinic);
    setSelectedClinicId(clinicId);
    setDeleteModalOpen(true);
  };

  const saveClinicChanges = async (editData) => {
    try {
      await update(ref(database, `clinics/${selectedClinicId}`), {
        name: editData.name,
        email: editData.email,
        approved: true,
        approvedAt: clinics[selectedClinicId].approvedAt,
        updatedAt: new Date().toISOString()
      });
      setEditModalOpen(false);
      setSelectedClinic(null);
      setSelectedClinicId(null);
      alert('Clinic updated successfully!');
    } catch (error) {
      alert('Error updating clinic: ' + error.message);
    }
  };

  const confirmDeleteClinic = async () => {
    try {
      await remove(ref(database, `clinics/${selectedClinicId}`));
      setDeleteModalOpen(false);
      setSelectedClinic(null);
      setSelectedClinicId(null);
      alert('Clinic deleted successfully!');
    } catch (error) {
      alert('Error deleting clinic: ' + error.message);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard 
          title="Total Clinics" 
          value={Object.keys(clinics).length} 
          bgColor="bg-blue-50" 
          textColor="text-blue-600" 
        />
        <StatsCard 
          title="Pending Requests" 
          value={Object.keys(pendingRequests).length} 
          bgColor="bg-yellow-50" 
          textColor="text-yellow-600" 
        />
        <StatsCard 
          title="Total Queries" 
          value={Object.keys(queries).length} 
          bgColor="bg-green-50" 
          textColor="text-green-600" 
        />
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-800 mb-4">Registered Clinics</h3>
        
        <div className="space-y-3">
          {Object.entries(clinics).map(([id, clinic]) => (
            <ClinicCard 
              key={id} 
              id={id}
              clinic={clinic} 
              onEdit={handleEditClinic}
              onDelete={handleDeleteClinic}
            />
          ))}
          {Object.keys(clinics).length === 0 && (
            <p className="text-gray-500 text-center py-8">No clinics registered yet</p>
          )}
        </div>
      </div>

      {/* Edit Clinic Modal */}
      <EditClinicModal
        clinic={selectedClinic}
        isOpen={editModalOpen}
        onClose={() => {
          setEditModalOpen(false);
          setSelectedClinic(null);
          setSelectedClinicId(null);
        }}
        onSave={saveClinicChanges}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        clinic={selectedClinic}
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setSelectedClinic(null);
          setSelectedClinicId(null);
        }}
        onConfirm={confirmDeleteClinic}
      />
    </div>
  );
};

export default AdminDashboardPage;