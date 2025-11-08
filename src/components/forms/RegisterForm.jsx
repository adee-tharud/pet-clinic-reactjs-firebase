import { useState } from 'react';

const RegisterForm = ({ onRegister }) => {
  const [registerData, setRegisterData] = useState({
    email: '',
    password: '',
    role: 'clinic', // default role
    clinicName: ''
  });

  const handleSubmit = () => {
    onRegister(registerData);
  };

  return (
    <div className="border-t pt-6">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Register
      </h2>
      <div className="space-y-4">
        {/* Role selector */}
        <select
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={registerData.role}
          onChange={(e) => setRegisterData({ ...registerData, role: e.target.value })}
        >
          <option value="user">User</option>
          <option value="clinic">Clinic</option>
        </select>

        {/* Clinic name input - only show for clinic role */}
        {registerData.role === 'clinic' && (
          <input
            type="text"
            placeholder="Clinic Name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={registerData.clinicName}
            onChange={(e) =>
              setRegisterData({ ...registerData, clinicName: e.target.value })
            }
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={registerData.email}
          onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={registerData.password}
          onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
          required
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition-colors"
        >
          Register {registerData.role === 'clinic' ? 'Clinic' : 'User'}
        </button>
      </div>
    </div>
  );
};

export default RegisterForm;