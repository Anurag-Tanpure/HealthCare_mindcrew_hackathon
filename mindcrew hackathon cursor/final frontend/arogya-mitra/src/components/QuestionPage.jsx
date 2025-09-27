import { useState, useEffect } from 'react';

const QuestionPage = ({ questionNumber, onNext, onPrevious, onComplete }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const [answer, setAnswer] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const questions = {
    english: {
      1: {
        question: "What are your main symptoms?",
        placeholder: "Describe your symptoms in detail...",
        help: "Please describe any pain, discomfort, or unusual feelings you're experiencing."
      },
      2: {
        question: "How long have you been experiencing these symptoms?",
        placeholder: "e.g., 2 days, 1 week, 2 months...",
        help: "Be as specific as possible about the duration of your symptoms."
      },
      3: {
        question: "Have you taken any medication or treatments recently?",
        placeholder: "List any medications, home remedies, or treatments...",
        help: "Include both prescribed and over-the-counter medications."
      }
    },
    hindi: {
      1: {
        question: "आपके मुख्य लक्षण क्या हैं?",
        placeholder: "अपने लक्षणों का विस्तार से वर्णन करें...",
        help: "कृपया किसी भी दर्द, बेचैनी या असामान्य भावनाओं का वर्णन करें।"
      },
      2: {
        question: "आपको ये लक्षण कब से हो रहे हैं?",
        placeholder: "जैसे, 2 दिन, 1 सप्ताह, 2 महीने...",
        help: "अपने लक्षणों की अवधि के बारे में जितना संभव हो उतना विशिष्ट रहें।"
      },
      3: {
        question: "क्या आपने हाल ही में कोई दवा या उपचार लिया है?",
        placeholder: "कोई भी दवाएं, घरेलू उपचार या उपचार सूचीबद्ध करें...",
        help: "निर्धारित और ओवर-द-काउंटर दवाओं दोनों को शामिल करें।"
      }
    }
  };

  const currentQuestion = questions[selectedLanguage][questionNumber];
  const isLastQuestion = questionNumber === 3;

  const handleMicClick = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const startRecording = () => {
    setIsRecording(true);
    setIsListening(true);
    
    // Simulate recording process
    setTimeout(() => {
      setIsListening(false);
      // Simulate getting transcribed text
      const sampleAnswers = {
        english: {
          1: "I have been experiencing severe headaches and nausea for the past two days",
          2: "The symptoms started about 3 days ago and have been getting worse",
          3: "I took some ibuprofen yesterday but it didn't help much"
        },
        hindi: {
          1: "मुझे पिछले दो दिनों से तेज सिरदर्द और मतली हो रही है",
          2: "लक्षण लगभग 3 दिन पहले शुरू हुए और बदतर होते जा रहे हैं",
          3: "मैंने कल कुछ इबुप्रोफेन ली थी लेकिन इससे ज्यादा मदद नहीं मिली"
        }
      };
      
      setAnswer(sampleAnswers[selectedLanguage][questionNumber]);
      setIsRecording(false);
    }, 2000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    setIsListening(false);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      onComplete(answer);
    } else {
      onNext(answer);
    }
  };

  const handlePrevious = () => {
    onPrevious(answer);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f0fdf4 100%)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      {/* Background Elements */}
      <div style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 1
      }}>
        <div style={{
          position: 'absolute',
          top: '-100px',
          right: '-100px',
          width: '300px',
          height: '300px',
          background: 'linear-gradient(135deg, #fed7aa, #fbb6ce)',
          borderRadius: '50%',
          opacity: 0.1,
          animation: 'float 8s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-50px',
          left: '-50px',
          width: '200px',
          height: '200px',
          background: 'linear-gradient(135deg, #93c5fd, #c084fc)',
          borderRadius: '50%',
          opacity: 0.1,
          animation: 'float-delayed 10s ease-in-out infinite'
        }}></div>
      </div>

      {/* Header */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        padding: '2rem',
        textAlign: 'center'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '800px',
          margin: '0 auto 2rem'
        }}>
          <button
            onClick={() => setSelectedLanguage(selectedLanguage === 'english' ? 'hindi' : 'english')}
            style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              border: 'none',
              borderRadius: '50px',
              padding: '0.5rem 1rem',
              fontSize: '0.9rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
              e.target.style.background = 'linear-gradient(135deg, #f97316, #ec4899)';
              e.target.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
              e.target.style.background = 'rgba(255, 255, 255, 0.9)';
              e.target.style.color = 'inherit';
            }}
          >
            {selectedLanguage === 'english' ? '🇮🇳 हिंदी' : '🇺🇸 English'}
          </button>

          <div style={{
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            borderRadius: '50px',
            padding: '0.5rem 1.5rem',
            fontSize: '0.9rem',
            fontWeight: '600',
            color: '#6b7280',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
          }}>
            Question {questionNumber} of 3
          </div>
        </div>

        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3rem)',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #f97316, #ec4899)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '1rem',
          animation: 'fade-in-up 1s ease-out'
        }}>
          Arogya Mitra
        </h1>
      </div>

      {/* Main Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: '800px',
        margin: '0 auto',
        padding: '0 2rem'
      }}>
        {/* Question Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '2rem',
          padding: '3rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          marginBottom: '2rem',
          animation: 'slide-up 1s ease-out'
        }}>
          <h2 style={{
            fontSize: 'clamp(1.5rem, 4vw, 2rem)',
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>
            {currentQuestion.question}
          </h2>

          <p style={{
            color: '#6b7280',
            textAlign: 'center',
            marginBottom: '2rem',
            fontSize: '1rem'
          }}>
            {currentQuestion.help}
          </p>

          {/* Answer Input */}
          <div style={{ marginBottom: '2rem' }}>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder={currentQuestion.placeholder}
              style={{
                width: '100%',
                minHeight: '120px',
                padding: '1.5rem',
                border: '2px solid #e5e7eb',
                borderRadius: '1rem',
                fontSize: '1rem',
                fontFamily: 'Inter, system-ui, sans-serif',
                resize: 'vertical',
                outline: 'none',
                transition: 'all 0.3s ease',
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#f97316';
                e.target.style.boxShadow = '0 0 0 3px rgba(249, 115, 22, 0.1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Microphone Button */}
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <button
              onClick={handleMicClick}
              disabled={isListening}
              style={{
                background: isRecording 
                  ? 'linear-gradient(135deg, #ef4444, #dc2626)' 
                  : isListening
                  ? 'linear-gradient(135deg, #3b82f6, #2563eb)'
                  : 'linear-gradient(135deg, #f97316, #ec4899)',
                border: 'none',
                borderRadius: '50%',
                width: '80px',
                height: '80px',
                cursor: isListening ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                animation: isRecording ? 'pulse 1.5s infinite' : 'none'
              }}
              onMouseEnter={(e) => {
                if (!isListening) {
                  e.target.style.transform = 'scale(1.1)';
                  e.target.style.boxShadow = '0 15px 35px rgba(0, 0, 0, 0.3)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isListening) {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
                }
              }}
            >
              <span style={{ fontSize: '2rem' }}>
                {isListening ? '🎤' : isRecording ? '⏹️' : '🎙️'}
              </span>
            </button>
            
            <p style={{
              marginTop: '1rem',
              color: '#6b7280',
              fontSize: '0.9rem'
            }}>
              {isListening ? 'Listening...' : isRecording ? 'Recording...' : 'Click to record your answer'}
            </p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <button
            onClick={handlePrevious}
            disabled={questionNumber === 1}
            style={{
              background: questionNumber === 1 
                ? '#f3f4f6' 
                : 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              border: 'none',
              borderRadius: '1rem',
              padding: '1rem 2rem',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: questionNumber === 1 ? 'not-allowed' : 'pointer',
              color: questionNumber === 1 ? '#9ca3af' : '#374151',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
              opacity: questionNumber === 1 ? 0.5 : 1
            }}
            onMouseEnter={(e) => {
              if (questionNumber !== 1) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
              }
            }}
            onMouseLeave={(e) => {
              if (questionNumber !== 1) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
              }
            }}
          >
            ← Previous
          </button>

          <button
            onClick={handleNext}
            disabled={!answer.trim()}
            style={{
              background: !answer.trim() 
                ? '#f3f4f6' 
                : 'linear-gradient(135deg, #f97316, #ec4899)',
              border: 'none',
              borderRadius: '1rem',
              padding: '1rem 2rem',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: !answer.trim() ? 'not-allowed' : 'pointer',
              color: !answer.trim() ? '#9ca3af' : 'white',
              transition: 'all 0.3s ease',
              boxShadow: !answer.trim() 
                ? '0 4px 15px rgba(0, 0, 0, 0.1)' 
                : '0 10px 25px rgba(249, 115, 22, 0.3)',
              opacity: !answer.trim() ? 0.5 : 1
            }}
            onMouseEnter={(e) => {
              if (answer.trim()) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 15px 35px rgba(249, 115, 22, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              if (answer.trim()) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 10px 25px rgba(249, 115, 22, 0.3)';
              }
            }}
          >
            {isLastQuestion ? 'Complete →' : 'Next →'}
          </button>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-3deg); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
};

export default QuestionPage;
