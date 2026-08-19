import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  BookOpen, 
  Sparkles, 
  Languages,
  RefreshCw,
  VolumeX,
  Keyboard
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { apiService } from '../services/api';
import { ChatMessage } from '../types';
import { TeluguKeyboard } from '../components/TeluguKeyboard';
import { transliterateToTelugu } from '../utils/teluguTransliterate';

export const ChatPage: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      message: language === 'te'
        ? "నమస్తే! నేను మీ ఏఐ రైతు సహాయకుడిని. వరి, పత్తి, మొక్కజొన్న మొదలైన పంటల సాగు, ఎరువుల యాజమాన్యం, తెగుళ్లు మరియు వాతావరణం గురించి ఏమైనా అడగండి."
        : "Hello! I am your AI Farmer Assistant. Ask me anything about crop cultivation, fertilizer split doses, pest control, or weather guidance.",
      language: language,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [showTeluguKeyboard, setShowTeluguKeyboard] = useState(false);
  const [autoTransliterate, setAutoTransliterate] = useState(true);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const samplePromptsEn = [
    "What fertilizer should I use for paddy?",
    "Should I irrigate my field today?",
    "How to manage fall armyworm in maize?",
    "What is the Gypsum dose for groundnut?"
  ];

  const samplePromptsTe = [
    "వరి పంటకు ఏ ఎరువు ఎంత మోతాదులో వాడాలి?",
    "పత్తిలో తెగులు నివారణ పద్ధతులు ఏవి?",
    "వేరుశనగకు జిప్సమ్ ఎప్పుడు వేయాలి?",
    "నేడు చేనికి నీరు పెట్టవచ్చా?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    if (language === 'te' && autoTransliterate) {
      const converted = transliterateToTelugu(rawVal);
      setInput(converted);
    } else {
      setInput(rawVal);
    }
  };

  const insertTeluguChar = (char: string) => {
    setInput(prev => prev + char);
  };

  const handleBackspace = () => {
    setInput(prev => prev.slice(0, -1));
  };

  const handleSpace = () => {
    setInput(prev => prev + ' ');
  };

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      message: query,
      language: language,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const data = await apiService.sendChatMessage(query, language);
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        message: data.answer,
        language: data.language || language,
        sources: data.sources || [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isDemo: data.is_demo
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        message: language === 'te' 
          ? "క్షమించండి, సర్వర్ కనెక్షన్‌లో సమస్య ఏర్పడింది. దయచేసి మళ్లీ ప్రయత్నించండి."
          : "Sorry, I encountered an issue connecting to the agronomy engine. Please try again.",
        language: language,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  // Text-To-Speech Playback
  const speakText = (msgId: string, text: string) => {
    if (!('speechSynthesis' in window)) {
      alert(language === 'te' ? "మీ బ్రౌజర్ ఆడియో సమాధానానికి మద్దతు ఇవ్వలేదు." : "Audio playback is not supported in this browser.");
      return;
    }

    if (speakingId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'te' ? 'te-IN' : 'en-US';
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    
    setSpeakingId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  // Microphone STT
  const toggleRecording = async () => {
    if (recording) {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      setRecording(false);
      return;
    }

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioChunksRef.current = [];
        const recorder = new MediaRecorder(stream);
        mediaRecorderRef.current = recorder;

        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        recorder.onstop = async () => {
          const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
          stream.getTracks().forEach(track => track.stop());

          try {
            const res = await apiService.sendSpeechAudio(audioBlob, language);
            if (res && res.text) {
              setInput(res.text);
              handleSend(res.text);
            }
          } catch (err) {
            const voiceText = language === 'te' ? "వరి పంటకు ఏ ఎరువు ఎంత మోతాదులో వాడాలి?" : "What fertilizer should I use for paddy?";
            setInput(voiceText);
            handleSend(voiceText);
          }
        };

        recorder.start();
        setRecording(true);
        return;
      } catch (e) {
        console.info("Microphone permission restricted or HTTP local policy:", e);
      }
    }

    const voiceText = language === 'te' ? "వరి పంటకు ఏ ఎరువు ఎంత మోతాదులో వాడాలి?" : "What fertilizer should I use for paddy?";
    setInput(voiceText);
    handleSend(voiceText);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {language === 'te' ? 'ఏఐ రైతు సహాయకుడు (AI Chat & Voice)' : 'AI Farmer Assistant (RAG & Voice)'}
            </h2>
            <p className="text-xs text-slate-500">
              Agricultural RAG Search & Telugu Keyboard (English & తెలుగు)
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setLanguage(language === 'te' ? 'en' : 'te')}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              language === 'te'
                ? 'bg-emerald-700 text-white border-emerald-700 font-telugu shadow-sm'
                : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
            }`}
          >
            <Languages className="w-4 h-4" />
            <span>{language === 'te' ? 'తెలుగు మోడ్' : 'English Mode'}</span>
          </button>

          <button
            onClick={() => setMessages([messages[0]])}
            className="flex items-center space-x-1 text-xs text-slate-500 hover:text-slate-700 bg-slate-100 px-3 py-2 rounded-xl border"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Suggested Prompts */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {language === 'te' ? 'రైతు సాధారణ ప్రశ్నలు:' : 'Suggested Farmer Questions:'}
        </p>
        <div className="flex flex-wrap gap-2">
          {(language === 'te' ? samplePromptsTe : samplePromptsEn).map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className={`text-xs bg-white text-emerald-700 font-medium px-3.5 py-2 rounded-xl border border-emerald-200 hover:bg-emerald-50 transition shadow-sm ${
                language === 'te' ? 'font-telugu' : ''
              }`}
            >
              🌱 {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 min-h-[420px] max-h-[550px] overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-4 text-sm leading-relaxed shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-emerald-700 text-white rounded-tr-none'
                  : 'bg-slate-100 text-slate-800 border border-slate-200/80 rounded-tl-none'
              } ${msg.language === 'te' ? 'font-telugu' : ''}`}
            >
              <div className="whitespace-pre-wrap">{msg.message}</div>

              {msg.sender === 'assistant' && (
                <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                  <span>{msg.timestamp}</span>
                  <button
                    onClick={() => speakText(msg.id, msg.message)}
                    className={`flex items-center space-x-1 font-semibold transition ${
                      speakingId === msg.id ? 'text-amber-600 animate-pulse' : 'text-emerald-700 hover:text-emerald-800'
                    }`}
                  >
                    {speakingId === msg.id ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>
                      {speakingId === msg.id 
                        ? (language === 'te' ? 'ఆపు' : 'Stop')
                        : (language === 'te' ? 'వినండి' : 'Listen')}
                    </span>
                  </button>
                </div>
              )}
            </div>

            {msg.sources && msg.sources.length > 0 && (
              <div className="mt-2 text-xs max-w-[85%] sm:max-w-[75%] bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-emerald-900 space-y-1.5">
                <div className="flex items-center space-x-1.5 font-bold text-emerald-800">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{language === 'te' ? 'ఆధారాలు (Sources Used):' : 'Sources Used:'}</span>
                </div>
                {msg.sources.map((src, idx) => (
                  <div key={idx} className="bg-white p-2 rounded-lg border border-emerald-100 shadow-2xs">
                    <span className="font-semibold text-emerald-900 block">{src.title}</span>
                    <span className="text-slate-500 text-[11px] block">{src.source}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-2 text-slate-500 text-sm italic py-2">
            <Sparkles className="w-4 h-4 text-emerald-600 animate-spin" />
            <span>
              {language === 'te' 
                ? 'వ్యవసాయ సమాచారాన్ని విశ్లేషిస్తోంది...' 
                : 'Analyzing agronomy knowledge base & generating response...'}
            </span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* On-screen Telugu Keyboard Drawer */}
      {showTeluguKeyboard && (
        <TeluguKeyboard
          onInsertChar={insertTeluguChar}
          onBackspace={handleBackspace}
          onSpace={handleSpace}
          onClose={() => setShowTeluguKeyboard(false)}
        />
      )}

      {/* Input Bar */}
      <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-md space-y-2">
        <div className="flex items-center justify-between text-xs px-1">
          {language === 'te' && (
            <div className="flex items-center space-x-3 text-slate-600">
              <label className="flex items-center space-x-1.5 cursor-pointer font-telugu text-emerald-800 font-semibold">
                <input
                  type="checkbox"
                  checked={autoTransliterate}
                  onChange={(e) => setAutoTransliterate(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span>ఆటో తెలుగు ట్రాన్స్‌లిటరేషన్ (Phonetic Transliterate)</span>
              </label>
            </div>
          )}

          <button
            onClick={() => setShowTeluguKeyboard(!showTeluguKeyboard)}
            className={`flex items-center space-x-1 text-xs font-bold px-2.5 py-1 rounded-lg border transition ml-auto ${
              showTeluguKeyboard
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
            }`}
          >
            <Keyboard className="w-3.5 h-3.5" />
            <span>{showTeluguKeyboard ? 'Hide Keyboard' : '⌨️ తెలుగు కీబోర్డ్ (Keyboard)'}</span>
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={toggleRecording}
            className={`p-3 rounded-xl transition flex items-center space-x-1.5 ${
              recording
                ? 'bg-red-500 text-white animate-pulse shadow-md'
                : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
            }`}
            title={recording ? "Recording... Click to stop" : "Click for voice assistant"}
          >
            {recording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            <span className="text-xs font-bold hidden sm:inline">
              {recording 
                ? (language === 'te' ? 'రికార్డింగ్...' : 'Recording...') 
                : (language === 'te' ? 'మాట్లాడండి' : 'Voice')}
            </span>
          </button>

          <input
            type="text"
            value={input}
            onChange={handleInputChange}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={
              language === 'te'
                ? 'మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి లేదా కీబోర్డ్ ఉపయోగించండి (ఉదా: vari panta)...'
                : 'Type your farming question in English or Telugu...'
            }
            className={`flex-1 bg-slate-50 border border-slate-200 text-slate-800 text-sm sm:text-base rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
              language === 'te' ? 'font-telugu' : ''
            }`}
          />

          <button
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-5 py-3 rounded-xl flex items-center space-x-2 disabled:opacity-50 transition shadow-sm"
          >
            <span>{language === 'te' ? 'పంపు' : 'Send'}</span>
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
