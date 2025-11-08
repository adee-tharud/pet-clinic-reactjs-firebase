import { Send } from "lucide-react";

const QueryCard = ({ id, query, userRole, user, clinics, replyText, setReplyText, onReply }) => {
  return (
    <div className="bg-white border rounded-lg p-6">
      <div className="mb-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-medium text-gray-800">{query.title}</h3>
            {query.clinicName && (
              <p className="text-xs text-gray-500">Clinic: {query.clinicName}</p>
            )}
          </div>

          <span className={`px-2 py-1 text-xs rounded-full ${
            query.status === 'open' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
          }`}>
            {query.status}
          </span>
        </div>
        <p className="text-sm text-gray-600 mb-2">{query.description}</p>
        <p className="text-sm text-gray-500">Pet Info: {query.petInfo}</p>
        <p className="text-xs text-gray-400">
          By: {query.userEmail} • {new Date(query.createdAt).toLocaleDateString()}
        </p>
      </div>

      {/* Replies */}
      {query.replies && (
        <div className="space-y-3 mb-4">
          {Object.entries(query.replies).map(([replyId, reply]) => (
            <div key={replyId} className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm text-gray-800">{reply.text}</p>
              <p className="text-xs text-gray-500 mt-1">
                By: {reply.clinicName || reply.clinicId || 'Clinic'} • {new Date(reply.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Reply form for clinics: only show to the clinic that the query is assigned to */}
      {userRole === 'clinic' && query.clinicId === user.uid && clinics[user.uid] && (
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Type your reply..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={replyText[id] || ''}
            onChange={(e) => setReplyText({ ...replyText, [id]: e.target.value })}
          />
          <button
            onClick={() => onReply(id)}
            className="flex items-center space-x-1 px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
          >
            <Send className="h-4 w-4" />
            <span>Reply</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default QueryCard;