// import React, { useState, useEffect, useRef } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { FaMicrophone, FaMicrophoneSlash, FaRobot } from 'react-icons/fa';
// import { useTranslation } from 'react-i18next';
// import './NavVoiceControl.css';

// const NavVoiceControl = ({
//   openLanguage,
//   openNotifications,
//   markAllRead,
//   clearAllNotifications,
//   deleteNotification,
//   openCalendar,
//   AddSchedule,
//   EditSchedule,
//   openScheduleInput,
//   SaveSchedule,
//   deleteSchedule,
//   CancelSchedule,
//   openRewardPoint,
//   loadRewardsHistory,
//   clearAllRewardsHistory,
//   historyTab,
//   earnTab,
//   useTab,
//   openStreak,
//   setActiveTab,
//   onNavigate,
// }) => {
//   const [listening, setListening] = useState(false);
//   const [transcript, setTranscript] = useState('');
//   const [isSupported, setIsSupported] = useState(true);
//   const [showWakeWord, setShowWakeWord] = useState(false);
//   const [isActive, setIsActive] = useState(false);
//   const [commandHistory, setCommandHistory] = useState([]);
//   const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
//   const [avatarDropdownOpen, setAvatarDropdownOpen] = useState(false);
  
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { t, i18n } = useTranslation();
//   const recognitionRef = useRef(null);
  
//   const languages = [
//     { code: 'en', label: 'English' },
//     { code: 'te', label: 'తెలుగు' },
//     { code: 'hi', label: 'हिन्दी' },
//     { code: 'kn', label: 'ಕನ್ನಡ' },
//     { code: 'ta', label: 'தமிழ்' },
//     { code: 'ml', label: 'മലയാളം' },
//   ];

//   useEffect(() => {
//     // Check if browser supports Speech Recognition
//     if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
//       setIsSupported(false);
//       return;
//     }

//     // Initialize speech recognition for wake word detection
//     initializeWakeWordDetection();

//     // Load command history
//     const savedHistory = localStorage.getItem('voiceCommandHistory');
//     if (savedHistory) {
//       setCommandHistory(JSON.parse(savedHistory));
//     }
//   }, []);

//   const initializeWakeWordDetection = () => {
//     const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//     const recognition = new SpeechRecognition();
   
//     recognition.continuous = true;
//     recognition.interimResults = true;
//     recognition.lang = 'en-US';

//     recognition.onresult = (event) => {
//       let finalTranscript = '';
//       let interimTranscript = '';

//       for (let i = event.resultIndex; i < event.results.length; i++) {
//         const transcript = event.results[i][0].transcript;
//         if (event.results[i].isFinal) {
//           finalTranscript += transcript;
//         } else {
//           interimTranscript += transcript;
//         }
//       }

//       const combinedTranscript = (finalTranscript + interimTranscript).toLowerCase();
     
//       // Check for wake word
//       if (combinedTranscript.includes('hey nov') || 
//           combinedTranscript.includes('hello nov') || 
//           combinedTranscript.includes('hi nov') ||
//           combinedTranscript.includes('okay nov') ||
//           combinedTranscript.includes('novya')) {
//         setShowWakeWord(true);
//         setIsActive(true);
//         setTimeout(() => {
//           startCommandListening();
//           setShowWakeWord(false);
//         }, 1000);
//       }
//     };

//     recognition.onerror = (event) => {
//       console.error('Wake word detection error:', event.error);
//     };

//     recognition.start();
//     recognitionRef.current = recognition;
//   };

//   const startCommandListening = () => {
//     if (!isSupported) return;

//     const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//     const recognition = new SpeechRecognition();
   
//     recognition.continuous = false;
//     recognition.interimResults = false;
//     recognition.lang = 'en-US';

//     recognition.start();
//     setListening(true);
//     setTranscript('');
//     setIsActive(true);

//     recognition.onresult = (event) => {
//       const text = event.results[0][0].transcript;
//       setTranscript(text);
//       processVoiceCommand(text);
//       setListening(false);
//       setIsActive(false);
      
