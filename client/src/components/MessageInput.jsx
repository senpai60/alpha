import React, { useState, useRef, useEffect } from 'react';
import { IoSend, IoMic, IoAttach, IoMicOff } from 'react-icons/io5';
import { useApp } from '../context/AppContext';

const MessageInput = ({ onSend, placeholder = 'Type a message or describe a social scenario...', disabled = false }) => {
  const [text, setText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef(null);
  const { showToast } = useApp();

  // Handle textarea height adjustment based on scrollHeight
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
  }, [text]);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (!text.trim() || disabled) return;
    onSend(text);
    setText('');
    
    // Reset height
    if (textareaRef.current) {
      textareaRef.current.style.height = '48px';
    }
  };

  const handleKeyDown = (e) => {
    // Submit on Enter, allow Shift+Enter for new line
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleVoiceClick = () => {
    if (isRecording) {
      setIsRecording(false);
      setText(prev => prev + (prev ? ' ' : '') + 'I want to negotiate my starting salary as a Frontend Lead.');
      showToast("Voice feedback captured.", "success");
    } else {
      setIsRecording(true);
      showToast("Listening... Speak your scenario.", "info");
    }
  };

  const handleAttachClick = () => {
    showToast("File attachments are disabled in demo mode. Try copy-pasting code logs directly.", "warning");
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className="relative flex items-end w-full glass rounded-mentor border border-white/10 p-1.5 focus-within:border-mentor-accent/40 transition-all">
        {/* Attachment Button */}
        <button
          type="button"
          onClick={handleAttachClick}
          className="p-3 text-mentor-text-secondary hover:text-white rounded-xl hover:bg-white/5 transition-all flex-shrink-0"
          title="Attach scenario details"
        >
          <IoAttach className="w-5 h-5" />
        </button>

        {/* Expandable Input Textarea */}
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isRecording ? "Listening... click microphone to stop." : placeholder}
          disabled={disabled || isRecording}
          rows={1}
          className="flex-1 w-full bg-transparent border-0 outline-none focus:ring-0 text-mentor-text placeholder-mentor-text-secondary text-sm py-3 px-2 auto-resize-textarea max-h-48 overflow-y-auto leading-relaxed"
        />

        {/* Right Buttons: Voice and Send */}
        <div className="flex items-center space-x-1 flex-shrink-0">
          <button
            type="button"
            onClick={handleVoiceClick}
            className={`p-3 rounded-xl transition-all ${
              isRecording 
                ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
                : 'text-mentor-text-secondary hover:text-white hover:bg-white/5'
            }`}
            title={isRecording ? "Stop voice input" : "Start voice input"}
          >
            {isRecording ? <IoMicOff className="w-5 h-5 animate-pulse" /> : <IoMic className="w-5 h-5" />}
          </button>
          
          <button
            type="submit"
            disabled={!text.trim() || disabled}
            className={`p-3 rounded-xl transition-all ${
              text.trim() && !disabled
                ? 'bg-mentor-accent text-white shadow-lg shadow-blue-500/20'
                : 'bg-zinc-800 text-zinc-600 cursor-not-allowed border border-transparent'
            }`}
            title="Send Message"
          >
            <IoSend className="w-4 h-4" />
          </button>
        </div>
      </div>
    </form>
  );
};

export default MessageInput;
