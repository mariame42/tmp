import { useState } from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import '../styles/RoutePlanner.css';

const content = {
  ar: {
    title: 'خطط لمسار أكثر أماناً',
    subtitle: 'اختر منطقتين في العين وشاهد الخيارات المظللة.',
    start: 'الانطلاق',
    end: 'الوجهة',
    selectArea: 'اختر منطقة',
    viewRoutes: 'اعرض المسارات',
    areasInfo: 'مناطق متاحة في هذا العرض',
    area_count: 8,
    routeOptions: [
      { name: 'مسار 1 - الطريق المظلل', shade: 85, temp: 32 },
      { name: 'مسار 2 - الطريق الآمن', shade: 70, temp: 38 },
      { name: 'مسار 3 - الطريق السريع', shade: 45, temp: 42 },
    ],
  },
  en: {
    title: 'Plan a Safer Route',
    subtitle: 'Choose two areas in Al Ain and see shaded options.',
    start: 'Departure',
    end: 'Destination',
    selectArea: 'Select area',
    viewRoutes: 'View routes',
    areasInfo: 'areas available in this view',
    area_count: 8,
    routeOptions: [
      { name: 'Route 1 - Shaded Route', shade: 85, temp: 32 },
      { name: 'Route 2 - Safe Route', shade: 70, temp: 38 },
      { name: 'Route 3 - Express Route', shade: 45, temp: 42 },
    ],
  },
  ur: {
    title: 'محفوظ راستہ منصوبہ بنائیں',
    subtitle: 'العین میں دو علاقے منتخب کریں۔',
    start: 'روانگی',
    end: 'منزل',
    selectArea: 'علاقہ منتخب کریں',
    viewRoutes: 'راستے دیکھیں',
    areasInfo: 'علاقے اس ڈسپلے میں دستیاب ہیں',
    area_count: 8,
    routeOptions: [
      { name: 'راستہ 1 - سایہ والا راستہ', shade: 85, temp: 32 },
      { name: 'راستہ 2 - محفوظ راستہ', shade: 70, temp: 38 },
      { name: 'راستہ 3 - تیز رفتار', shade: 45, temp: 42 },
    ],
  },
  hi: {
    title: 'सुरक्षित मार्ग की योजना बनाएं',
    subtitle: 'अल अैन में दो क्षेत्र चुनें।',
    start: 'प्रस्थान',
    end: 'गंतव्य',
    selectArea: 'क्षेत्र चुनें',
    viewRoutes: 'मार्ग देखें',
    areasInfo: 'क्षेत्र उपलब्ध हैं',
    area_count: 8,
    routeOptions: [
      { name: 'मार्ग 1 - छायादार मार्ग', shade: 85, temp: 32 },
      { name: 'मार्ग 2 - सुरक्षित मार्ग', shade: 70, temp: 38 },
      { name: 'मार्ग 3 - एक्सप्रेस मार्ग', shade: 45, temp: 42 },
    ],
  },
};

const areas = ['Al Qam', 'Al Faya', 'Downtown', 'Zakher', 'Al Maqam', 'Al Reef', 'Hili', 'Jabel Hafeet'];

function RoutePlanner({ language, onAreaSelect }) {
  const text = content[language] || content.ar;
  const [startArea, setStartArea] = useState(null);
  const [endArea, setEndArea] = useState(null);
  const [showRoutes, setShowRoutes] = useState(false);

  return (
    <section className="route-planner-section">
      <h2>{text.title}</h2>
      <p className="subtitle">{text.subtitle}</p>

      <div className="planner-container">
        <div className="area-selector">
          <div className="selector-group">
            <label className="selector-label">
              <span className="label-letter">A</span>
              <span className="label-text">{text.start}</span>
            </label>
            <div className="dropdown">
              <button
                className="dropdown-btn"
                onClick={() => setStartArea(startArea ? null : 'open')}
              >
                {startArea ? areas[0] : text.selectArea}
              </button>
              {startArea === 'open' && (
                <div className="dropdown-menu">
                  {areas.map((area) => (
                    <button
                      key={area}
                      className="dropdown-item"
                      onClick={() => {
                        setStartArea(area);
                        onAreaSelect(area);
                      }}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <ArrowRight className="arrow-icon" size={24} />

          <div className="selector-group">
            <label className="selector-label">
              <span className="label-letter">B</span>
              <span className="label-text">{text.end}</span>
            </label>
            <div className="dropdown">
              <button
                className="dropdown-btn"
                onClick={() => setEndArea(endArea ? null : 'open')}
              >
                {endArea ? areas[1] : text.selectArea}
              </button>
              {endArea === 'open' && (
                <div className="dropdown-menu">
                  {areas.map((area) => (
                    <button
                      key={area}
                      className="dropdown-item"
                      onClick={() => {
                        setEndArea(area);
                        onAreaSelect(area);
                      }}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setShowRoutes(!showRoutes)}
        >
          {text.viewRoutes}
        </button>

        <p className="areas-info">
          <span>٨</span> {text.areasInfo}
        </p>

        {showRoutes && (
          <div className="routes-list">
            {text.routeOptions.map((route, idx) => (
              <div key={idx} className="route-option">
                <div className="route-info">
                  <h4>{route.name}</h4>
                  <div className="route-stats">
                    <span>Shade: {route.shade}%</span>
                    <span>Temp: {route.temp}°C</span>
                  </div>
                </div>
                <button className="btn btn-small">Select</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default RoutePlanner;