//       // Add to command history
//       const newCommand = {
//         text,
//         timestamp: new Date().toISOString(),
//         success: true
//       };
//       const updatedHistory = [newCommand, ...commandHistory.slice(0, 9)];
//       setCommandHistory(updatedHistory);
//       localStorage.setItem('voiceCommandHistory', JSON.stringify(updatedHistory));
//     };

//     recognition.onerror = (event) => {
//       console.error('Speech recognition error:', event.error);
//       setListening(false);
//       setIsActive(false);
      
//       // Add failed command to history
//       const newCommand = {
//         text: 'Recognition failed',
//         timestamp: new Date().toISOString(),
//         success: false
//       };
//       const updatedHistory = [newCommand, ...commandHistory.slice(0, 9)];
//       setCommandHistory(updatedHistory);
//       localStorage.setItem('voiceCommandHistory', JSON.stringify(updatedHistory));
//     };

//     recognition.onend = () => {
//       setListening(false);
//       setIsActive(false);
//     };
//   };

//   const startManualListening = () => {
//     startCommandListening();
//   };

//   const handleLanguageChange = (code) => {
//     i18n.changeLanguage(code);
//     setLanguageDropdownOpen(false);
//     speak(`${languages.find(lang => lang.code === code)?.label || 'Language'} selected`);
//   };

//   const handleLogout = () => {
//     speak('Logging out...');
//     // Add your logout logic here
//     navigate('/');
//   };

//   const processVoiceCommand = (command) => {
//     const lowerCommand = command.toLowerCase().trim();
    
//     console.log('Processing voice command:', lowerCommand);
    
//     // Language change commands
//     if (lowerCommand.includes('language') || lowerCommand.includes('change language') || lowerCommand.includes('switch language')) {
//       const langMatch = lowerCommand.match(/\b(english|hindi|tamil|telugu|malayalam|kannada)\b/i);
      
//       if (langMatch) {
//         const langCodeMap = {
//           english: "en",
//           hindi: "hi",
//           tamil: "ta",
//           telugu: "te",
//           malayalam: "ml",
//           kannada: "kn",
//         };
//         const selectedLang = langMatch[0].toLowerCase();
//         const langCode = langCodeMap[selectedLang];
//         if (langCode) {
//           speak(`${selectedLang} selected`);
//           i18n.changeLanguage(langCode);
//           setLanguageDropdownOpen(true);
//         }
//         return;
//       }
      
//       speak("Opening language selector");
//       setLanguageDropdownOpen(true);
//       return;
//     }
    
//     // Close dropdown commands
//     if (lowerCommand.includes('close') || lowerCommand.includes('hide') || lowerCommand.includes('go back')) {
//       if (languageDropdownOpen) {
//         setLanguageDropdownOpen(false);
//         speak('Language selector closed');
//         return;
//       }
//       if (avatarDropdownOpen) {
//         setAvatarDropdownOpen(false);
//         speak('Profile menu closed');
//         return;
//       }
//     }
    
//     // Profile/Avatar commands
//     if (lowerCommand.includes('profile') || lowerCommand.includes('avatar') || lowerCommand.includes('my profile') || lowerCommand.includes('account')) {
//       if (lowerCommand.includes('open') || lowerCommand.includes('show')) {
//         speak('Opening your profile menu');
//         setAvatarDropdownOpen(true);
//         return;
//       }
      
//       if (lowerCommand.includes('view') || lowerCommand.includes('go to')) {
//         speak('Opening your profile page');
//         onNavigate?.('/user-details');
//         setAvatarDropdownOpen(false);
//         return;
//       }
      
//       speak('Opening profile menu');
//       setAvatarDropdownOpen(true);
//       return;
//     }
    
//     // Logout command
//     if (lowerCommand.includes('logout') || lowerCommand.includes('sign out') || lowerCommand.includes('log out')) {
//       speak('Logging you out');
//       handleLogout();
//       return;
//     }
    
//     // Notification commands
//     if (lowerCommand.includes('notification') || lowerCommand.includes('notifications') || lowerCommand.includes('alerts')) {
//       if (lowerCommand.includes('mark all read') || lowerCommand.includes('read all')) {
//         speak('Marking all notifications as read');
//         markAllRead?.();
//         return;
//       }
      
