import FAQList from './components/FAQList';
import { useState, useEffect } from 'react';

const App = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : false;
  });

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-gray-100 to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-300">
      <div className="container mx-auto py-12">
        <header className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl/14 font-extrabold mb-4 bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 inline-block text-transparent bg-clip-text line-height-1.2">FAQ Page</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-medium dark:text-gray-200">Frequently Asked Questions about React</p>
        </header>
      </div>
      <FAQList toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
    </div>
  );
};

export default App;
