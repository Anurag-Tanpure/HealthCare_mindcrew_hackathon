import { useState } from 'react';
import Home from './components/Home';
import QuestionFlow from './components/QuestionFlow';
import ResultsPage from './components/ResultsPage';
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [assessmentAnswers, setAssessmentAnswers] = useState({});

  const handleStartAssessment = () => {
    setCurrentPage('questions');
  };

  const handleAssessmentComplete = (answers) => {
    setAssessmentAnswers(answers);
    setCurrentPage('results');
  };

  const handleStartOver = () => {
    setAssessmentAnswers({});
    setCurrentPage('questions');
  };

  const handleBackToHome = () => {
    setAssessmentAnswers({});
    setCurrentPage('home');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onTestYourself={handleStartAssessment} />;
      case 'questions':
        return <QuestionFlow onComplete={handleAssessmentComplete} onBackToHome={handleBackToHome} />;
      case 'results':
        return (
          <ResultsPage 
            answers={assessmentAnswers} 
            onStartOver={handleStartOver} 
            onBackToHome={handleBackToHome} 
          />
        );
      default:
        return <Home onTestYourself={handleStartAssessment} />;
    }
  };

  return (
    <div className="App">
      {renderCurrentPage()}
    </div>
  );
}

export default App;
