import React, { useState } from 'react';

const ResolveRequestModal = ({ request, onSubmit, onClose }) => {
  const [answer, setAnswer] = useState('');
  const [supervisorNotes, setSupervisorNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (answer.trim()) {
      onSubmit(answer, supervisorNotes);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-4">Provide Answer</h2>
          
          <div className="mb-4 p-3 bg-gray-50 rounded">
            <p className="text-sm text-gray-600">Customer: {request.customer_phone}</p>
            <p className="font-medium mt-1">"{request.question}"</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Answer *
              </label>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-3"
                rows="4"
                placeholder="Provide the answer that will be sent to the customer and added to the knowledge base..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Supervisor Notes (Optional)
              </label>
              <textarea
                value={supervisorNotes}
                onChange={(e) => setSupervisorNotes(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-3"
                rows="2"
                placeholder="Internal notes about this question..."
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Send Answer & Update Knowledge
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResolveRequestModal;