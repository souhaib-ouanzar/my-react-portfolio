import { RiSunLine, RiMoonLine } from '@remixicon/react'
import React, { useEffect, useState } from 'react'

const ToggleTheme = () => {
  const [isDarkMode, setIsDark] = useState(true);
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setIsDark(savedTheme === 'dark');
    document.documentElement.classList.toggle('dark',savedTheme === 'dark');
  }, []);
  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDark(newTheme);
    document.documentElement.classList.toggle('dark', newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  return (
    <button className='size-7 flex items-center justify-center hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors rounded-full p-1' onClick={toggleTheme}>
      {isDarkMode ? <RiSunLine /> : <RiMoonLine />}
    </button>
  );
};

export default ToggleTheme