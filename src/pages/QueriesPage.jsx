import QueryCard from "../components/cards/QueryCard";

const QueriesPage = ({ queries, userRole, user, clinics, replyText, setReplyText, onReply }) => {
  const filteredQueries = Object.entries(queries).filter(([id, query]) => {
    if (userRole === 'admin') return true;
    if (userRole === 'clinic') return true;
    return query.userId === user.uid;
  });

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">
        {userRole === 'admin' ? 'All Queries' : userRole === 'clinic' ? 'Answer Queries' : 'My Queries'}
      </h2>
      <div className="space-y-6">
        {filteredQueries.map(([id, query]) => (
          <QueryCard 
            key={id}
            id={id}
            query={query}
            userRole={userRole}
            user={user}
            clinics={clinics}
            replyText={replyText}
            setReplyText={setReplyText}
            onReply={onReply}
          />
        ))}
        {filteredQueries.length === 0 && (
          <p className="text-gray-500 text-center py-8">No queries found</p>
        )}
      </div>
    </div>
  );
};

export default QueriesPage;