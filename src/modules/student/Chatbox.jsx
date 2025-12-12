//CHATBOX.JSX
import { useState, useEffect, useRef } from 'react';
import './Chatbox.css';

const Chatbox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const messagesEndRef = useRef(null);

  const STORAGE_KEY = 'novya_chat_messages_v1';

  // Comprehensive subject knowledge base
  const subjectKnowledge = {
    math: {
      keywords: ['math', 'algebra', 'geometry', 'calculus', 'trigonometry', 'equation', 'integer', 'fraction', 'decimal', 'percent', 'probability', 'statistics', 'matrix', 'derivative', 'integral'],
      concepts: {
        'algebra': 'Algebra is the study of equations and variables. It uses letters like x and y to represent unknown numbers. Key concepts: solving equations, polynomials, inequalities.',
        'geometry': 'Geometry deals with shapes, sizes, and positions of objects. Topics include: angles, triangles, circles, area, volume, Pythagorean theorem.',
        'calculus': 'Calculus studies change and motion. Main branches: Differential calculus (rates of change/derivatives) and Integral calculus (areas under curves/integrals).',
        'trigonometry': 'Trigonometry relates angles to side lengths in triangles. Key ratios: sin, cos, tan. Applications: engineering, physics, navigation.',
        'probability': 'Probability measures likelihood of events (0 to 1). Formula: P(event) = favorable outcomes / total outcomes. Used in statistics and decision-making.',
        'statistics': 'Statistics analyzes data. Key concepts: mean (average), median (middle), mode (most frequent), standard deviation (spread), and correlation.'
      },
      tips: [
        'Break complex problems into smaller steps',
        'Always show your work for full credit',
        'Check your answer by substituting back',
        'Draw diagrams for geometry problems',
        'Practice similar problems repeatedly'
      ]
    },
    science: {
      keywords: ['science', 'physics', 'chemistry', 'biology', 'experiment', 'force', 'atom', 'molecule', 'ecosystem', 'photosynthesis', 'cell', 'energy', 'matter', 'reaction'],
      concepts: {
        'physics': 'Physics studies matter, energy, and motion. Key areas: Mechanics (motion/forces), Thermodynamics (heat/energy), Electricity, Magnetism, Waves, Light.',
        'chemistry': 'Chemistry studies substances and reactions. Key topics: Atomic structure, Chemical bonds, pH, Acids & bases, Oxidation-reduction (redox), Organic chemistry.',
        'biology': 'Biology studies living organisms. Branches: Cell biology (cellular structure/function), Genetics (inheritance), Evolution, Ecology, Human anatomy & physiology.',
        'photosynthesis': 'Plants convert light energy into chemical energy (glucose). Equation: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂. Happens in chloroplasts.',
        'newton_laws': 'Newton\'s Laws: 1) Objects in motion stay in motion (inertia), 2) Force = mass × acceleration (F=ma), 3) Every action has an equal opposite reaction.',
        'atom': 'Atoms are the smallest units of matter. Composition: Protons (positive), Neutrons (neutral), Electrons (negative) in shells. Nucleus contains protons + neutrons.'
      },
      tips: [
        'Understand concepts before memorizing',
        'Use diagrams and flowcharts',
        'Connect theory to real-world examples',
        'Perform hands-on experiments if possible',
        'Review periodic table and formulas regularly'
      ]
    },
    english: {
      keywords: ['english', 'grammar', 'essay', 'vocabulary', 'sentence', 'punctuation', 'tenses', 'comprehension', 'literature', 'writing', 'noun', 'verb', 'adjective'],
      concepts: {
        'tenses': 'English has 12 tenses: Simple (present/past/future), Continuous, Perfect, Perfect-continuous. Example: "I am writing" (present continuous) vs "I write" (present simple).',
        'subject_verb_agreement': 'The verb must match the subject in number. Singular: "He is", Plural: "They are". Collective nouns: "The team is" (singular).',
        'essay_structure': 'Introduction (hook + thesis), Body (3+ paragraphs with evidence), Conclusion (summary + restatement). Each paragraph: Topic sentence + supporting details + analysis.',
        'parts_of_speech': 'Nouns (person/place/thing), Verbs (action/state), Adjectives (describe nouns), Adverbs (modify verbs/adjectives), Pronouns (replace nouns), Prepositions (show position), Conjunctions (connect).',
        'punctuation': 'Period (.) ends sentence. Comma (,) separates ideas. Semicolon (;) joins related clauses. Colon (:) introduces list/explanation. Apostrophe (\') shows possession/contraction.',
        'comprehension': 'Reading strategy: Preview text, read actively (take notes), identify main ideas, distinguish facts from opinions, make inferences from clues.'
      },
      tips: [
        'Read widely to build vocabulary',
        'Practice writing daily in a journal',
        'Identify the main idea and supporting details',
        'Use transition words to improve flow',
        'Proofread for grammar and spelling'
      ]
    },
    history: {
      keywords: ['history', 'war', 'revolution', 'empire', 'ancient', 'medieval', 'modern', 'independence', 'civilization', 'era', 'monarch', 'democracy'],
      concepts: {
        'ancient_civilizations': 'Major ancient civilizations: Mesopotamia (Sumer, Babylon), Egypt, Indus Valley, China. Contributions: writing, law codes, agriculture, trade.',
        'medieval_period': 'Middle Ages (5th-15th century): Feudalism (lords/vassals), Crusades, Black Death. Transition from ancient Rome to Renaissance.',
        'industrial_revolution': '18th-19th century: Transition from agrarian to industrial society. Steam engine, factories, mass production, urbanization. Social impact: child labor, working conditions improved over time.',
        'world_war_1': '1914-1918: Major powers fought due to tensions and alliances. Trenches, new weapons (tanks, planes). Treaty of Versailles ended war, set stage for WWII.',
        'independence_movements': 'Countries sought freedom from colonial rule. India (1947), USA (1776), Latin American nations. Leaders: Gandhi, Washington, Bolívar, Mandela.',
        'renaissance': '14th-17th century: Cultural rebirth in Europe. Art, literature, science flourished. Humanism emphasized human potential. Bridge between medieval and modern periods.'
      },
      tips: [
        'Create timelines to understand sequence of events',
        'Understand cause and effect relationships',
        'Learn from multiple perspectives',
        'Connect historical events to current issues',
        'Use mnemonics for important dates'
      ]
    },
    geography: {
      keywords: ['geography', 'map', 'river', 'climate', 'mountain', 'continent', 'capital', 'country', 'latitude', 'longitude', 'biome', 'weather', 'terrain'],
      concepts: {
        'climate_zones': '5 main zones: Tropical (hot/wet), Dry (desert/semi-arid), Temperate (moderate), Cold (subarctic/polar). Determined by latitude and ocean currents.',
        'landforms': 'Mountains (high peaks), Plateaus (flat elevated areas), Valleys (low areas), Plains (flat low areas), Deserts (arid), Forests (vegetated). Formed by erosion, tectonic activity.',
        'rivers': 'Source (beginning), tributary (smaller joining river), mouth (end into ocean/sea). Important for water supply, agriculture, transportation. Amazon (largest), Nile (longest).',
        'capitals': 'Capital is political center of country. Examples: India (New Delhi), USA (Washington DC), Japan (Tokyo), Egypt (Cairo). Different from largest city sometimes.',
        'latitude_longitude': 'Latitude (0-90° North/South) measures distance from equator. Longitude (0-180° East/West) measures distance from Prime Meridian. Used for precise location.',
        'biomes': 'Major biomes: Rainforest (biodiversity), Savanna (grassland), Tundra (cold/permafrost), Taiga (boreal forest), Desert, Temperate forest. Each has unique flora/fauna.'
      },
      tips: [
        'Study maps regularly to recognize regions',
        'Understand how geography affects culture',
        'Learn capitals and major landmarks',
        'Connect climate to vegetation types',
        'Use compass directions: N, S, E, W, NE, etc.'
      ]
    },
    computer_science: {
      keywords: ['computer', 'programming', 'code', 'algorithm', 'python', 'java', 'react', 'function', 'variable', 'loop', 'array', 'database', 'html', 'css', 'javascript'],
      concepts: {
        'algorithm': 'Step-by-step procedure to solve a problem. Examples: sorting (bubble sort, quick sort), searching (linear, binary), graph traversal (DFS, BFS).',
        'variable': 'Named container for data. Types: int (integer), float (decimal), string (text), boolean (true/false). Assignment: name = value.',
        'loop': 'Repeats code block. Types: for (fixed iterations), while (condition-based), do-while (runs at least once). Used to process arrays and automate repetitive tasks.',
        'function': 'Reusable block of code. Syntax: def name(parameters): return value. Benefits: code reuse, modularity, easier testing.',
        'array': 'Collection of elements in order. Accessed by index (starts at 0). Operations: access, insert, delete, search, sort. Multi-dimensional arrays: matrices.',
        'database': 'Organized collection of data. Types: Relational (SQL: tables, rows), Non-relational (NoSQL: flexible structure). Used for storing/retrieving information efficiently.'
      },
      tips: [
        'Start with pseudocode before coding',
        'Practice writing small programs daily',
        'Debug by printing intermediate values',
        'Use version control (Git)',
        'Read others\' code to learn best practices'
      ]
    }
  };

  // Detect subject from input
  const detectSubject = (input) => {
    const lower = input.toLowerCase();
    for (const [subject, data] of Object.entries(subjectKnowledge)) {
      if (data.keywords.some(keyword => lower.includes(keyword))) {
        return subject;
      }
    }
    return null;
  };

  // Detect action verb (explain, solve, define, etc.)
  const detectActionVerb = (input) => {
    const lower = input.toLowerCase();
    if (/solve|calculate|compute|work out|evaluate/.test(lower)) return 'solve';
    if (/explain|describe|how does|tell me about|what is/.test(lower)) return 'explain';
    if (/define|meaning of|what does|definition/.test(lower)) return 'define';
    if (/why|reason|cause/.test(lower)) return 'why';
    if (/example|instance|case|show/.test(lower)) return 'example';
    if (/tip|advice|how to|best way|strategy/.test(lower)) return 'tips';
    return 'general';
  };

  // Extract keywords from input for targeted responses
  const extractKeywords = (input) => {
    const words = input.toLowerCase().split(/\s+/);
    return words.filter(w => w.length > 3);
  };

  // Generate subject-specific response
  const generateSubjectResponse = (subject, input, actionVerb) => {
    const knowledge = subjectKnowledge[subject];
    const keywords = extractKeywords(input);
   
    let response = '';

    switch (actionVerb) {
      case 'explain':
        // Find matching concept
        for (const [concept, explanation] of Object.entries(knowledge.concepts)) {
          if (keywords.some(kw => concept.includes(kw) || kw.includes(concept))) {
            response = `**${concept.replace(/_/g, ' ').toUpperCase()}:**\n${explanation}`;
            break;
          }
        }
        if (!response) {
          response = `I can explain topics in ${subject}. Common concepts: ${Object.keys(knowledge.concepts).slice(0, 3).join(', ')}. Which would you like to understand better?`;
        }
        break;

      case 'define':
        for (const [concept, explanation] of Object.entries(knowledge.concepts)) {
          if (keywords.some(kw => concept.includes(kw) || kw.includes(concept))) {
            const firstSentence = explanation.split('.')[0] + '.';
            response = `**${concept.replace(/_/g, ' ')}:** ${firstSentence}`;
            break;
          }
        }
        if (!response) {
          response = `What specific concept in ${subject} would you like me to define? I can help with: ${Object.keys(knowledge.concepts).slice(0, 4).join(', ')}.`;
        }
        break;

      case 'tips':
        response = `**Study Tips for ${subject}:**\n${knowledge.tips.map((tip, i) => `${i + 1}. ${tip}`).join('\n')}`;
        break;

      case 'solve':
        if (subject === 'math') {
          response = 'To solve a math problem, please provide:\n1. The complete problem statement\n2. What you\'ve tried so far\n3. Where you\'re stuck\n\nI\'ll guide you step-by-step through the solution!';
        } else {
          response = `I can help you work through ${subject} problems! Please share:\n1. The specific question\n2. Your current understanding\n3. What you find difficult\n\nI\'ll break it down for you!`;
        }
        break;

      case 'example':
        for (const [concept, explanation] of Object.entries(knowledge.concepts)) {
          if (keywords.some(kw => concept.includes(kw) || kw.includes(concept))) {
            response = `**Example - ${concept.replace(/_/g, ' ')}:**\n${explanation}\n\nWould you like more examples or clarification?`;
            break;
          }
        }
        if (!response) {
          response = `I can provide examples for ${subject}. Ask me about specific concepts like ${Object.keys(knowledge.concepts).slice(0, 3).join(', ')}.`;
        }
        break;

      default:
        // General response
        response = `${subject.toUpperCase()} Question Noted!\n\nI can help you with:\n• Explaining concepts\n• Providing definitions\n• Sharing study tips\n• Walking through problems\n\nWhat specifically would you like to know about ${subject}?`;
    }

    return response;
  };

  // Generic answerer for any question
  const getSmartResponse = (input) => {
    const subject = detectSubject(input);
    const actionVerb = detectActionVerb(input);
   
    if (subject) {
      return generateSubjectResponse(subject, input, actionVerb);
    }

    // Generic fallback for non-subject questions
    if (/hello|hi|hey|greet/.test(input.toLowerCase())) {
      return 'Hello! 👋 I\'m your AI Study Assistant. I can help with questions in:\n• Math\n• Science (Physics, Chemistry, Biology)\n• English\n• History\n• Geography\n• Computer Science\n\nWhat would you like to learn about today?';
    }

    if (/help|support|how do/.test(input.toLowerCase())) {
      return 'I\'m here to help! You can:\n1. Ask questions about any subject\n2. Ask me to explain concepts\n3. Request definitions and examples\n4. Get study tips and strategies\n5. Ask for step-by-step solutions\n\nJust ask your question about any topic!';
    }

    return `That\'s an interesting question! While I specialize in Math, Science, English, History, Geography, and Computer Science, I can try to help.\n\nWould you like to ask a question about one of these subjects instead?`;
  };

  // Handle window resize
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Load messages from storage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setMessages(JSON.parse(saved));
    } catch (e) {
      console.error('Failed to load messages:', e);
    }
  }, []);

  // Save messages to storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (e) {
      console.error('Failed to save messages:', e);
    }
  }, [messages]);

  // Welcome message on open
  useEffect(() => {
    if (messages.length === 0 && isOpen) {
      setMessages([{
        text: "Hello! 👋 I'm your AI Study Assistant. Ask me questions about Math, Science, English, History, Geography, or Computer Science. How can I help you today?",
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }
  }, [isOpen, messages.length]);

  const toggleChatbox = () => setIsOpen(!isOpen);

  const handleQuickQuestion = (question) => {
    setInputValue(question);
    handleSubmit({ preventDefault: () => {} }, question);
  };

  const handleSubmit = async (e, quickQuestion) => {
    if (e && e.preventDefault) e.preventDefault();
    const question = quickQuestion || inputValue;
    if (!question.trim()) return;

    // Add user message
    const userMessage = {
      text: question,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      // Simulate AI thinking delay
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1500));
     
      const botResponse = getSmartResponse(question);
      setMessages(prev => [...prev, {
        text: botResponse,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        text: "Sorry, I encountered an error. Please try again!",
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const commonQuestions = [
    "Explain algebra to me",
    "What is photosynthesis?",
    "How to write an essay",
    "Tell me about WWII",
    "What are capitals?",
    "Explain variables in coding"
  ];

  const isMobile = windowWidth <= 768;

  return (
    <div className="chatbox-container">
      {isOpen && (
        <div className={`chatbox-popup ${isMobile ? 'mobile-view' : ''}`}>
          <div className="chatbox-header">
            <div className="header-content">
              <h3>📚 AI Study Assistant</h3>
              <div className="status">
                <span className="status-indicator"></span>
                <span>Online</span>
              </div>
            </div>
            <button onClick={toggleChatbox} className="close-btn">×</button>
          </div>

          <div className="chatbox-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.sender} ${isMobile ? 'mobile-message' : ''}`}>
                <div className="message-content">
                  {message.text.split('\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
                <div className="message-time">{message.time}</div>
              </div>
            ))}
            {isTyping && (
              <div className="message bot">
                <div className="typing-indicator">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className={`quick-questions ${isMobile ? 'mobile-quick-questions' : ''}`}>
            <p>Quick questions:</p>
            <div className={`quick-questions-grid ${isMobile ? 'mobile-grid' : ''}`}>
              {commonQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  className={`quick-question-btn ${isMobile ? 'mobile-quick-btn' : ''}`}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className={`chatbox-input ${isMobile ? 'mobile-input' : ''}`}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask any question..."
              required
            />
            <button type="submit">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="20px" height="20px">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </form>
        </div>
      )}

      <button onClick={toggleChatbox} className={`chatbox-icon ${isMobile ? 'mobile-icon' : ''}`}>
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="24px" height="24px">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="24px" height="24px">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
          </svg>
        )}
      </button>
    </div>
  );
};

export default Chatbox;