//       if (lowerCommand.includes('clear all') || lowerCommand.includes('delete all')) {
//         speak('Clearing all notifications');
//         clearAllNotifications?.();
//         return;
//       }
      
//       speak('Opening notifications');
//       openNotifications?.();
//       return;
//     }
    
//     // Calendar commands
//     if (lowerCommand.includes('calendar') || lowerCommand.includes('schedule') || lowerCommand.includes('my schedule')) {
//       if (lowerCommand.includes('add') || lowerCommand.includes('create') || lowerCommand.includes('new')) {
//         speak('Adding new schedule. Please select a date.');
//         AddSchedule?.(new Date());
//         openCalendar?.();
//         return;
//       }
      
//       if (lowerCommand.includes('edit') || lowerCommand.includes('modify') || lowerCommand.includes('update')) {
//         speak('Opening schedule editor');
//         EditSchedule?.(new Date());
//         openCalendar?.();
//         return;
//       }
      
//       if (lowerCommand.includes('delete') || lowerCommand.includes('remove')) {
//         speak('Deleting schedule');
//         deleteSchedule?.(new Date());
//         return;
//       }
      
//       speak('Opening your study calendar');
//       openCalendar?.();
//       return;
//     }
    
//     // Schedule management commands
//     if (lowerCommand.includes('save schedule') || lowerCommand.includes('save changes')) {
//       speak('Saving your schedule');
//       SaveSchedule?.();
//       return;
//     }
    
//     if (lowerCommand.includes('cancel schedule') || lowerCommand.includes('cancel editing')) {
//       speak('Cancelling schedule changes');
//       CancelSchedule?.();
//       return;
//     }
    
//     // Reward points commands
//     if (lowerCommand.includes('reward') || lowerCommand.includes('point') || lowerCommand.includes('score') || lowerCommand.includes('coins')) {
//       if (lowerCommand.includes('history') || lowerCommand.includes('show') || lowerCommand.includes('check')) {
//         speak('Opening your reward points history');
//         openRewardPoint?.();
//         historyTab?.();
//         return;
//       }
      
//       if (lowerCommand.includes('how to') || lowerCommand.includes('earn') || lowerCommand.includes('info')) {
//         speak('Showing ways to earn reward points');
//         openRewardPoint?.();
//         earnTab?.();
//         return;
//       }
      
//       if (lowerCommand.includes('use') || lowerCommand.includes('spend')) {
//         speak('Showing how to use reward points');
//         openRewardPoint?.();
//         // useTab?.();
//         return;
//       }
      
//       speak('Opening reward points');
//       openRewardPoint?.();
//       return;
//     }
    
//     // Streak commands
//     if (lowerCommand.includes('streak') || lowerCommand.includes('my streak') || lowerCommand.includes('streak progress') || lowerCommand.includes('fire')) {
//       speak('Showing your learning streak');
//       openStreak?.();
//       return;
//     }
    
//     // Enhanced navigation commands
//     const navigationCommands = {
//       'mocktest': '/mock-test',
//       'mock test': '/mock-test',
//       'classroom': '/learn',
//       'learn': '/learn',
//       'quick practice': '/quick-practice',
//       'quickpractice': '/quick-practice',
//       'career': '/career',
//       'study room': '/study-room',
//       'studyroom': '/study-room',
//       'home': '/student/dashboard',
//       'dashboard': '/student/dashboard',
//       'practice': '/practice',
//       'typing master': '/typing-master',
//       'typing': '/typing-master',
//       'leaderboard': '/leadership',
//       'leadership': '/leadership',
//       'daily summary': '/daily-summary',
//       'quiz badges': '/quizbadges',
//       'badges': '/quizbadges',
//       'profile page': '/user-details',
//       'my profile': '/user-details',
//       'spin wheel': '/spin-wheel',
//       'wheel': '/spin-wheel',
//       'voice control': location.pathname,
//       'voice commands': location.pathname
//     };

