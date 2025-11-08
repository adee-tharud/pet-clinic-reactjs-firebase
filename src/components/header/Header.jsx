import { Shield, Stethoscope, User, LogOut } from "lucide-react";


const Header = ({ user, userRole, clinics, onLogout }) => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <Stethoscope className="h-8 w-8 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-800">Pet Clinic Portal</h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {userRole === 'admin' ? (
                <Shield className="h-5 w-5 text-red-600" />
              ) : (
                <User className="h-5 w-5 text-blue-600" />
              )}
              <span className="text-sm text-gray-600">
                {userRole === 'admin' ? 'Admin' : clinics[user.uid]?.name || 'User'}
              </span>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center space-x-1 text-gray-600 hover:text-gray-800"
            >
              <LogOut className="h-4 w-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;