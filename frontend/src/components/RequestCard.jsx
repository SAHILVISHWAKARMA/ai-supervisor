import React from 'react';
import { formatDistanceToNow } from 'date-fns';

const RequestCard = ({ request, onResolve, showActions = true }) => {
  const isExpired = request.is_expired;
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    resolved: 'bg-green-100 text-green-800',
    unresolved: 'bg-red-100 text-red-800',
  };

  return (
    <div className={`border rounded-lg p-4 mb-4 ${isExpired ? 'opacity-60' : ''}`}>
      <div className="flex justify-between items-start mb-2">
        <div>
          <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[request.status]}`}>
            {request.status.toUpperCase()}
          </span>
          {isExpired && request.status === 'pending' && (
            <span className="ml-2 px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs">
              EXPIRED
            </span>
          )}
        </div>
        <span className="text-sm text-gray-500">
          {formatDistanceToNow(new Date(request.created_at))} ago
        </span>
      </div>
      
      <div className="mb-3">
        <p className="text-sm text-gray-600">From: {request.customer_phone}</p>
        <p className="font-medium mt-1">"{request.question}"</p>
      </div>

      {request.answer && (
        <div className="bg-blue-50 p-3 rounded mb-3">
          <p className="text-sm font-medium text-blue-800">Answer:</p>
          <p className="text-blue-700">{request.answer}</p>
          {request.supervisor_notes && (
            <p className="text-sm text-blue-600 mt-1">
              <strong>Notes:</strong> {request.supervisor_notes}
            </p>
          )}
        </div>
      )}

      {showActions && request.status === 'pending' && !isExpired && (
        <div className="flex space-x-2">
          <button
            onClick={() => onResolve(request.id)}
            className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
          >
            Provide Answer
          </button>
        </div>
      )}
    </div>
  );
};

export default RequestCard;