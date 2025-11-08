import LoginForm from '../components/forms/LoginForm';
import RegisterForm from '../components/forms/RegisterForm';

import { Stethoscope } from 'lucide-react';

const AuthPage = ({ onLogin, onRegister }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <Stethoscope className="mx-auto h-12 w-12 text-blue-600 mb-4" />
          <h1 className="text-2xl font-bold text-gray-800">Pet Clinic Portal</h1>
        </div>

        <div className="space-y-6">
          <LoginForm onLogin={onLogin} />
          <RegisterForm onRegister={onRegister} />
        </div>
      </div>
    </div>
  );
};
export default AuthPage;