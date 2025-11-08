const Navigation = ({ userRole, activeTab, setActiveTab, pendingRequestsCount }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm mb-6">
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          {userRole === 'admin' && (
            <>
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'dashboard'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('requests')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'requests'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Pending Requests ({pendingRequestsCount})
              </button>
            </>
          )}
          <button
            onClick={() => setActiveTab('queries')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'queries'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            {userRole === 'admin' ? 'All Queries' : userRole === 'clinic' ? 'Answer Queries' : 'My Queries'}
          </button>
          {userRole !== 'admin' && userRole !== 'clinic' && (
            <button
              onClick={() => setActiveTab('ask')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'ask'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Ask Question
            </button>
          )}
        </nav>
      </div>
    </div>
  );
};

export default Navigation;