//     // Check for navigation commands
//     for (const [key, path] of Object.entries(navigationCommands)) {
//       if (lowerCommand.includes(key)) {
//         const action = key === 'home' ? 'dashboard' : key;
//         speak(`Opening ${action}`);
//         if (onNavigate) {
//           onNavigate(path);
//         } else {
//           navigate(path);
//         }
//         // Close any open dropdowns
//         setLanguageDropdownOpen(false);
//         setAvatarDropdownOpen(false);
//         return;
//       }
//     }

//     // Special action commands
//     if (lowerCommand.includes('start mocktest') || lowerCommand.includes('begin mocktest')) {
//       const chapterMatch = lowerCommand.match(/chapter\s+(\d+)/i) ||
//                           lowerCommand.match(/chapter\s+([a-z\s]+)/i);
//       if (chapterMatch) {
//         const chapter = chapterMatch[1];
//         speak(`Starting mock test for chapter ${chapter}. Please select your subject.`);
//         navigate('/mock-test');
//       } else {
//         speak('Opening mock test page. You can select your subject and chapter.');
//         navigate('/mock-test');
//       }
//       // Close any open dropdowns
//       setLanguageDropdownOpen(false);
//       setAvatarDropdownOpen(false);
//       return;
//     }
    
//     if (lowerCommand.includes('start quick practice') || lowerCommand.includes('begin practice')) {
//       speak('Starting quick practice session. Get ready to answer questions!');
//       navigate('/quick-practice');
//       // Close any open dropdowns
//       setLanguageDropdownOpen(false);
//       setAvatarDropdownOpen(false);
//       return;
//     }
    
//     // Help commands
//     if (lowerCommand.includes('what can you do') || lowerCommand.includes('your commands') || lowerCommand.includes('help')) {
//       const helpMessage = `I can help you: 
//                           Navigate to different pages like Mock Tests, Classroom, Quick Practice, etc.
//                           Change language (say "change language to hindi")
//                           Open notifications (say "show notifications")
//                           Manage your calendar and schedules
//                           Check reward points and streak
//                           Open your profile menu
//                           And much more!
//                           Try saying "open language selector" or "show my profile"`;
//       speak(helpMessage);
//       return;
//     }
    
//     // Utility commands
//     if (lowerCommand.includes('thank you') || lowerCommand.includes('thanks')) {
//       speak('You are welcome! Happy learning with Novya.');
//       return;
//     }
    
//     if (lowerCommand.includes('stop') || lowerCommand.includes('cancel')) {
//       speak('Command cancelled.');
//       return;
//     }
    
//     if (lowerCommand.includes('clear history') || lowerCommand.includes('reset history')) {
//       setCommandHistory([]);
//       localStorage.removeItem('voiceCommandHistory');
//       speak('Voice command history cleared.');
//       return;
//     }
    
//     // Fallback response
//     speak(`I heard: "${command}". Try saying "what can you do" to see available commands.`);
//   };

//   const speak = (text) => {
//     if ('speechSynthesis' in window) {
//       // Cancel any ongoing speech
//       window.speechSynthesis.cancel();
     
//       const utterance = new SpeechSynthesisUtterance(text);
//       utterance.rate = 0.9;
//       utterance.pitch = 1;
//       utterance.volume = 0.8;
      
//       utterance.onstart = () => {
//         console.log('Speaking:', text);
//       };
      
//       utterance.onerror = (event) => {
//         console.error('Speech synthesis error:', event);
//       };
      
//       window.speechSynthesis.speak(utterance);
//     } else {
//       console.log('Text to speak:', text);
//     }
//   };

//   if (!isSupported) {
//     return null;
//   }

//   return (
//     <div className="voice-control-container" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
//       {/* Wake Word Indicator */}
//       {showWakeWord && (
//         <div className="wake-word-indicator">
//           <FaRobot size={16} />
//           <span>Hey Nov! Listening...</span>
//         </div>
//       )}


