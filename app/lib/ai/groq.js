import Groq from "groq-sdk";

class GroqService {
  constructor() {
    this.client = null;
  }

  init() {
    if (!this.client) {
      this.client = new Groq({ 
        apiKey: process.env.GROQ_API_KEY 
      });
    }
    return this.client;
  }

  getClient() {
    if (!this.client) {
      this.init();
    }
    return this.client;
  }

  async analyzeMessage(messageText) {
    const client = this.getClient();
    
    const prompt = `Analyze this customer message and respond with ONLY a JSON object (no markdown, no explanation):

Customer Message: "${messageText}"

Return JSON with this exact structure:
{
  "category": "bug|question|complaint|request|praise|billing|technical",
  "priority": "low|medium|high|urgent",
  "sentiment": "positive|neutral|negative",
  "confidence": 0.85,
  "tags": ["tag1", "tag2"],
  "suggestedResponse": "A helpful professional response to the customer"
}`;

    const completion = await client.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.3,
      max_tokens: 1000
    });

    const responseText = completion.choices[0]?.message?.content || "{}";
    const cleanedText = responseText
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();
    
    return JSON.parse(cleanedText);
  }

  async generateResponse(messageText, category = null, priority = null) {
    const client = this.getClient();
    
    const contextInfo = category || priority 
      ? `(Category: ${category}, Priority: ${priority})` 
      : '';
    
    const prompt = `You are a professional customer support agent. Write a helpful, empathetic response to this customer message ${contextInfo}:

"${messageText}"

Guidelines:
- Be professional but warm
- Address their concern directly
- Offer a solution or next steps
- Keep it concise (2-3 paragraphs max)
- Use a friendly tone

Response:`;

    const completion = await client.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 500
    });

    return completion.choices[0]?.message?.content || "";
  }

  async suggestDepartment(category) {
    const rules = {
      bug: 'technical',
      technical: 'technical',
      billing: 'billing',
      question: 'support',
      complaint: 'support',
      request: 'support',
      praise: 'support'
    };
    return rules[category] || 'support';
  }

  async detectEscalation(messageText, priority) {
    if (priority === 'urgent') return true;
    
    const keywords = [
      'lawyer', 'legal', 'sue', 'lawsuit',
      'manager', 'supervisor', 'escalate',
      'refund', 'cancel', 'unacceptable',
      'terrible', 'worst', 'angry'
    ];
    
    const lowerText = messageText.toLowerCase();
    return keywords.some(keyword => lowerText.includes(keyword));
  }
}

const groqService = new GroqService();
export default groqService;