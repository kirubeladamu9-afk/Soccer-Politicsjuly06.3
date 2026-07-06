import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from './Nav';

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'am', label: 'አማርኛ' },
];

export default function Header1({ variant }) {
  const [mobileToggle, setMobileToggle] = useState(false);
  const [isSticky, setIsSticky] = useState();
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [activeLang, setActiveLang] = useState('am');
  const [langOpen, setLangOpen] = useState(false);

  const handleLangSelect = (code) => {
    setActiveLang(code);
    setLangOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      if (currentScrollPos > prevScrollPos) {
        setIsSticky('cs-gescout_sticky'); // Scrolling down
      } else if (currentScrollPos !== 0) {
        setIsSticky('cs-gescout_show cs-gescout_sticky'); // Scrolling up
      } else {
        setIsSticky();
      }
      setPrevScrollPos(currentScrollPos); // Update previous scroll position
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll); // Cleanup the event listener
    };
  }, [prevScrollPos]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.cs_lang_switch')) {
        setLangOpen(false);
      }
    };

    if (langOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [langOpen]);

  return (
    <div>
    <header
      className={`cs_site_header header_style_2 cs_style_1 ${
        variant ? variant : ''
      } cs_sticky_header cs_site_header_full_width ${
        mobileToggle ? 'cs_mobile_toggle_active' : ''
      } ${isSticky ? isSticky : ''}`}
    >
      <div className="cs_main_header">
        <div className="container">
          <div className="cs_main_header_in">
            <div className="cs_main_header_left">
            <Link className="cs_site_branding" to="">
                <img src="/public/assets/images/logo/sports-politics-logo.webp" alt="Football & Politics" width="200" height="80" />
              </Link>
              </div>
              <div className="cs_main_header_center">
                <div className="cs_nav cs_primary_font fw-medium">
                  <span
                    className={
                      mobileToggle
                        ? 'cs-munu_toggle cs_teggle_active'
                        : 'cs-munu_toggle'
                    }
                    onClick={() => setMobileToggle(!mobileToggle)}
                  >
                    <span></span>
                  </span>
                  <Nav setMobileToggle={setMobileToggle} />
                </div>
            </div>
            <div className="cs_main_header_right">
              <div className="header-btn d-flex align-items-center gap-3">
                <div className="cs_lang_switch position-relative">
                  <button
                    type="button"
                    className="cs_lang_toggle d-flex align-items-center"
                    aria-label="Switch language"
                    onClick={() => setLangOpen((prev) => !prev)}
                  >
                    <i className="bi bi-globe2 me-1"></i>
                    {LANGUAGES.find((l) => l.code === activeLang)?.label}
                    <i className="bi bi-chevron-down ms-1"></i>
                  </button>
                  {langOpen && (
                    <ul className="cs_lang_dropdown">
                      {LANGUAGES.map((lang) => (
                        <li key={lang.code}>
                          <button
                            type="button"
                            className={lang.code === activeLang ? 'active' : ''}
                            onClick={() => handleLangSelect(lang.code)}
                          >
                            {lang.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="header-button">
                    <Link to="" className="theme-btn">
                        <span>
                            Subscribe
                            <i className="bi bi-arrow-right"></i>
                        </span>
                    </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
    </div>

  );
}
