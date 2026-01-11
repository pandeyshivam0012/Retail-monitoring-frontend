import { useState, useMemo, useCallback } from 'react';
import { FiLock, FiRefreshCw } from 'react-icons/fi';
import { FiSearch } from '@/assets';

const languages = [
  'EN (English)',
  'DE (German)',
  'ES (Spanish)',
  'DE (German)',
  'AE (Arabic)',
  'FR (French)',
  'FA (Persian)',
  'TH (Thai)',
  'HE (Hebrew)',
  'KO (Korean)',
  'BN (Bengali)',
  'TA (Tamil)',
];

const ChangeLanguage = () => {
  const [selected, setSelected] = useState('EN (English)');
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredLanguages = useMemo(() => {
    if (!searchQuery.trim()) return languages;
    
    const query = searchQuery.toLowerCase().trim();
    return languages.filter(lang => 
      lang.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleSearch = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  const handleLanguageSelect = useCallback((lang) => {
    setSelected(lang);
  }, []);
  const handleRefresh = useCallback(() => {
    setSearchQuery('');
    setSelected('EN (English)');
  }, []);

  return (
    <div className="w-150 mx-auto">
      <div className="relative mb-3">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5" />
        <input
          type="text"
          placeholder="Search Language"
          value={searchQuery}
          onChange={handleSearch}
          className="w-full pl-9 pr-10 py-2 text-xs rounded-full bg-blue-50 focus:outline-none border border-transparent"
        />
        <button
          onClick={handleRefresh}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-blue-100 transition-colors"
          title="Clear search and reset"
        >
          <FiRefreshCw className="text-gray-500 w-3.5 h-3.5 hover:text-gray-700" />
        </button>
      </div>
      <div className="mb-4">
        <div className="space-y-0.5">
          {filteredLanguages.map((lang, index) => (
            <div 
              key={`${lang}-${index}`}
              className={`
                flex items-center justify-between px-4 py-1.5 rounded cursor-pointer group
                ${selected === lang 
                  ? 'bg-blue-50' 
                  : 'hover:bg-gray-50'
                }
              `}
              onClick={() => handleLanguageSelect(lang)}
            >
              <div className={`
                w-3 h-3 rounded-full border flex items-center justify-center flex-shrink-0
                ${selected === lang 
                  ? 'border-blue-600 bg-blue-600' 
                  : 'border-gray-400 group-hover:border-gray-500'
                }
              `}>
                {selected === lang && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                )}
              </div>
              <span className="text-xs text-gray-800">
                {lang}
              </span>
            </div>
          ))}
        </div>
        
        {filteredLanguages.length === 0 && searchQuery.trim() && (
          <div className="text-center py-3 text-gray-500 text-xs">
            No languages found
          </div>
        )}
      </div>
      <div className="flex justify-center pt-2">
        <button className="px-4 py-2 text-xs rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors">
          Change Language
        </button>
      </div>
    </div>
  );
};

export default ChangeLanguage;