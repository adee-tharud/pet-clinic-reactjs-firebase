import { Trash2, Edit3 } from "lucide-react";

const ClinicCard = ({ id, clinic, onEdit, onDelete }) => {
  const handleEdit = () => {
    console.log('Edit clicked for clinic:', id, clinic);
    onEdit(id, clinic);
  };

  const handleDelete = () => {
    console.log('Delete clicked for clinic:', id, clinic);
    onDelete(id, clinic);
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg flex justify-between items-center">
      <div>
        <h4 className="font-medium text-gray-800">{clinic.name}</h4>
        <p className="text-sm text-gray-600">{clinic.email}</p>
        <p className="text-xs text-gray-500">
          Approved: {new Date(clinic.approvedAt).toLocaleDateString()}
        </p>
      </div>
      <div className="flex items-center space-x-3">
        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
          Active
        </span>
        <div className="flex space-x-2">
          <button
            onClick={handleEdit}
            className="flex items-center space-x-1 px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
          >
            <Edit3 className="h-3 w-3" />
            <span>Edit</span>
          </button>
          <button
            onClick={handleDelete}
            className="flex items-center space-x-1 px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700"
          >
            <Trash2 className="h-3 w-3" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClinicCard;