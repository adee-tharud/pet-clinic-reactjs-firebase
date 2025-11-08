import { useState, useEffect } from 'react';

import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { ref, push, onValue, update, remove, set } from 'firebase/database';
import { auth, database } from './firebase/config'; 
import Header from './components/header/Header';
import Navigation from './components/header/Navigation';
import AuthPage from './pages/AuthPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import PendingRequestsPage from './pages/PendingRequestsPage';
import QueriesPage from './pages/QueriesPage';
import AskQuestionForm from './components/forms/AskQuestionForm';


function App() {

 const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Data states
  const [clinics, setClinics] = useState({});
  const [pendingRequests, setPendingRequests] = useState({});
  const [queries, setQueries] = useState({});

  // Form states
  const [newQuery, setNewQuery] = useState({ title: '', description: '', petInfo: '', clinicId: '', clinicName: '' });
  const [replyText, setReplyText] = useState({});

  // Modal states
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [selectedClinicId, setSelectedClinicId] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        // Get user role from database
        const userRef = ref(database, `users/${user.uid}`);
        onValue(userRef, (snapshot) => {
          const userData = snapshot.val();
          setUserRole(userData?.role || 'user');
        });
      } else {
        setUser(null);
        setUserRole(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      // Listen to clinics
      const clinicsRef = ref(database, 'clinics');
      onValue(clinicsRef, (snapshot) => {
        setClinics(snapshot.val() || {});
      });

      // Listen to pending requests (admin only)
      if (userRole === 'admin') {
        const requestsRef = ref(database, 'pendingRequests');
        onValue(requestsRef, (snapshot) => {
          setPendingRequests(snapshot.val() || {});
        });
      }

      // Listen to queries
      const queriesRef = ref(database, 'queries');
      onValue(queriesRef, (snapshot) => {
        setQueries(snapshot.val() || {});
      });
    }
  }, [user, userRole]);

  // Auth functions
  const handleLogin = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      alert('Login failed: ' + error.message);
    }
  };

  const handleRegister = async (registerData) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, registerData.email, registerData.password);
      const user = userCredential.user;
      
      // Store user data in database
      await set(ref(database, `users/${user.uid}`), {
        email: registerData.email,
        role: registerData.role,
        clinicName: registerData.clinicName
      });

      // If clinic, create pending request
      if (registerData.role === 'clinic') {
        await push(ref(database, 'pendingRequests'), {
          userId: user.uid,
          email: registerData.email,
          clinicName: registerData.clinicName,
          status: 'pending',
          createdAt: new Date().toISOString()
        });
      }
    } catch (error) {
      alert('Registration failed: ' + error.message);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      alert('Logout failed: ' + error.message);
    }
  };

  // Admin functions
  const approveClinic = async (requestId, requestData) => {
    try {
      // Add to clinics
      await set(ref(database, `clinics/${requestData.userId}`), {
        name: requestData.clinicName,
        email: requestData.email,
        approved: true,
        approvedAt: new Date().toISOString()
      });

      // Remove from pending requests
      await remove(ref(database, `pendingRequests/${requestId}`));
      
      alert('Clinic approved successfully!');
    } catch (error) {
      alert('Error approving clinic: ' + error.message);
    }
  };

  const rejectClinic = async (requestId) => {
    try {
      await remove(ref(database, `pendingRequests/${requestId}`));
      alert('Clinic request rejected.');
    } catch (error) {
      alert('Error rejecting clinic: ' + error.message);
    }
  };

  // Query functions
  const submitQuery = async () => {
    try {
      if (!newQuery.clinicId) {
        alert('Please select a clinic before submitting your query.');
        return;
      }

      await push(ref(database, 'queries'), {
        title: newQuery.title,
        description: newQuery.description,
        petInfo: newQuery.petInfo,
        userId: user.uid,
        userEmail: user.email,
        status: 'open',
        clinicId: newQuery.clinicId,
        clinicName: newQuery.clinicName || clinics[newQuery.clinicId]?.name || '',
        createdAt: new Date().toISOString(),
        replies: {}
      });

      setNewQuery({ title: '', description: '', petInfo: '', clinicId: '', clinicName: '' });
      alert('Query submitted successfully!');
    } catch (error) {
      alert('Error submitting query: ' + error.message);
    }
  };

  const replyToQuery = async (queryId) => {
    try {
      const replyRef = push(ref(database, `queries/${queryId}/replies`));
      await set(replyRef, {
        text: replyText[queryId],
        clinicId: user.uid,
        clinicName: clinics[user.uid]?.name || user.email,
        createdAt: new Date().toISOString()
      });
      setReplyText({ ...replyText, [queryId]: '' });
      alert('Reply sent successfully!');
    } catch (error) {
      alert('Error sending reply: ' + error.message);
    }
  };

  // Clinic management functions
  const handleEditClinic = (clinicId, clinic) => {
    console.log('handleEditClinic called:', clinicId, clinic);
    setSelectedClinic(clinic);
    setSelectedClinicId(clinicId);
    setEditModalOpen(true);
  };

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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage onLogin={handleLogin} onRegister={handleRegister} />;
  }

  // Filter queries depending on role so users/clinics don't see everything
  const queriesToShow = (() => {
    const out = {};
    const entries = Object.entries(queries || {});

    if (userRole === 'admin') {
      // admin sees everything
      entries.forEach(([id, q]) => out[id] = q);
      return out;
    }

    if (userRole === 'clinic') {
      // clinics see only queries assigned to them
      entries.forEach(([id, q]) => {
        if (q?.clinicId === user.uid) out[id] = q;
      });
      return out;
    }

    // normal users see only their own queries
    entries.forEach(([id, q]) => {
      if (q?.userId === user.uid) out[id] = q;
    });
    return out;
  })();

  return (
    
    <div className="min-h-screen bg-gray-50">
      <Header 
        user={user} 
        userRole={userRole} 
        clinics={clinics} 
        onLogout={handleLogout} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Navigation 
          userRole={userRole}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          pendingRequestsCount={Object.keys(pendingRequests).length}
        />

        <div className="p-6">
          {/* Render pages based on active tab */}
          {userRole === 'admin' && activeTab === 'dashboard' && (
            <AdminDashboardPage 
              clinics={clinics}
              pendingRequests={pendingRequests}
              queries={queries}
              onEditClinic={handleEditClinic}
              onDeleteClinic={handleDeleteClinic}
            />
          )}

          {userRole === 'admin' && activeTab === 'requests' && (
            <PendingRequestsPage 
              pendingRequests={pendingRequests}
              onApprove={approveClinic}
              onReject={rejectClinic}
            />
          )}

          {activeTab === 'queries' && (
            <QueriesPage 
              queries={queriesToShow}
              userRole={userRole}
              user={user}
              clinics={clinics}
              replyText={replyText}
              setReplyText={setReplyText}
              onReply={replyToQuery}
            />
          )}

          {activeTab === 'ask' && userRole !== 'admin' && userRole !== 'clinic' && (
            <AskQuestionForm 
              newQuery={newQuery}
              setNewQuery={setNewQuery}
              onSubmit={submitQuery}
              clinics={clinics}
            />
          )}
        </div>
      </div>
    </div>
  );
}


export default App;
