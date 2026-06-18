import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../data/chatbotData';
import { findResponse } from '../data/chatbotData';
import { recommendCars, getCarSummary } from '../data/recommendationEngine';
import type { UserPreferences } from '../data/recommendationEngine';
import './ChatWidget.css';

interface ConversationState {
  stage: 'greeting' | 'budget' | 'fuel' | 'priority' | 'results' | 'help';
  preferences: Partial<UserPreferences>;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'bot',
      text: '👋 Bienvenue! Je suis votre assistant Market Arbitrage. Vous cherchez une voiture? Dites "oui" ou explorez nos options.',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [conversationState, setConversationState] = useState<ConversationState>({
    stage: 'greeting',
    preferences: {}
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      text: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const userInput = inputValue.toLowerCase().trim();
    setInputValue('');

    setTimeout(() => {
      let botResponse = '';
      let newState = { ...conversationState };

      if (conversationState.stage === 'greeting') {
        if (userInput.includes('oui') || userInput.includes('cherch') || userInput.includes('voit')) {
          botResponse = '💰 Quel est votre budget? (ex: 5000 - 15000 euros)';
          newState.stage = 'budget';
        } else {
          botResponse = findResponse(userInput);
        }
      } else if (conversationState.stage === 'budget') {
        const budgetMatch = userInput.match(/(\d+)\s*-\s*(\d+)|entre\s*(\d+)\s*et\s*(\d+)|(\d+)\s*€/g);
        if (budgetMatch) {
          const numbers = userInput.match(/\d+/g);
          if (numbers && numbers.length >= 2) {
            newState.preferences.budget_min = parseInt(numbers[0]);
            newState.preferences.budget_max = parseInt(numbers[1]);
            botResponse = '⛽ Quel carburant préférez-vous? (Essence, Diesel, Hybride, Électrique, ou Tous)';
            newState.stage = 'fuel';
          }
        } else {
          botResponse = '❌ Veuillez entrer un budget valide (ex: 5000 - 15000)';
        }
      } else if (conversationState.stage === 'fuel') {
        const fuelTypes = [];
        if (userInput.includes('essence')) fuelTypes.push('Essence');
        if (userInput.includes('diesel')) fuelTypes.push('Diesel');
        if (userInput.includes('hybride')) fuelTypes.push('Hybride');
        if (userInput.includes('électrique') || userInput.includes('electrique')) fuelTypes.push('Électrique');
        if (userInput.includes('tous')) fuelTypes.push('Essence', 'Diesel', 'Hybride', 'Électrique');

        if (fuelTypes.length > 0) {
          newState.preferences.fuel_type = fuelTypes;
          botResponse = '🎯 Quelle est votre priorité? (Éco, Sport, Confort, ou Équilibré)';
          newState.stage = 'priority';
        } else {
          botResponse = '❌ Veuillez choisir un carburant parmi: Essence, Diesel, Hybride, Électrique';
        }
      } else if (conversationState.stage === 'priority') {
        if (userInput.includes('éco') || userInput.includes('eco')) {
          newState.preferences.priority = 'eco';
          newState.preferences.consumption_max = 7;
        } else if (userInput.includes('sport')) {
          newState.preferences.priority = 'sport';
          newState.preferences.power_min = 150;
        } else if (userInput.includes('confort')) {
          newState.preferences.priority = 'comfort';
        } else if (userInput.includes('équilibr') || userInput.includes('equilibr')) {
          newState.preferences.priority = 'balanced';
        } else {
          botResponse = '❌ Veuillez choisir: Éco, Sport, Confort, ou Équilibré';
          setConversationState(newState);
          const botMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            type: 'bot',
            text: botResponse,
            timestamp: new Date()
          };
          setMessages(prev => [...prev, botMsg]);
          return;
        }

        // Get recommendations
        const recommendations = recommendCars(newState.preferences as UserPreferences);
        if (recommendations.length > 0) {
          botResponse = `🎉 Voici mes meilleures recommandations:\n\n${recommendations
            .slice(0, 3)
            .map((car, i) => `${i + 1}️⃣ ${getCarSummary(car)}`)
            .join('\n\n')}`;
          newState.stage = 'results';
        } else {
          botResponse = '😞 Désolé, aucune voiture trouvée avec vos critères. Essayez d\'ajuster votre budget ou vos préférences.';
          newState.stage = 'greeting';
        }
      } else if (conversationState.stage === 'results') {
        if (userInput.includes('nouvell') || userInput.includes('nouveau')) {
          botResponse = '🔄 Commençons une nouvelle recherche! Quel est votre budget?';
          newState.stage = 'budget';
          newState.preferences = {};
        } else {
          botResponse = '💬 Vous pouvez dire "nouvelle recherche" pour recommencer, ou "aide" pour plus d\'options.';
        }
      }

      setConversationState(newState);
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: botResponse,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    }, 300);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="chat-widget">
      <button 
        className="chat-button" 
        onClick={() => setIsOpen(!isOpen)}
        title="Assistant Market Arbitrage"
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h3>🚗 Assistant VO Intelligence</h3>
            <button 
              className="chat-close" 
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`chat-message ${msg.type}`}>
                <div className="message-content">
                  {msg.text.split('\n').map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-container">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Votre message..."
              className="chat-input"
              rows={1}
            />
            <button 
              onClick={handleSendMessage}
              className="chat-send"
              disabled={inputValue.trim() === ''}
            >
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
