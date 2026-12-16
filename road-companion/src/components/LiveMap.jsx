import { MapPin, Flame, Droplets, AlertTriangle } from 'lucide-react';
import '../styles/LiveMap.css';

const content = {
  ar: {
    title: 'خريطة السلامة الحية',
    subtitle: 'موقع السائق والمسار المظلل ومناطق الحرارة والاستراحات والمناطق الخطرة.',
    hint: 'اضغط على أي نقطة لترى ما يراه الذكاء الاصطناعي',
    layers: {
      shadedRoute: 'المسار المظلل',
      heatZones: 'مناطق الحرارة',
      restAreas: 'الاستراحات',
      accidents: 'مناطق الحوادث',
      you: 'أنت',
    },
    areas: ['المقام', 'الفعة', 'وسط مدينة العين', 'زاخر'],
  },
  en: {
    title: 'Live Safety Map',
    subtitle: 'Rider location, shaded route, heat zones, rest areas and accident zones.',
    hint: 'Click any point to see what AI sees',
    layers: {
      shadedRoute: 'Shaded Route',
      heatZones: 'Heat Zones',
      restAreas: 'Rest Areas',
      accidents: 'Accident Zones',
      you: 'You',
    },
    areas: ['Al Qam', 'Al Faya', 'Downtown', 'Zakher'],
  },
  ur: {
    title: 'لائیو حفاظت کے نقشے',
    subtitle: 'سائق کی جگہ، سایہ والا راستہ، گرمی کے زونز، آرام کے علاقے اور حادثے کے علاقے۔',
    hint: 'کسی بھی نقطے پر کلک کریں',
    layers: {
      shadedRoute: 'سایہ والا راستہ',
      heatZones: 'گرمی کے زونز',
      restAreas: 'آرام کے علاقے',
      accidents: 'حادثے کے علاقے',
      you: 'آپ',
    },
    areas: ['القام', 'الفعة', 'وسط المدينة', 'زاخر'],
  },
  hi: {
    title: 'लाइव सुरक्षा मानचित्र',
    subtitle: 'सवार का स्थान, छायादार मार्ग, गर्म क्षेत्र, विश्राम क्षेत्र और दुर्घटना क्षेत्र।',
    hint: 'किसी भी बिंदु पर क्लिक करें',
    layers: {
      shadedRoute: 'छायादार मार्ग',
      heatZones: 'गर्म क्षेत्र',
      restAreas: 'विश्राम क्षेत्र',
      accidents: 'दुर्घटना क्षेत्र',
      you: 'आप',
    },
    areas: ['अल कम', 'अल फाया', 'डाउनटाउन', 'ज़ाखर'],
  },
};

function LiveMap({ language }) {
  const text = content[language] || content.ar;

  const mapLayers = [
    { label: text.layers.shadedRoute, icon: Droplets, color: '#3b82f6' },
    { label: text.layers.heatZones, icon: Flame, color: '#ef4444' },
    { label: text.layers.restAreas, icon: MapPin, color: '#10b981' },
    { label: text.layers.accidents, icon: AlertTriangle, color: '#f59e0b' },
  ];

  return (
    <section className="live-map-section">
      <h2>{text.title}</h2>
      <p className="subtitle">{text.subtitle}</p>

      <div className="map-container">
        <div className="map-placeholder">
          <div className="map-grid">
            {text.areas.map((area, idx) => (
              <div key={idx} className="map-area">
                <MapPin size={32} />
                <span>{area}</span>
              </div>
            ))}
          </div>
          <p className="map-hint">{text.hint}</p>
        </div>
      </div>

      <div className="map-legend">
        {mapLayers.map((layer, idx) => {
          const Icon = layer.icon;
          return (
            <div key={idx} className="legend-item">
              <Icon size={20} style={{ color: layer.color }} />
              <span>{layer.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default LiveMap;