//  <button
//   onClick={startManualListening}
//   className="mic-btn"
//   title="Voice Assistant"
//   style={{
//     width: "40px",
//     height: "40px",
//     borderRadius: "20px",
//     border: "1px solid #d7d8daff",
//     background: listening ? "#ffdde1" : "#ffffff",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     cursor: "pointer",
//     transition: "all 0.3s ease",
//   }}
// >
//   <i
//     className={`bi ${listening ? "bi-mic-fill" : "bi-mic"}`}
//     style={{
//       fontSize: "1.3rem",
//       color: listening ? "#f96e6eff" : "#0b0b0bff",
//     }}
//   ></i>
// </button>

     
//       {listening && (
//         <div className="voice-listening-indicator">
//           <div className="pulse-ring"></div>
//           <span>Listening... </span>
//         </div>
//       )}
     
//       {/* Voice Command Tips */}
//       <div className="voice-tips" style={{ marginLeft: '8px' }}>
//         <div className="tip-item" style={{
//           background: '#f3f4f6',
//           padding: '4px 8px',
//           borderRadius: '12px',
//           fontSize: '12px',
//           color: '#6b7280'
//         }}>
//           Try: "Hey Nov... Open Home"
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NavVoiceControl;















import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaMicrophone, FaMicrophoneSlash, FaRobot } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import './NavVoiceControl.css';

