const { v4: uuidv4 } = require('uuid');

class HelpRequest {
  constructor(customerPhone, question) {
    this.id = uuidv4();
    this.customerPhone = customerPhone;
    this.question = question;
    this.createdAt = new Date();
    this.updatedAt = new Date();
    this.status = 'pending';
    this.answer = null;
    this.supervisorNotes = null;
    this.timeoutMinutes = 30;
  }

  toJSON() {
    return {
      id: this.id,
      customer_phone: this.customerPhone,
      question: this.question,
      created_at: this.createdAt.toISOString(),
      updated_at: this.updatedAt.toISOString(),
      status: this.status,
      answer: this.answer,
      supervisor_notes: this.supervisorNotes,
      is_expired: this.isExpired()
    };
  }

  isExpired() {
    const expiryTime = new Date(this.createdAt.getTime() + this.timeoutMinutes * 60000);
    return new Date() > expiryTime;
  }

  markResolved(answer, supervisorNotes = null) {
    this.status = 'resolved';
    this.answer = answer;
    this.supervisorNotes = supervisorNotes;
    this.updatedAt = new Date();
  }

  markUnresolved() {
    this.status = 'unresolved';
    this.updatedAt = new Date();
  }
}

class KnowledgeBase {
  constructor() {
    this.entries = new Map();
  }

  addEntry(question, answer) {
    const key = this.normalizeQuestion(question);
    const existing = this.entries.get(key);
    this.entries.set(key, {
      question,
      answer,
      created_at: new Date().toISOString(),
      usage_count: existing ? existing.usage_count + 1 : 1
    });
  }

  getAnswer(question) {
    const key = this.normalizeQuestion(question);
    const entry = this.entries.get(key);
    if (entry) {
      entry.usage_count++;
      return entry.answer;
    }
    return null;
  }

  getAllEntries() {
    return Array.from(this.entries.values());
  }

  normalizeQuestion(question) {
    return question.toLowerCase().trim().replace(/\?/g, '').replace(/\s+/g, ' ');
  }
}

// In-memory database for demo
class Database {
  constructor() {
    this.helpRequests = new Map();
    this.knowledgeBase = new KnowledgeBase();
  }

  createHelpRequest(customerPhone, question) {
    const request = new HelpRequest(customerPhone, question);
    this.helpRequests.set(request.id, request);
    return request;
  }

  getHelpRequest(id) {
    return this.helpRequests.get(id);
  }

  getAllHelpRequests() {
    return Array.from(this.helpRequests.values());
  }

  getPendingRequests() {
    return this.getAllHelpRequests().filter(req => 
      req.status === 'pending' && !req.isExpired()
    );
  }

  updateHelpRequest(id, updates) {
    const request = this.helpRequests.get(id);
    if (request) {
      Object.assign(request, updates);
      request.updatedAt = new Date();
    }
    return request;
  }
}

const db = new Database();

function initializeSampleData() {
  const sampleQA = [
    ["What are your hours?", "We're open from 9AM to 7PM Monday through Saturday."],
    ["Do you take walk-ins?", "Yes, we accept walk-ins based on availability!"],
    ["What services do you offer?", "We offer haircuts, coloring, styling, manicures, and pedicures."],
    ["Where are you located?", "We're located at 123 Beauty Street, right in the city center."],
    ["Do you offer gift cards?", "Yes! We offer gift cards in any amount starting from $25."],
  ];

  sampleQA.forEach(([question, answer]) => {
    db.knowledgeBase.addEntry(question, answer);
  });

  console.log('📚 Sample knowledge base initialized with', sampleQA.length, 'entries');
}

module.exports = { db, HelpRequest, KnowledgeBase, initializeSampleData };