import React, { useState, useMemo } from 'react';
import type { QuizQuestion } from '../types';
import ContentDisplay from './ContentDisplay';
import { SparklesIcon } from './Icons';
import ReactMarkdown from 'react-markdown';

interface QuizDisplayProps {
  questions: QuizQuestion[];
}

const markdownComponents = {
    // Remove the default <p> wrapper to avoid invalid HTML nesting inside buttons/headings
    p: ({node, ...props}) => <>{props.children}</>,
    code: ({node, inline, className, children, ...props}) => {
        // Style inline code snippets
        return <code className="bg-gray-800 text-amber-300 rounded-md px-1.5 py-0.5 font-mono text-base" {...props}>{children}</code>;
    }
};

const QuizDisplay: React.FC<QuizDisplayProps> = ({ questions }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [questions, currentQuestionIndex]);

  const handleOptionSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === currentQuestion.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizCompleted(true);
    }
  };
  
  const handleRestart = () => {
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setIsAnswered(false);
      setScore(0);
      setQuizCompleted(false);
  }

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-gray-700 hover:bg-gray-600';
    }
    if (option === currentQuestion.correctAnswer) {
      return 'bg-green-600/60 border-green-500 text-white';
    }
    if (option === selectedOption && option !== currentQuestion.correctAnswer) {
      return 'bg-red-600/60 border-red-500 text-white';
    }
    return 'bg-gray-800/50 text-gray-500 cursor-not-allowed';
  };

  if (quizCompleted) {
    return (
      <div className="text-center p-6 flex flex-col items-center">
        <h2 className="text-3xl font-bold text-gray-100 mb-4">Hoàn thành!</h2>
        <p className="text-xl text-gray-300 mb-6">
          Bạn đã trả lời đúng <span className="font-bold text-cyan-400">{score}</span> trên <span className="font-bold text-cyan-400">{questions.length}</span> câu hỏi.
        </p>
        <button
          onClick={handleRestart}
          className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-md shadow-sm hover:bg-purple-700 transition-colors"
        >
          Làm lại
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 rounded-lg p-6 sm:p-8 space-y-6">
      <div>
        <p className="text-base text-gray-400 mb-2">Câu hỏi {currentQuestionIndex + 1} / {questions.length}</p>
        <div className="text-2xl font-semibold text-gray-100 leading-relaxed">
            <ReactMarkdown components={markdownComponents}>
                {currentQuestion.question}
            </ReactMarkdown>
        </div>
      </div>
      <div className="space-y-4">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionSelect(option)}
            disabled={isAnswered}
            className={`w-full text-left p-4 rounded-md border border-transparent transition-colors duration-200 ${getButtonClass(option)}`}
          >
            <ReactMarkdown components={markdownComponents}>
                {option}
            </ReactMarkdown>
          </button>
        ))}
      </div>
      {isAnswered && (
        <div className="animate-fade-in">
            <div className="mt-6 p-4 bg-black/50 rounded-md border border-gray-700">
              <h4 className="font-bold text-lg mb-2 flex items-center gap-2 text-cyan-300">
                <SparklesIcon />
                <span>Giải thích</span>
              </h4>
              <ContentDisplay content={currentQuestion.explanation} />
            </div>
            <button
              onClick={handleNextQuestion}
              className="w-full mt-6 px-4 py-3 bg-blue-600 text-white font-semibold rounded-md shadow-sm hover:bg-blue-700 transition-colors"
            >
              {currentQuestionIndex < questions.length - 1 ? 'Câu tiếp theo' : 'Hoàn thành'}
            </button>
        </div>
      )}
    </div>
  );
};

export default QuizDisplay;