const NavVoiceControl = ({
  openLanguage,
  openNotifications,
  markAllRead,
  clearAllNotifications,
  deleteNotification,
  openCalendar,
  AddSchedule,
  EditSchedule,
  openScheduleInput,
  SaveSchedule,
  deleteSchedule,
  CancelSchedule,
  openRewardPoint,
  loadRewardsHistory,
  clearAllRewardsHistory,
  openhistoryTab,
  openearnTab,
  openuseTab,
  openStreak,
  setActiveTab,
  onNavigate,
}) => {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(true);
  const [showWakeWord, setShowWakeWord] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [commandHistory, setCommandHistory] = useState([]);
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [avatarDropdownOpen, setAvatarDropdownOpen] = useState(false);
  

  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const recognitionRef = useRef(null);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'te', label: 'తెలుగు' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'kn', label: 'ಕನ್ನಡ' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'ml', label: 'മലയാളം' },
  ];

  useEffect(() => {
    // Check if browser supports Speech Recognition
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setIsSupported(false);
      return;
    }

    // Initialize speech recognition for wake word detection
    initializeWakeWordDetection();

    // Load command history
    const savedHistory = localStorage.getItem('voiceCommandHistory');
    if (savedHistory) {
      setCommandHistory(JSON.parse(savedHistory));
    }
  }, []);

  const initializeWakeWordDetection = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      const combinedTranscript = (finalTranscript + interimTranscript).toLowerCase();

      // Check for wake word
      if (
        combinedTranscript.includes('hey nov') ||
        combinedTranscript.includes('hello nov') ||
        combinedTranscript.includes('hi nov') ||
        combinedTranscript.includes('okay nov') ||
        combinedTranscript.includes('novya')
      ) {
        setShowWakeWord(true);
        setIsActive(true);
        setTimeout(() => {
          startCommandListening();
          setShowWakeWord(false);
        }, 1000);
      }
    };

    recognition.onerror = (event) => {
      console.error('Wake word detection error:', event.error);
    };

    recognition.start();
    recognitionRef.current = recognition;
  };

  const startCommandListening = () => {
    if (!isSupported) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.start();
    setListening(true);
    setTranscript('');
    setIsActive(true);

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      processVoiceCommand(text);
      setListening(false);
      setIsActive(false);

      // Add to command history
      const newCommand = {
        text,
        timestamp: new Date().toISOString(),
        success: true,
      };
      const updatedHistory = [newCommand, ...commandHistory.slice(0, 9)];
      setCommandHistory(updatedHistory);
      localStorage.setItem('voiceCommandHistory', JSON.stringify(updatedHistory));
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setListening(false);
      setIsActive(false);

      // Add failed command to history
      const newCommand = {
        text: 'Recognition failed',
        timestamp: new Date().toISOString(),
        success: false,
      };
      const updatedHistory = [newCommand, ...commandHistory.slice(0, 9)];
      setCommandHistory(updatedHistory);
      localStorage.setItem('voiceCommandHistory', JSON.stringify(updatedHistory));
    };

    recognition.onend = () => {
      setListening(false);
      setIsActive(false);
    };
  };

  const startManualListening = () => {
    startCommandListening();
  };

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code);
    setLanguageDropdownOpen(false);
    speak(`${languages.find((lang) => lang.code === code)?.label || 'Language'} selected`);
  };

  const handleLogout = () => {
    speak('Logging out...');
    // Add your logout logic here
    navigate('/');
  };

  const processVoiceCommand = (command) => {
    const lowerCommand = command.toLowerCase().trim();

    console.log('Processing voice command:', lowerCommand);

    // Language change commands
    if (
      lowerCommand.includes('language') ||
      lowerCommand.includes('change language') ||
      lowerCommand.includes('switch language')
    ) {
      const langMatch = lowerCommand.match(
        /\b(english|hindi|tamil|telugu|malayalam|kannada)\b/i
      );

      if (langMatch) {
        const langCodeMap = {
          english: 'en',
          hindi: 'hi',
          tamil: 'ta',
          telugu: 'te',
          malayalam: 'ml',
          kannada: 'kn',
        };
        const selectedLang = langMatch[0].toLowerCase();
        const langCode = langCodeMap[selectedLang];
        if (langCode) {
          speak(`${selectedLang} selected`);
          i18n.changeLanguage(langCode);
          setLanguageDropdownOpen(true);
        }
        return;
      }

      speak('Opening language selector');
      setLanguageDropdownOpen(true);
      return;
    }

    // Close dropdown commands
    if (
      lowerCommand.includes('close') ||
      lowerCommand.includes('hide') ||
      lowerCommand.includes('go back')
    ) {
      if (languageDropdownOpen) {
        setLanguageDropdownOpen(false);
        speak('Language selector closed');
        return;
      }
      if (avatarDropdownOpen) {
        setAvatarDropdownOpen(false);
        speak('Profile menu closed');
        return;
      }
    }

    // Profile/Avatar commands
    if (
      lowerCommand.includes('profile') ||
      lowerCommand.includes('avatar') ||
      lowerCommand.includes('my profile') ||
      lowerCommand.includes('account')
    ) {
      if (lowerCommand.includes('open') || lowerCommand.includes('show')) {
        speak('Opening your profile menu');
        setAvatarDropdownOpen(true);
        return;
      }

      if (lowerCommand.includes('view') || lowerCommand.includes('go to')) {
        speak('Opening your profile page');
        onNavigate?.('/user-details');
        setAvatarDropdownOpen(false);
        return;
      }

      speak('Opening profile menu');
      setAvatarDropdownOpen(true);
      return;
    }

    // Logout command
    if (
      lowerCommand.includes('logout') ||
      lowerCommand.includes('sign out') ||
      lowerCommand.includes('log out')
    ) {
      speak('Logging you out');
      handleLogout();
      return;
    }

    // Notification commands
    if (
      lowerCommand.includes('notification') ||
      lowerCommand.includes('notifications') ||
      lowerCommand.includes('alerts')
    ) {
      if (
        lowerCommand.includes('mark all read') ||
        lowerCommand.includes('read all')
      ) {
        speak('Marking all notifications as read');
        markAllRead?.();
        return;
      }

      if (
        lowerCommand.includes('clear all') ||
        lowerCommand.includes('delete all')
      ) {
        speak('Clearing all notifications');
        clearAllNotifications?.();
        return;
      }

      speak('Opening notifications');
      openNotifications?.();
      return;
    }

    // Calendar commands
    if (
      lowerCommand.includes('calendar') ||
      lowerCommand.includes('schedule') ||
      lowerCommand.includes('my schedule')
    ) {
      if (
        lowerCommand.includes('add') ||
        lowerCommand.includes('create') ||
        lowerCommand.includes('new')
      ) {
        speak('Adding new schedule. Please select a date.');
        AddSchedule?.(new Date());
        openCalendar?.();
        return;
      }

      if (
        lowerCommand.includes('edit') ||
        lowerCommand.includes('modify') ||
        lowerCommand.includes('update')
      ) {
        speak('Opening schedule editor');
        EditSchedule?.(new Date());
        openCalendar?.();
        return;
      }

      if (
        lowerCommand.includes('delete') ||
        lowerCommand.includes('remove')
      ) {
        speak('Deleting schedule');
        deleteSchedule?.(new Date());
        return;
      }

      speak('Opening your study calendar');
      openCalendar?.();
      return;
    }

    // Schedule management commands
    if (
      lowerCommand.includes('save schedule') ||
      lowerCommand.includes('save changes')
    ) {
      speak('Saving your schedule');
      SaveSchedule?.();
      return;
    }

    if (
      lowerCommand.includes('cancel schedule') ||
      lowerCommand.includes('cancel editing')
    ) {
      speak('Cancelling schedule changes');
      CancelSchedule?.();
      return;
    }

    // ⭐ REWARD POINTS VOICE COMMANDS — FIXED & IMPROVED
    if (
      lowerCommand.includes('reward') ||
      lowerCommand.includes('rewards') ||
      lowerCommand.includes('points') ||
      lowerCommand.includes('coins') ||
      lowerCommand.includes('score')
    ) {
      // HISTORY TAB
      if (
        lowerCommand.includes('history') ||
        lowerCommand.includes('show history') ||
        lowerCommand.includes('check history') ||
        lowerCommand.includes('reward history') ||
        lowerCommand.includes('points history')
      ) {
        speak('Opening your reward points history');
        openRewardPoint?.();
        loadRewardsHistory?.();
        openhistoryTab?.();
        return;
      }

      // EARN TAB
      if (
        lowerCommand.includes('earn') ||
        lowerCommand.includes('earning') ||
        lowerCommand.includes('how to earn') ||
        lowerCommand.includes('earn points')
      ) {
        speak('Showing ways to earn reward points');
        openRewardPoint?.();
        openearnTab?.();
        return;
      }

      // USE / REDEEM TAB
      if (
        lowerCommand.includes('use') ||
        lowerCommand.includes('spend') ||
        lowerCommand.includes('redeem') ||
        lowerCommand.includes('redeem points') ||
        lowerCommand.includes('redeem rewards')
      ) {
        speak('Showing how to use your reward points');
        openRewardPoint?.();
        openuseTab?.(); // ✅ previously commented, now active
        return;
      }

      // CLEAR HISTORY (if you want to support via voice)
      if (
        lowerCommand.includes('clear history') ||
        lowerCommand.includes('delete history') ||
        lowerCommand.includes('reset history')
      ) {
        speak('Clearing your reward points history');
        clearAllRewardsHistory?.();
        return;
      }

      // DEFAULT → OPEN REWARD PANEL
      speak('Opening your reward points');
      openRewardPoint?.();
      return;
    }

    // Streak commands
    if (
      lowerCommand.includes('streak') ||
      lowerCommand.includes('my streak') ||
      lowerCommand.includes('streak progress') ||
      lowerCommand.includes('fire')
    ) {
      speak('Showing your learning streak');
      openStreak?.();
      return;
    }

    // Enhanced navigation commands
    const navigationCommands = {
      mocktest: '/mock-test',
      'mock test': '/mock-test',
      classroom: '/learn',
      learn: '/learn',
      'quick practice': '/quick-practice',
      quickpractice: '/quick-practice',
      career: '/career',
      'study room': '/study-room',
      studyroom: '/study-room',
      home: '/student/dashboard',
      dashboard: '/student/dashboard',
      practice: '/practice',
      'typing master': '/typing-master',
      typing: '/typing-master',
      leaderboard: '/leadership',
      leadership: '/leadership',
      'daily summary': '/daily-summary',
      'quiz badges': '/quizbadges',
      badges: '/quizbadges',
      'profile page': '/user-details',
      'my profile': '/user-details',
      'spin wheel': '/spin-wheel',
      wheel: '/spin-wheel',
      'voice control': location.pathname,
      'voice commands': location.pathname,
    };

    // Check for navigation commands
    for (const [key, path] of Object.entries(navigationCommands)) {
      if (lowerCommand.includes(key)) {
        const action = key === 'home' ? 'dashboard' : key;
        speak(`Opening ${action}`);
        if (onNavigate) {
          onNavigate(path);
        } else {
          navigate(path);
        }
        // Close any open dropdowns
        setLanguageDropdownOpen(false);
        setAvatarDropdownOpen(false);
        return;
      }
    }

    // Special action commands
    if (
      lowerCommand.includes('start mocktest') ||
      lowerCommand.includes('begin mocktest')
    ) {
      const chapterMatch =
        lowerCommand.match(/chapter\s+(\d+)/i) ||
        lowerCommand.match(/chapter\s+([a-z\s]+)/i);
      if (chapterMatch) {
        const chapter = chapterMatch[1];
        speak(
          `Starting mock test for chapter ${chapter}. Please select your subject.`
        );
        navigate('/mock-test');
      } else {
        speak(
          'Opening mock test page. You can select your subject and chapter.'
        );
        navigate('/mock-test');
      }
      // Close any open dropdowns
      setLanguageDropdownOpen(false);
      setAvatarDropdownOpen(false);
      return;
    }

    if (
      lowerCommand.includes('start quick practice') ||
      lowerCommand.includes('begin practice')
    ) {
      speak('Starting quick practice session. Get ready to answer questions!');
      navigate('/quick-practice');
      // Close any open dropdowns
      setLanguageDropdownOpen(false);
      setAvatarDropdownOpen(false);
      return;
    }

    // Help commands
    if (
      lowerCommand.includes('what can you do') ||
      lowerCommand.includes('your commands') ||
      lowerCommand.includes('help')
    ) {
      const helpMessage = `I can help you: 
navigate to pages like Mock Test, Classroom, Quick Practice, Spin Wheel and more,
change language (say "change language to hindi"),
open notifications ("show notifications"),
manage your calendar and schedules,
open reward points, earn and use tabs,
open your profile menu,
and more! 
Try saying "open reward points history" or "open my streak".`;
      speak(helpMessage);
      return;
    }

    // Utility commands
    if (lowerCommand.includes('thank you') || lowerCommand.includes('thanks')) {
      speak('You are welcome! Happy learning with Novya.');
      return;
    }

    if (lowerCommand.includes('stop') || lowerCommand.includes('cancel')) {
      speak('Command cancelled.');
      return;
    }

    if (
      lowerCommand.includes('clear history') ||
      lowerCommand.includes('reset history')
    ) {
      setCommandHistory([]);
      localStorage.removeItem('voiceCommandHistory');
      speak('Voice command history cleared.');
      return;
    }

    // Fallback response
    speak(
      `I heard: "${command}". Try saying "what can you do" to see available commands.`
    );
  };

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;

      utterance.onstart = () => {
        console.log('Speaking:', text);
      };

      utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      console.log('Text to speak:', text);
    }
  };

  if (!isSupported) {
    return null;
  }

  return (
    <div
      className="voice-control-container"
      style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
    >
      {/* Wake Word Indicator */}
      {showWakeWord && (
        <div className="wake-word-indicator">
          <FaRobot size={16} />
          <span>Hey Nov! Listening...</span>
        </div>
      )}

      <button
        onClick={startManualListening}
        className="mic-btn"
        title="Voice Assistant"
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '20px',
          border: '1px solid #d7d8daff',
          background: listening ? '#ffdde1' : '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}
      >
        <i
          className={`bi ${listening ? 'bi-mic-fill' : 'bi-mic'}`}
          style={{
            fontSize: '1.3rem',
            color: listening ? '#f96e6eff' : '#0b0b0bff',
          }}
        ></i>
      </button>

      {listening && (
        <div className="voice-listening-indicator">
          <div className="pulse-ring"></div>
          <span>Listening... </span>
        </div>
      )}

      {/* Voice Command Tips */}
      <div className="voice-tips" style={{ marginLeft: '8px' }}>
        <div
          className="tip-item"
          style={{
            background: '#f3f4f6',
            padding: '4px 8px',
            borderRadius: '12px',
            fontSize: '12px',
            color: '#6b7280',
          }}
        >
          Try: "Hey Nov... open reward points"
        </div>
      </div>
    </div>
  );
};

export default NavVoiceControl;



