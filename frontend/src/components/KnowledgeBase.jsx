import React, { useState, useEffect } from 'react';
import { knowledgeAPI } from '../services/api';

const KnowledgeBase = () => {
  const [entries, setEntries] = useState([]);
  const [newEntry, setNewEntry] = useState({ question: '', answer: '' });

  useEffect(() => {
    loadKnowledgeBase();
  }, []);

  const loadKnowledgeBase = async () => {
    try {
      const response = await knowledgeAPI.getAll();
      setEntries(response.data);
    } catch (error) {
      console.error('Failed to load knowledge base:', error);
    }
  };

  const handleAddEntry = async (e) => {
    e.preventDefault();
    if (!newEntry.question.trim() || !newEntry.answer.trim()) return;

    try {
      await knowledgeAPI.addEntry(newEntry.question, newEntry.answer);
      setNewEntry({ question: '', answer: '' });
      loadKnowledgeBase();
    } catch (error) {
      console.error('Failed to add knowledge entry:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Add New Knowledge</h3>
        <form onSubmit={handleAddEntry} className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700">Question</label>
            <input
              type="text"
              value={newEntry.question}
              onChange={(e) => setNewEntry({ ...newEntry, question: e.target.value })}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              placeholder="What are your hours?"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Answer</label>
            <textarea
              value={newEntry.answer}
              onChange={(e) => setNewEntry({ ...newEntry, answer: e.target.value })}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              rows="3"
              placeholder="We're open from 9AM to 7PM..."
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Add to Knowledge Base
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4">Learned Answers ({entries.length})</h3>
        <div className="space-y-4">
          {entries.map((entry, index) => (
            <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
              <p className="font-medium">{entry.question}</p>
              <p className="text-gray-600 mt-1">{entry.answer}</p>
              <div className="flex justify-between text-sm text-gray-500 mt-2">
                <span>Used {entry.usage_count || 0} times</span>
                <span>Added {new Date(entry.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;