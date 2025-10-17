import React, { useState, useEffect } from 'react';
import RequestCard from '../components/RequestCard';
import ResolveRequestModal from '../components/ResolveRequestModal';
import { requestsAPI, callAPI } from '../services/api';

const Dashboard = () => {
  const [requests, setRequests] = useState([]);
  const [pendingRequests, setPendingRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [activeTab, setActiveTab] = useState('pending');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadRequests();
    const interval = setInterval(loadRequests, 10000);
    return () => clearInterval(interval);
  }, [activeTab]);

  const loadRequests = async () => {
    try {
      const status = activeTab === 'all' ? null : activeTab;
      const response = await requestsAPI.getAll(status);
      setRequests(response.data);

      if (activeTab === 'pending') {
        const pendingResponse = await requestsAPI.getPending();
        setPendingRequests(pendingResponse.data);
      }
    } catch (error) {
      console.error('Failed to load requests:', error);
    }
  };

  const handleResolveClick = (requestId) => {
    const request = requests.find(r => r.id === requestId);
    setSelectedRequest(request);
    setIsModalOpen(true);
  };

  const handleResolveSubmit = async (answer, notes) => {
    try {
      await requestsAPI.update(selectedRequest.id, {
        answer,
        supervisor_notes: notes
      });
      setIsModalOpen(false);
      setSelectedRequest(null);
      loadRequests();
    } catch (error) {
      console.error('Failed to resolve request:', error);
    }
  };

  const simulateCall = async (scenario) => {
    try {
      await callAPI.simulateCall(scenario);
      loadRequests();
    } catch (error) {
      console.error('Failed to simulate call:', error);
    }
  };

  const displayRequests = activeTab === 'pending' ? pendingRequests : requests;

  return (
    <div className="space-y-6">
      {/* Simulation Controls */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-3">Simulate Calls</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => simulateCall('known_question')}
            className="px-3 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700"
          >
            Known Question
          </button>
          <button
            onClick={() => simulateCall('unknown_question')}
            className="px-3 py-2 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700"
          >
            Unknown Question
          </button>
          <button
            onClick={() => simulateCall('emergency')}
            className="px-3 py-2 bg-red-600 text-white rounded text-sm hover:bg-red-700"
          >
            Emergency Case
          </button>
        </div>
      </div>

      {/* Requests Dashboard */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b">
          <nav className="flex -mb-px">
            {['pending', 'all', 'resolved', 'unresolved'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm capitalize ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab} {tab === 'pending' && pendingRequests.length > 0 && (
                  <span className="ml-1 bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs">
                    {pendingRequests.length}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {displayRequests.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              No {activeTab} requests found
            </div>
          ) : (
            <div className="space-y-4">
              {displayRequests.map((request) => (
                <RequestCard
                  key={request.id}
                  request={request}
                  onResolve={handleResolveClick}
                  showActions={activeTab === 'pending'}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Resolve Modal */}
      {isModalOpen && selectedRequest && (
        <ResolveRequestModal
          request={selectedRequest}
          onSubmit={handleResolveSubmit}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedRequest(null);
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;