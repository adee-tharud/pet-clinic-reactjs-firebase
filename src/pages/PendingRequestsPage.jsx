import PendingRequestCard from "../components/cards/PendingRequestCard";

const PendingRequestsPage = ({ pendingRequests, onApprove, onReject }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Pending Clinic Requests</h2>
      <div className="space-y-4">
        {Object.entries(pendingRequests).map(([id, request]) => (
          <PendingRequestCard 
            key={id} 
            id={id} 
            request={request} 
            onApprove={onApprove} 
            onReject={onReject} 
          />
        ))}
        {Object.keys(pendingRequests).length === 0 && (
          <p className="text-gray-500 text-center py-8">No pending requests</p>
        )}
      </div>
    </div>
  );
};
export default PendingRequestsPage;