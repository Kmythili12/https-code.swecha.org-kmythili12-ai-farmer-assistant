import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  BookOpen, 
  Sparkles, 
  AlertTriangle,
  RefreshCw
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { apiService } from '../services/api';
import { ChatMessage, SourceItem } from '../types';

export const ChatPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      message: language === 'te'
        ? "నమస్తే! నేను మీ ఏఐ రైతు సహాయకుడిని. వరి, పత్తి, మొక్కజొన్న మొదలైన పంటల సాగు, ఎరువుల యాజమాన్యం, తెగుళ్లు మరియు వాతావరణం గురించి ఏదైనా అడగవచ్చు."
        : "Hello! I am your AI Farmer Assistant. Ask me anything about crop cultivation, fertilizer split doses, pest control, or weather guidance.",
      language: language,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const samplePromptsEn = [
    "What fertilizer should I use for paddy?",
    "Should I irrigate my field today?",
    "How to manage fall armyworm in maize?",
    "What is the Gypsum dose for groundnut?"
  ];

  const samplePromptsTe = [
    "వరి పంటకు ఏ ఎరువు వాడాలి?",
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
        message: "Sorry, I encountered an issue connecting to the agronomy engine. Please try again.",
        language: language,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'te' ? 'te-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleMicClick = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert("Voice input is not fully supported in your browser. Demo text query will be inserted.");
      setInput(language === 'te' ? "వరి పంటకు ఏ ఎరువు వాడాలి?" : "What fertilizer should I use for paddy?");
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'te' ? 'te-IN' : 'en-US';
    recognition.interimResults = false;

    if (!recording) {
      setRecording(true);
      recognition.start();
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setRecording(false);
      };
      recognition.onerror = () => {
        setRecording(false);
      };
      recognition.onend = () => {
        setRecording(false);
      };
    } else {
      setRecording(false);
    }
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
              {language === 'te' ? 'ఏఐ రైతు సహాయకుడు (AI Chat)' : 'AI Farmer Assistant (RAG Chat)'}
            </h2>
            <p className="text-xs text-slate-500">
              Verified Agricultural RAG Search Engine (English & తెలుగు)
            </p>
          </div>
        </div>

        <button
          onClick={() => setMessages([messages[0]])}
          className="flex items-center space-x-1 text-xs text-slate-500 hover:text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Quick Prompts */}
      <div className="space-y-2">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Suggested Farmer Questions:
        </p>
        <div className="flex flex-wrap gap-2">
          {(language === 'te' ? samplePromptsTe : samplePromptsEn).map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="text-xs bg-white text-emerald-700 font-medium px-3 py-2 rounded-xl border border-emerald-200 hover:bg-emerald-50 transition shadow-sm"
            >
              🌱 {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Window */}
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

              {/* Speech Playback Button for Assistant */}
              {msg.sender === 'assistant' && (
                <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                  <span>{msg.timestamp}</span>
                  <button
                    onClick={() => speakText(msg.message)}
                    className="flex items-center space-x-1 text-emerald-700 hover:text-emerald-800 font-medium"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Listen</span>
                  </button>
                </div>
              )}
            </div>

            {/* Sources Attribution */}
            {msg.sources && msg.sources.length > 0 && (
              <div className="mt-2 text-xs max-w-[85%] sm:max-w-[75%] bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-emerald-900 space-y-1.5">
                <div className="flex items-center space-x-1.5 font-bold text-emerald-800">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Sources Used:</span>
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
            <span>Analyzing agronomy knowledge base & generating response...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div className="bg-white p-3 sm:p-4 rounded-2xl border border-slate-200 shadow-md flex items-center space-x-2">
        <button
          onClick={handleMicClick}
          className={`p-3 rounded-xl transition ${
            recording
              ? 'bg-red-500 text-white animate-pulse'
              : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
          }`}
          title="Speak Question"
        >
          {recording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={
            language === 'te'
              ? 'మీ వ్యవసాయ ప్రశ్నను టైప్ చేయండి లేదా మాట్లాడండి...'
              : 'Type your farming question in English or Telugu...'
          }
          className={`flex-1 bg-slate-50 border border-slate-200 text-slate-800 text-sm sm:text-base rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
            language === 'te' ? 'font-telugu' : ''
          }`}
        />

        <button
          onClick={() => handleSend()}
          disabled={loading || !input.trim()}
          className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-5 py-3 rounded-xl flex items-center space-x-2 disabled:opacity-50 transition shadow-sm"
        >
          <span>Send</span>
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
