import { useState, useEffect } from 'react';
import FAQItem from './FAQItem';
import faqData from '../data/faqData';

const FAQList = ({ toggleDarkMode, darkMode }) => {
  const [openId, setOpenId] = useState(null);
  const [expandAll, setExpandAll] = useState(false);

  const toggleItem = (id) => {
    if (expandAll) {
      setExpandAll(false);
    }
    setOpenId((prevId) => {
      if (prevId === id) {
        return null;
      }
      return id;
    });
  };

  const toggleExpandAll = () => {
    setExpandAll((prev) => !prev);
    setOpenId(null);
  };

  useEffect(() => {
    if (openId && typeof window !== 'undefined') {
      setTimeout(() => {
        const element = document.getElementById(`faq-item-${openId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [openId]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-3xl font-bold bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 text-transparent bg-clip-text text-center sm:text-left w-full sm:w-auto">Frequently Asked Questions</h2>
        <div className="flex items-center space-x-4">
          <button
            className="flex items-center w-36 gap-2 px-4 py-2 text-sm font-medium text-white bg-linear-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 rounded-lg shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all duration-300 cursor-pointer"
            onClick={toggleExpandAll}
          >
            <i className={`bx ${expandAll ? 'bx-shrink-left' : 'bx-expand-left'} text-lg`}></i>
            <span>{expandAll ? 'Collapse All' : 'Expand All'}</span>
          </button>
          <button
            onClick={toggleDarkMode}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-linear-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-900 dark:text-gray-200 text-gray-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-all duration-300 cursor-pointer"
          >
            <i className={`bx text-xl ${darkMode ? 'bx-sun text-yellow-400' : 'bx-moon'}`}></i>
          </button>
        </div>
      </div>
      <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg shadow-md border border-indigo-500/50 dark:border-indigo-800/50 overflow-hidden transition-all duration-300">
        {faqData.map((item) => (
          <FAQItem key={item.idx} item={item} onClick={toggleItem} open={expandAll || openId === item.id} />
        ))}
      </div>
    </div>
  );
};

export default FAQList;
