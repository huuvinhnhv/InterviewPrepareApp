import React from 'react';
import { topicsData } from '../constants';

interface TopicSelectorProps {
  selectedTopic: string;
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  disabled: boolean;
}

const TopicSelector: React.FC<TopicSelectorProps> = ({ selectedTopic, onChange, disabled }) => {
  return (
    <select
      id="topic-select"
      value={selectedTopic}
      onChange={onChange}
      disabled={disabled}
      className="block w-full pl-3 pr-10 py-2 text-base bg-gray-800 text-white border-gray-700 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md shadow-sm disabled:bg-gray-900/50 disabled:text-gray-500 disabled:cursor-not-allowed"
    >
      {topicsData.map((category) => (
        <optgroup key={category.category} label={category.category}>
          {category.topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
};

export default TopicSelector;