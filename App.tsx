import React, { useState, useCallback } from 'react';
import TopicSelector from './components/TopicSelector';
import ContentDisplay from './components/ContentDisplay';
import QuizDisplay from './components/QuizDisplay';
import { generateExplanation, generateQuiz } from './services/geminiService';
import type { QuizQuestion } from './types';
import { topicsData } from './constants';
import { SparklesIcon, QuizIcon, ClearIcon, LoadingIcon, LogoIcon } from './components/Icons';

type Mode = 'explanation' | 'quiz' | null;
type Difficulty = 'Dễ' | 'Trung bình' | 'Khó';

const App: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<string>(topicsData[0].topics[0]);
  const [difficulty, setDifficulty] = useState<Difficulty>('Trung bình');
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [content, setContent] = useState<string | null>(null);
  const [quiz, setQuiz] = useState<QuizQuestion[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>(null);
  const [explanationCache, setExplanationCache] = useState<Map<string, string>>(new Map());


  const handleTopicChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedTopic(event.target.value);
    clearContent();
  };

  const handleDifficultyChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setDifficulty(event.target.value as Difficulty);
    clearContent();
  };

  const handleQuestionCountChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setQuestionCount(Number(event.target.value));
    clearContent();
  };

  const clearContent = () => {
    setContent(null);
    setQuiz(null);
    setError(null);
    setMode(null);
  };
  
  const handleGenerateExplanation = useCallback(async () => {
    setQuiz(null);
    setError(null);
    setMode('explanation');

    if (explanationCache.has(selectedTopic)) {
      setContent(explanationCache.get(selectedTopic)!);
      return;
    }

    setIsLoading(true);
    setContent(null);
    try {
      const explanation = await generateExplanation(selectedTopic);
      setContent(explanation);
      setExplanationCache(prevCache => new Map(prevCache).set(selectedTopic, explanation));
    } catch (e) {
      setError('Đã xảy ra lỗi khi tạo giải thích. Vui lòng thử lại.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [selectedTopic, explanationCache]);

  const handleGenerateQuiz = useCallback(async () => {
    clearContent();
    setIsLoading(true);
    setMode('quiz');
    try {
      const quizData = await generateQuiz(selectedTopic, questionCount, difficulty);
      if (quizData && quizData.length > 0) {
        setQuiz(quizData);
      } else {
        setError('Không thể tạo câu hỏi trắc nghiệm. Vui lòng thử chủ đề khác hoặc thử lại.');
      }
    } catch (e) {
      setError('Đã xảy ra lỗi khi tạo câu hỏi trắc nghiệm. Vui lòng thử lại.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [selectedTopic, questionCount, difficulty]);
  
  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans text-lg">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-2">
                <LogoIcon className="w-12 h-12 text-cyan-400" />
                <h1 className="text-5xl font-bold text-gray-50">C#/.NET Mentor</h1>
            </div>
          <p className="text-gray-400">Chọn một chủ đề để học hoặc tự kiểm tra kiến thức với AI.</p>
        </header>

        <main>
          <div className="bg-gray-900 rounded-lg shadow-xl p-6 mb-8">
            <div className="grid grid-cols-1 gap-y-6">
              <div>
                <label htmlFor="topic-select" className="block text-base font-medium text-gray-300 mb-2">
                  Chọn chủ đề C#/.NET:
                </label>
                <TopicSelector
                  selectedTopic={selectedTopic}
                  onChange={handleTopicChange}
                  disabled={isLoading}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="difficulty-select" className="block text-base font-medium text-gray-300 mb-2">
                    Độ khó:
                  </label>
                  <select
                    id="difficulty-select"
                    value={difficulty}
                    onChange={handleDifficultyChange}
                    disabled={isLoading}
                    className="block w-full pl-3 pr-10 py-2.5 text-base bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm disabled:bg-gray-800/50 disabled:text-gray-400 disabled:cursor-not-allowed"
                  >
                    <option value="Dễ">Dễ</option>
                    <option value="Trung bình">Trung bình</option>
                    <option value="Khó">Khó</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="count-select" className="block text-base font-medium text-gray-300 mb-2">
                    Số câu hỏi:
                  </label>
                  <select
                    id="count-select"
                    value={questionCount}
                    onChange={handleQuestionCountChange}
                    disabled={isLoading}
                    className="block w-full pl-3 pr-10 py-2.5 text-base bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm disabled:bg-gray-800/50 disabled:text-gray-400 disabled:cursor-not-allowed"
                  >
                    <option value={5}>5 câu</option>
                    <option value={10}>10 câu</option>
                    <option value={15}>15 câu</option>
                    <option value={20}>20 câu</option>
                    <option value={25}>25 câu</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <button
                onClick={handleGenerateExplanation}
                disabled={isLoading}
                className="col-span-1 sm:col-span-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white font-semibold rounded-md shadow-lg hover:bg-blue-700 disabled:bg-blue-500/50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading && mode === 'explanation' ? <LoadingIcon /> : <SparklesIcon />}
                <span>Giải thích</span>
              </button>
              <button
                onClick={handleGenerateQuiz}
                disabled={isLoading}
                className="col-span-1 sm:col-span-1 flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 text-white font-semibold rounded-md shadow-lg hover:bg-purple-700 disabled:bg-purple-500/50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading && mode === 'quiz' ? <LoadingIcon /> : <QuizIcon />}
                <span>Tạo Quiz</span>
              </button>
               <button
                onClick={clearContent}
                disabled={isLoading || (!content && !quiz && !error)}
                className="col-span-1 sm:col-span-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-700 text-white font-semibold rounded-md shadow-lg hover:bg-gray-600 disabled:bg-gray-600/50 disabled:cursor-not-allowed transition-colors"
              >
                <ClearIcon />
                <span>Dọn dẹp</span>
              </button>
          </div>

          <div className="min-h-[400px] bg-gray-900 rounded-lg p-6 sm:p-8 relative">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 rounded-lg z-10">
                <div className="flex flex-col items-center">
                  <LoadingIcon className="h-10 w-10" />
                  <span className="mt-4 text-gray-300">AI đang suy nghĩ...</span>
                </div>
              </div>
            )}
            {error && <div className="text-red-400 bg-red-900/50 p-4 rounded-md">{error}</div>}
            {content && <ContentDisplay content={content} />}
            {quiz && <QuizDisplay questions={quiz} />}
            {!isLoading && !content && !quiz && !error && (
              <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <SparklesIcon className="h-10 w-10" />
                <p className="mt-4">Chọn một chủ đề và yêu cầu AI giải thích hoặc tạo câu hỏi.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;