import { useState } from 'react';
import QuestionPage from './QuestionPage';

const QuestionFlow = ({ onComplete, onBackToHome }) => {
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answers, setAnswers] = useState({});

  const handleNext = (answer) => {
    const newAnswers = { ...answers, [currentQuestion]: answer };
    setAnswers(newAnswers);
    
    if (currentQuestion < 3) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = (answer) => {
    const newAnswers = { ...answers, [currentQuestion]: answer };
    setAnswers(newAnswers);
    
    if (currentQuestion > 1) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleComplete = (answer) => {
    const finalAnswers = { ...answers, [currentQuestion]: answer };
    setAnswers(finalAnswers);
    
    // Process all answers and complete the flow
    console.log('All answers:', finalAnswers);
    onComplete(finalAnswers);
  };

  return (
    <div>
      <QuestionPage
        questionNumber={currentQuestion}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onComplete={handleComplete}
      />
    </div>
  );
};

export default QuestionFlow;
