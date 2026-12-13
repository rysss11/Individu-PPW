export default function Navbar({ activeTab, onChangeTab }) {
  const handleNav = (e, tab) => {
    e.preventDefault();
    onChangeTab(tab);
  };

  return (
    <header className="header">
      <div className="container">
        <a
          href="#destinasi"
          className="logo"
          onClick={(e) => handleNav(e, 'destinasi')}
        >
          jelajah<span>.</span>
        </a>
        <nav className="nav">
          <a
            href="#destinasi"
            className={activeTab === 'destinasi' ? 'active' : ''}
            onClick={(e) => handleNav(e, 'destinasi')}
          >
            Destinasi
          </a>
          <a
            href="#itinerary"
            className={activeTab === 'itinerary' ? 'active' : ''}
            onClick={(e) => handleNav(e, 'itinerary')}
          >
            Itinerary
          </a>
          <a
            href="#tips"
            className={activeTab === 'tips' ? 'active' : ''}
            onClick={(e) => handleNav(e, 'tips')}
          >
            Tips
          </a>
        </nav>
        <a
          href="#itinerary"
          className="header-cta"
          onClick={(e) => handleNav(e, 'itinerary')}
        >
          Rencanakan trip
        </a>
      </div>
    </header>
  );
}
