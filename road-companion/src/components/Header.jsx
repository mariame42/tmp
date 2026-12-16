import { Globe } from 'lucide-react';
import '../styles/Header.css';

const languages = [
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
  { code: 'ur', label: 'اردو' },
  { code: 'hi', label: 'हिन्दी' },
];

function Header({ language, setLanguage }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="logo">صديق الدرب · AL AIN</h1>
        </div>
        <nav className="language-selector">
          <div className="language-dropdown">
            <Globe size={20} />
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`lang-btn ${language === lang.code ? 'active' : ''}`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
