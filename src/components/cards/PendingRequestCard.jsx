import { CheckCircle, XCircle } from "lucide-react";

const PendingRequestCard = ({ id, request, onApprove, onReject }) => {
  return (
    <div className="bg-white border rounded-lg p-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium text-gray-800">{request.clinicName}</h3>
          <p className="text-sm text-gray-600">{request.email}</p>
          <p className="text-xs text-gray-500">
            Requested: {new Date(request.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onApprove(id, request)}
            className="flex items-center space-x-1 px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
          >
            <CheckCircle className="h-4 w-4" />
            <span>Approve</span>
          </button>
          <button
            onClick={() => onReject(id)}
            className="flex items-center space-x-1 px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
          >
            <XCircle className="h-4 w-4" />
            <span>Reject</span>
          </button>
        </div>
      </div>
    </div>
  );
};
export default PendingRequestCard;