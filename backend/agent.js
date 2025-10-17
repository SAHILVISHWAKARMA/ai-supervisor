const { db } = require('./models');

class AIAgent {
  constructor() {
    this.businessInfo = {
      name: "Glamour Salon",
      hours: "9AM-7PM Monday-Saturday",
      services: ["Haircut", "Coloring", "Styling", "Manicure", "Pedicure"],
      location: "123 Beauty Street",
      phone: "+1-555-0123"
    };
  }

  handleIncomingCall(customerPhone, question) {
    console.log(`🤖 AI Agent: Received call from ${customerPhone}`);
    console.log(`🤖 AI Agent: Question: '${question}'`);
    
    // Check knowledge base first
    const kbAnswer = db.knowledgeBase.getAnswer(question);
    if (kbAnswer) {
      console.log(`🤖 AI Agent: Found answer in KB: ${kbAnswer}`);
      return {
        action: "respond",
        answer: kbAnswer,
        escalated: false
      };
    } else {
      // Escalate to human supervisor
      console.log("🤖 AI Agent: I don't know the answer. Escalating to supervisor...");
      const helpRequest = db.createHelpRequest(customerPhone, question);
      
      // Simulate texting supervisor
      this.notifySupervisor(helpRequest);
      
      return {
        action: "escalate",
        message: "Let me check with my supervisor and get back to you.",
        request_id: helpRequest.id,
        escalated: true
      };
    }
  }

  notifySupervisor(helpRequest) {
    console.log(`📱 Supervisor Notification: New help request #${helpRequest.id}`);
    console.log(`   From: ${helpRequest.customerPhone}`);
    console.log(`   Question: ${helpRequest.question}`);
    console.log(`   Link: http://localhost:3000/requests/${helpRequest.id}`);
  }

  handleSupervisorResponse(requestId, answer, supervisorNotes = null) {
    const request = db.getHelpRequest(requestId);
    if (!request) {
      throw new Error(`Request ${requestId} not found`);
    }
    
    request.markResolved(answer, supervisorNotes);
    
    // Update knowledge base
    db.knowledgeBase.addEntry(request.question, answer);
    
    // Simulate texting customer back
    this.notifyCustomer(request);
    
    return request;
  }

  notifyCustomer(request) {
    console.log(`📱 Customer Notification: Follow-up for request #${request.id}`);
    console.log(`   To: ${request.customerPhone}`);
    console.log(`   Message: Hi! Following up on your question: '${request.question}'`);
    console.log(`   Answer: ${request.answer}`);
    console.log(`   From: ${this.businessInfo.name} AI Assistant`);
  }
}

module.exports = new AIAgent();