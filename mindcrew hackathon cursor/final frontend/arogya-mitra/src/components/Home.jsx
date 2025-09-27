import { useState } from 'react';

const Home = ({ onTestYourself }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('english');

  const translations = {
    english: {
      title: 'Arogya Mitra',
      subtitle: 'Your Health Companion',
      description: 'Get personalized health insights and symptom analysis in your preferred language',
      testButton: 'Test Yourself',
      selectLanguage: 'Select Language',
      features: {
        title: 'How it works',
        step1: 'Describe your symptoms',
        step2: 'Answer simple questions',
        step3: 'Get health insights',
        step4: 'Find nearby doctors'
      }
    },
    hindi: {
      title: 'आरोग्य मित्र',
      subtitle: 'आपका स्वास्थ्य साथी',
      description: 'अपनी पसंदीदा भाषा में व्यक्तिगत स्वास्थ्य जानकारी और लक्षण विश्लेषण प्राप्त करें',
      testButton: 'अपना परीक्षण करें',
      selectLanguage: 'भाषा चुनें',
      features: {
        title: 'यह कैसे काम करता है',
        step1: 'अपने लक्षणों का वर्णन करें',
        step2: 'सरल प्रश्नों के उत्तर दें',
        step3: 'स्वास्थ्य जानकारी प्राप्त करें',
        step4: 'पास के डॉक्टर खोजें'
      }
    }
  };

  const currentLang = translations[selectedLanguage];

  const handleLanguageChange = (lang) => {
    setSelectedLanguage(lang);
  };

  const handleTestYourself = () => {
    if (onTestYourself) {
      onTestYourself();
    } else {
      console.log('Navigate to symptom checker');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f0fdf4 100%)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 1
      }}>
        <div style={{
          position: 'absolute',
          top: '-160px',
          right: '-160px',
          width: '384px',
          height: '384px',
          background: 'linear-gradient(135deg, #fed7aa, #fbb6ce)',
          borderRadius: '50%',
          opacity: 0.2,
          animation: 'float 6s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          top: '33%',
          left: '-160px',
          width: '320px',
          height: '320px',
          background: 'linear-gradient(135deg, #93c5fd, #c084fc)',
          borderRadius: '50%',
          opacity: 0.2,
          animation: 'float-delayed 8s ease-in-out infinite'
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: 0,
          right: '25%',
          width: '256px',
          height: '256px',
          background: 'linear-gradient(135deg, #86efac, #5eead4)',
          borderRadius: '50%',
          opacity: 0.2,
          animation: 'float-slow 10s ease-in-out infinite'
        }}></div>
      </div>

      {/* Main Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem 1rem'
      }}>
        {/* Header Section */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{
            display: 'inline-block',
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #fb923c, #ec4899)',
            padding: '4px',
            borderRadius: '1rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '0.75rem',
              padding: '1rem 2rem'
            }}>
              <h1 style={{
                fontSize: 'clamp(2.5rem, 8vw, 4rem)',
                fontWeight: '900',
                background: 'linear-gradient(135deg, #f97316, #ec4899)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                margin: 0,
                textShadow: '0 0 20px rgba(251, 146, 60, 0.5)',
                animation: 'title-glow 3s ease-in-out infinite'
              }}>
                {currentLang.title}
              </h1>
            </div>
          </div>
          
          <p style={{
            fontSize: 'clamp(1.5rem, 4vw, 2rem)',
            fontWeight: '600',
            color: '#374151',
            marginBottom: '1.5rem',
            animation: 'fade-in-up 1s ease-out'
          }}>
            {currentLang.subtitle}
          </p>
          
          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
            color: '#6b7280',
            maxWidth: '768px',
            margin: '0 auto',
            lineHeight: '1.6',
            animation: 'fade-in-up-delay 1s ease-out 0.3s both'
          }}>
            {currentLang.description}
          </p>
        </div>

        {/* Language Selection */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1.5rem',
            padding: '8px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            animation: 'slide-up 1s ease-out 0.6s both'
          }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => handleLanguageChange('english')}
                style={{
                  padding: '1rem 2rem',
                  borderRadius: '1rem',
                  fontWeight: '700',
                  fontSize: '1.125rem',
                  transition: 'all 0.5s ease',
                  transform: selectedLanguage === 'english' ? 'scale(1.05)' : 'scale(1)',
                  background: selectedLanguage === 'english' 
                    ? 'linear-gradient(135deg, #f97316, #ec4899)' 
                    : 'transparent',
                  color: selectedLanguage === 'english' ? 'white' : '#6b7280',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: selectedLanguage === 'english' 
                    ? '0 10px 25px -5px rgba(0, 0, 0, 0.1)' 
                    : 'none'
                }}
                onMouseEnter={(e) => {
                  if (selectedLanguage !== 'english') {
                    e.target.style.color = '#f97316';
                    e.target.style.background = '#fef3c7';
                    e.target.style.transform = 'scale(1.05)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedLanguage !== 'english') {
                    e.target.style.color = '#6b7280';
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'scale(1)';
                  }
                }}
              >
                🇺🇸 English
              </button>
              <button
                onClick={() => handleLanguageChange('hindi')}
                style={{
                  padding: '1rem 2rem',
                  borderRadius: '1rem',
                  fontWeight: '700',
                  fontSize: '1.125rem',
                  transition: 'all 0.5s ease',
                  transform: selectedLanguage === 'hindi' ? 'scale(1.05)' : 'scale(1)',
                  background: selectedLanguage === 'hindi' 
                    ? 'linear-gradient(135deg, #f97316, #ec4899)' 
                    : 'transparent',
                  color: selectedLanguage === 'hindi' ? 'white' : '#6b7280',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: selectedLanguage === 'hindi' 
                    ? '0 10px 25px -5px rgba(0, 0, 0, 0.1)' 
                    : 'none'
                }}
                onMouseEnter={(e) => {
                  if (selectedLanguage !== 'hindi') {
                    e.target.style.color = '#f97316';
                    e.target.style.background = '#fef3c7';
                    e.target.style.transform = 'scale(1.05)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedLanguage !== 'hindi') {
                    e.target.style.color = '#6b7280';
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'scale(1)';
                  }
                }}
              >
                🇮🇳 हिंदी
              </button>
            </div>
          </div>
        </div>

        {/* Healthcare Icons Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          marginBottom: '4rem'
        }}>
          {[
            { icon: '👨‍⚕️', label: 'Doctor', color: 'linear-gradient(135deg, #60a5fa, #3b82f6)' },
            { icon: '🏥', label: 'Hospital', color: 'linear-gradient(135deg, #4ade80, #22c55e)' },
            { icon: '💊', label: 'Medicine', color: 'linear-gradient(135deg, #a78bfa, #8b5cf6)' },
            { icon: '💚', label: 'Wellness', color: 'linear-gradient(135deg, #f472b6, #ec4899)' }
          ].map((item, index) => (
            <div 
              key={index}
              style={{
                textAlign: 'center',
                animation: `bounce-in 0.8s ease-out ${index * 0.2}s both`
              }}
            >
              <div style={{
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                borderRadius: '1.5rem',
                padding: '2rem',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.5s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1) translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.1)';
              }}
              >
                <div style={{
                  fontSize: '3.75rem',
                  marginBottom: '1rem',
                  background: item.color,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  {item.icon}
                </div>
                <p style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#374151',
                  margin: 0
                }}>
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* How it Works Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          borderRadius: '1.5rem',
          padding: '3rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          marginBottom: '4rem',
          animation: 'slide-up-delay 1s ease-out 0.9s both'
        }}>
          <h2 style={{
            fontSize: 'clamp(1.875rem, 4vw, 2.5rem)',
            fontWeight: '700',
            textAlign: 'center',
            color: '#1f2937',
            marginBottom: '3rem',
            background: 'linear-gradient(135deg, #1f2937, #4b5563)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            {currentLang.features.title}
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { step: '1', text: currentLang.features.step1, color: 'linear-gradient(135deg, #fb923c, #ef4444)' },
              { step: '2', text: currentLang.features.step2, color: 'linear-gradient(135deg, #60a5fa, #6366f1)' },
              { step: '3', text: currentLang.features.step3, color: 'linear-gradient(135deg, #4ade80, #10b981)' },
              { step: '4', text: currentLang.features.step4, color: 'linear-gradient(135deg, #a78bfa, #ec4899)' }
            ].map((item, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <div style={{
                  background: item.color,
                  borderRadius: '50%',
                  width: '80px',
                  height: '80px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1)';
                  e.currentTarget.style.boxShadow = '0 20px 40px -10px rgba(0, 0, 0, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.1)';
                }}
                >
                  <span style={{
                    fontSize: '1.875rem',
                    fontWeight: '900',
                    color: 'white'
                  }}>
                    {item.step}
                  </span>
                </div>
                <p style={{
                  color: '#374151',
                  fontWeight: '600',
                  fontSize: '1.125rem',
                  margin: 0,
                  transition: 'color 0.3s ease'
                }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Test Yourself Button */}
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={handleTestYourself}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem 3rem',
              fontSize: '1.5rem',
              fontWeight: '700',
              color: 'white',
              background: 'linear-gradient(135deg, #f97316, #ec4899, #8b5cf6)',
              borderRadius: '1rem',
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              transition: 'all 0.5s ease',
              animation: 'pulse-glow 2s ease-in-out infinite',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 35px 60px -12px rgba(0, 0, 0, 0.35)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span>{currentLang.testButton}</span>
              <span style={{ fontSize: '1.875rem' }}>🚀</span>
            </span>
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
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
        
        @keyframes title-glow {
          0%, 100% { text-shadow: 0 0 20px rgba(251, 146, 60, 0.5); }
          50% { text-shadow: 0 0 30px rgba(251, 146, 60, 0.8), 0 0 40px rgba(236, 72, 153, 0.6); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in-up-delay {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up-delay {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes bounce-in {
          0% { opacity: 0; transform: scale(0.3) translateY(-50px); }
          50% { opacity: 1; transform: scale(1.05) translateY(0); }
          70% { transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(251, 146, 60, 0.4); }
          50% { box-shadow: 0 0 40px rgba(251, 146, 60, 0.8), 0 0 60px rgba(236, 72, 153, 0.6); }
        }
      `}</style>
    </div>
  );
};

export default Home;