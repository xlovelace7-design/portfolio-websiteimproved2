// Real AI Chatbot with Resume Awareness
class Chatbot {
    constructor() {
        this.chatbotToggle = document.getElementById('chatbotToggle');
        this.chatbotWindow = document.getElementById('chatbotWindow');
        this.closeChatbot = document.getElementById('closeChatbot');
        this.sendMessage = document.getElementById('sendMessage');
        this.chatbotInput = document.getElementById('chatbotInput');
        this.chatbotMessages = document.getElementById('chatbotMessages');
        
        // Your Premium OpenAI API Key
        this.OPENAI_API_KEY = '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';
        
        // Resume Data
        this.resumeData = {
            education: [
                {
                    school: "Kean University",
                    location: "Union, New Jersey",
                    degree: "Information Technology",
                    period: "September 2023 - June 2027"
                },
                {
                    school: "Hillside High School",
                    location: "Hillside, New Jersey", 
                    period: "September 2021 - June 2023"
                },
                {
                    school: "Hudson Catholic",
                    location: "Jersey City, New Jersey",
                    period: "September 2019 - June 2021"
                }
            ],
            skills: [
                "JavaScript", "Python", "HTML", "CSS", "MySQL"
            ],
            experience: [
                {
                    position: "Assistant Coach for Junior Basketball",
                    company: "Hillside High School Gym",
                    period: "July 2022 - August 2022",
                    description: "Worked with children from grades pre-kindergarten to 8th grade to train them for the upcoming basketball season."
                }
            ],
            projects: [
                {
                    name: "Blood Drive - Civic Engagement",
                    organization: "New York Blood Center",
                    description: "Donated Blood to the New York Blood Center to be used for individuals who require blood transfusions in the future."
                }
            ],
            awards: [
                "Dean's List"
            ],
            languages: [
                "English"
            ]
        };

        this.init();
    }

    init() {
        // Event listeners
        this.chatbotToggle.addEventListener('click', () => this.openChatbot());
        this.closeChatbot.addEventListener('click', () => this.closeChatbotWindow());
        this.sendMessage.addEventListener('click', () => this.handleUserMessage());
        this.chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleUserMessage();
        });

        // Add welcome message
        this.addMessage("Hello! I'm your AI assistant. I can answer questions about Xavier Lovelace's education, skills, experience, and projects. How can I help you today?", false);
    }

    openChatbot() {
        this.chatbotWindow.style.display = 'flex';
        this.chatbotInput.focus();
    }

    closeChatbotWindow() {
        this.chatbotWindow.style.display = 'none';
    }

    async handleUserMessage() {
        const message = this.chatbotInput.value.trim();
        if (message) {
            // Add user message
            this.addMessage(message, true);
            this.chatbotInput.value = '';
            
            // Show loading as a SEPARATE message
            const loadingId = this.addMessage("Thinking...", false);
            
            try {
                const response = await this.getAIResponse(message);
                // Replace ONLY the loading message with AI response
                this.replaceMessage(loadingId, response, false);
            } catch (error) {
                this.replaceMessage(loadingId, "I'm having trouble connecting right now. Please try again later.", false);
            }
        }
    }

    async getAIResponse(userMessage) {
        // Create comprehensive context about Xavier
        const xavierContext = `
You are an AI assistant for Xavier Lovelace's portfolio website. You are speaking to visitors about Xavier.

ABOUT XAVIER:
- IT student at Kean University (2023-2027)
- Skills: JavaScript, Python, HTML, CSS, MySQL
- Experience: Assistant Basketball Coach at Hillside High School
- Projects: Blood Drive with New York Blood Center
- Awards: Dean's List
- Interests: Web development, AI, Persona 4 games

RESPONSE GUIDELINES:
- Always refer to Xavier as "he/him" - never use "I" or "my"
- Keep responses short and direct (1-2 sentences max)
- Focus on facts from his resume
- Be professional but conversational
- If unsure, redirect to his portfolio topics
`;

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.OPENAI_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    { 
                        role: 'system', 
                        content: xavierContext 
                    },
                    { 
                        role: 'user', 
                        content: userMessage 
                    }
                ],
                max_tokens: 150,
                temperature: 0.7
            })
        });
        
        if (!response.ok) {
            throw new Error('API request failed');
        }
        
        const data = await response.json();
        return data.choices[0].message.content;
    }

    addMessage(text, isUser) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(isUser ? 'user-message' : 'bot-message');
        
        const messageId = 'msg-' + Date.now();
        messageDiv.id = messageId;
        
        const textSpan = document.createElement('span');
        textSpan.classList.add('message-text');
        textSpan.textContent = text;
        
        messageDiv.appendChild(textSpan);
        this.chatbotMessages.appendChild(messageDiv);
        this.chatbotMessages.scrollTop = this.chatbotMessages.scrollHeight;
        
        return messageId;
    }

    replaceMessage(messageId, newText, isUser) {
        console.log('Replacing message:', messageId, 'with:', newText);
        const messageElement = document.getElementById(messageId);
        if (!messageElement) {
            console.log('Message element not found!');
            // If loading message not found, just add new message
            this.addMessage(newText, false);
            return;
        }
        
        const textSpan = messageElement.querySelector('.message-text');
        if (textSpan) {
            textSpan.textContent = newText;
            messageElement.className = 'message bot-message';
        }
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Chatbot();
});