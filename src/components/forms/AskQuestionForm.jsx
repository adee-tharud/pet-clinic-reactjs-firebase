import { Plus } from "lucide-react";

const AskQuestionForm = ({ newQuery, setNewQuery, onSubmit, clinics }) => {
  const clinicEntries = Object.entries(clinics || {});

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Ask a Question</h2>
      <div className="space-y-4 max-w-2xl">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Choose Clinic</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newQuery.clinicId || ''}
            onChange={(e) => {
              const clinicId = e.target.value;
              setNewQuery({ ...newQuery, clinicId, clinicName: clinics[clinicId]?.name || '' });
            }}
            required
          >
            <option value="">-- Select a clinic --</option>
            {clinicEntries.map(([id, clinic]) => (
              <option key={id} value={id}>{clinic.name || clinic.clinicName || clinic.email || id}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Question Title</label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newQuery.title}
            onChange={(e) => setNewQuery({ ...newQuery, title: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={4}
            value={newQuery.description}
            onChange={(e) => setNewQuery({ ...newQuery, description: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Pet Information</label>
          <input
            type="text"
            placeholder="e.g., Dog, 5 years old, Golden Retriever"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newQuery.petInfo}
            onChange={(e) => setNewQuery({ ...newQuery, petInfo: e.target.value })}
            required
          />
        </div>
        <button
          onClick={() => {
            // Basic client-side validation before calling parent submit
            if (!newQuery.clinicId) {
              alert('Please select a clinic before submitting.');
              return;
            }
            if (!newQuery.title || !newQuery.description) {
              alert('Please fill in the title and description.');
              return;
            }
            onSubmit();
          }}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          <span>Submit Question</span>
        </button>
      </div>
    </div>
  );
};

export default AskQuestionForm;