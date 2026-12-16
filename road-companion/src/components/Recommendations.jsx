import { AlertTriangle, Droplets, MapPin, Navigation } from 'lucide-react';
import '../styles/Recommendations.css';

const content = {
  ar: {
    title: 'توصيات الذكاء الاصطناعي',
    subtitle: 'إجراءات فورية لهذه الوردية',
    recommendations: [
      { text: 'خذ استراحة الآن', icon: 'alert' },
      { text: 'تم رصد حرارة شديدة', icon: 'heat' },
      { text: 'اشرب الماء فوراً', icon: 'water' },
      { text: 'أقرب استراحة مظللة', icon: 'location' },
      { text: 'نقطة مياه المقام', icon: 'water' },
      { text: 'يوجد مسار أكثر أماناً', icon: 'route' },
    ],
    exploreCTA: 'استكشف الخريطة الحية',
    impactCTA: 'شاهد الأثر',
  },
  en: {
    title: 'AI Recommendations',
    subtitle: 'Immediate actions for this shift',
    recommendations: [
      { text: 'Take a break now', icon: 'alert' },
      { text: 'Extreme heat detected', icon: 'heat' },
      { text: 'Drink water immediately', icon: 'water' },
      { text: 'Nearest shaded rest area', icon: 'location' },
      { text: 'Water point in Al Qam', icon: 'water' },
      { text: 'Safer route available', icon: 'route' },
    ],
    exploreCTA: 'Explore live map',
    impactCTA: 'See impact',
  },
  ur: {
    title: 'AI کی سفارشات',
    subtitle: 'فوری اقدام',
    recommendations: [
      { text: 'ابھی وقفہ لیں', icon: 'alert' },
      { text: 'شدید گرمی دریافت ہوئی', icon: 'heat' },
      { text: 'فوری طور پر پانی پیں', icon: 'water' },
      { text: 'قریب ترین سایہ والا علاقہ', icon: 'location' },
      { text: 'پانی کا نقطہ', icon: 'water' },
      { text: 'محفوظ راستہ دستیاب ہے', icon: 'route' },
    ],
    exploreCTA: 'ڈاکومیٹری ملاحظہ کریں',
    impactCTA: 'اثر دیکھیں',
  },
  hi: {
    title: 'एआई की सिफारिशें',
    subtitle: 'इस शिफ्ट के लिए तत्काल कार्रवाई',
    recommendations: [
      { text: 'अभी ब्रेक लें', icon: 'alert' },
      { text: 'अत्यधिक गर्मी का पता चला', icon: 'heat' },
      { text: 'तुरंत पानी पिएं', icon: 'water' },
      { text: 'निकटतम छायादार विश्राम क्षेत्र', icon: 'location' },
      { text: 'पानी का बिंदु', icon: 'water' },
      { text: 'सुरक्षित मार्ग उपलब्ध है', icon: 'route' },
    ],
    exploreCTA: 'लाइव मानचित्र देखें',
    impactCTA: 'प्रभाव देखें',
  },
};

function Recommendations({ language }) {
  const text = content[language] || content.ar;

  const getIcon = (iconType) => {
    switch (iconType) {
      case 'heat':
        return <AlertTriangle size={20} />;
      case 'water':
        return <Droplets size={20} />;
      case 'location':
        return <MapPin size={20} />;
      case 'route':
        return <Navigation size={20} />;
      case 'alert':
      default:
        return <AlertTriangle size={20} />;
    }
  };

  return (
    <section className="recommendations-section">
      <h2>{text.title}</h2>
      <p className="subtitle">{text.subtitle}</p>

      <div className="recommendations-grid">
        {text.recommendations.map((rec, index) => (
          <div key={index} className="recommendation-card">
            <div className="rec-icon">{getIcon(rec.icon)}</div>
            <p>{rec.text}</p>
          </div>
        ))}
      </div>

      <div className="recommendations-actions">
        <button className="btn btn-primary">{text.exploreCTA}</button>
        <button className="btn btn-secondary">{text.impactCTA}</button>
      </div>
    </section>
  );
}

export default Recommendations;
