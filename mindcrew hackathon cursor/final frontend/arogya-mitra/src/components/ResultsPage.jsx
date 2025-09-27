import { useState } from 'react';

const ResultsPage = ({ answers, onStartOver, onBackToHome }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('english');

  const translations = {
    english: {
      title: 'Health Assessment Complete',
      subtitle: 'Based on your responses, here are some recommendations',
      recommendations: [
        'Consult with a healthcare professional for proper diagnosis',
        'Monitor your symptoms and keep a symptom diary',
        'Follow any prescribed medications as directed',
        'Maintain a healthy lifestyle with proper diet and exercise'
      ],
      disclaimer: 'This assessment is for informational purposes only and should not replace professional medical advice.',
      startOver: 'Start New Assessment',
      backToHome: 'Back to Home'
    },
    hindi: {
      title: 'स्वास्थ्य मूल्यांकन पूरा',
      subtitle: 'आपके जवाबों के आधार पर, यहां कुछ सिफारिशें हैं',
      recommendations: [
        'उचित निदान के लिए स्वास्थ्य पेशेवर से परामर्श करें',
        'अपने लक्षणों की निगरानी करें और लक्षण डायरी रखें',
        'निर्धारित दवाओं को निर्देशानुसार लें',
        'उचित आहार और व्यायाम के साथ स्वस्थ जीवनशैली बनाए रखें'
      ],
      disclaimer: 'यह मूल्यांकन केवल सूचनात्मक उद्देश्यों के लिए है और पेशेवर चिकित्सा सलाह का स्थान नहीं ले सकता।',
      startOver: 'नया मूल्यांकन शुरू करें',
      backToHome: 'होम पर वापस जाएं'
    }
  };

  const currentLang = translations[selectedLanguage];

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
          background: 'linear-gradient(135deg, #10b981, #059669)',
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
          background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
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
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: '2rem'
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
        </div>

        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3rem)',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #10b981, #3b82f6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '1rem',
          animation: 'fade-in-up 1s ease-out'
        }}>
          {currentLang.title}
        </h1>

        <p style={{
          fontSize: '1.25rem',
          color: '#6b7280',
          marginBottom: '3rem',
          animation: 'fade-in-up 1s ease-out 0.2s both'
        }}>
          {currentLang.subtitle}
        </p>
      </div>

      {/* Main Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: '800px',
        margin: '0 auto',
        padding: '0 2rem'
      }}>
        {/* Success Icon */}
        <div style={{
          textAlign: 'center',
          marginBottom: '3rem',
          animation: 'bounce-in 1s ease-out 0.5s both'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #10b981, #059669)',
            borderRadius: '50%',
            width: '120px',
            height: '120px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto',
            boxShadow: '0 20px 40px rgba(16, 185, 129, 0.3)',
            animation: 'pulse-success 2s infinite'
          }}>
            <span style={{ fontSize: '4rem' }}>✅</span>
          </div>
        </div>

        {/* Recommendations Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '2rem',
          padding: '3rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          marginBottom: '2rem',
          animation: 'slide-up 1s ease-out 0.7s both'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#1f2937',
            marginBottom: '2rem',
            textAlign: 'center'
          }}>
            Recommendations
          </h2>

          <ul style={{
            listStyle: 'none',
            padding: 0,
            margin: 0
          }}>
            {currentLang.recommendations.map((recommendation, index) => (
              <li key={index} style={{
                display: 'flex',
                alignItems: 'flex-start',
                marginBottom: '1.5rem',
                padding: '1rem',
                background: 'rgba(16, 185, 129, 0.05)',
                borderRadius: '1rem',
                border: '1px solid rgba(16, 185, 129, 0.1)',
                animation: `fade-in-up 0.8s ease-out ${0.9 + index * 0.1}s both`
              }}>
                <div style={{
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  borderRadius: '50%',
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '1rem',
                  flexShrink: 0,
                  marginTop: '2px'
                }}>
                  <span style={{ color: 'white', fontSize: '0.8rem', fontWeight: 'bold' }}>
                    {index + 1}
                  </span>
                </div>
                <p style={{
                  color: '#374151',
                  fontSize: '1rem',
                  lineHeight: '1.6',
                  margin: 0
                }}>
                  {recommendation}
                </p>
              </li>
            ))}
          </ul>

          <div style={{
            background: 'rgba(251, 191, 36, 0.1)',
            border: '1px solid rgba(251, 191, 36, 0.2)',
            borderRadius: '1rem',
            padding: '1.5rem',
            marginTop: '2rem'
          }}>
            <p style={{
              color: '#92400e',
              fontSize: '0.9rem',
              textAlign: 'center',
              margin: 0,
              fontWeight: '500'
            }}>
              ⚠️ {currentLang.disclaimer}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
          <button
            onClick={onStartOver}
            style={{
              background: 'linear-gradient(135deg, #f97316, #ec4899)',
              border: 'none',
              borderRadius: '1rem',
              padding: '1rem 2rem',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              color: 'white',
              transition: 'all 0.3s ease',
              boxShadow: '0 10px 25px rgba(249, 115, 22, 0.3)',
              animation: 'fade-in-up 1s ease-out 1.2s both'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 15px 35px rgba(249, 115, 22, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 10px 25px rgba(249, 115, 22, 0.3)';
            }}
          >
            {currentLang.startOver}
          </button>

          <button
            onClick={onBackToHome}
            style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              border: 'none',
              borderRadius: '1rem',
              padding: '1rem 2rem',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              color: '#374151',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
              animation: 'fade-in-up 1s ease-out 1.3s both'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
            }}
          >
            {currentLang.backToHome}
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
        
        @keyframes bounce-in {
          0% { opacity: 0; transform: scale(0.3) translateY(-50px); }
          50% { opacity: 1; transform: scale(1.05) translateY(0); }
          70% { transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes pulse-success {
          0%, 100% { transform: scale(1); box-shadow: 0 20px 40px rgba(16, 185, 129, 0.3); }
          50% { transform: scale(1.05); box-shadow: 0 25px 50px rgba(16, 185, 129, 0.4); }
        }
      `}</style>
    </div>
  );
};

export default ResultsPage;
