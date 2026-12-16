import { Droplets, Clock, Package, MapPin, AlertCircle } from 'lucide-react';
import '../styles/StressScore.css';

const content = {
  ar: {
    title: 'درجة الإجهاد الذكية',
    score: 'إجهاد متوسط',
    calcDescription: 'تُحسب مباشرة من الحرارة والساعات والطلبات والمسافة والاستراحات.',
    temp: 'الحرارة',
    hours: 'الساعات',
    deliveries: 'الطلبات',
    distance: 'المسافة',
    breaks: 'الاستراحات',
  },
  en: {
    title: 'Smart Stress Score',
    score: 'Moderate Stress',
    calcDescription: 'Calculated directly from temperature, hours, deliveries, distance and breaks.',
    temp: 'Temperature',
    hours: 'Hours',
    deliveries: 'Deliveries',
    distance: 'Distance',
    breaks: 'Breaks',
  },
  ur: {
    title: 'سمارٹ سٹریس اسکور',
    score: 'اعتدال پسند تناؤ',
    calcDescription: 'درجہ حرارت، گھنٹے، ڈیلیوری، فاصلہ اور وقفے سے براہ راست شمار کیا جاتا ہے۔',
    temp: 'درجہ حرارت',
    hours: 'گھنٹے',
    deliveries: 'ڈیلیوری',
    distance: 'فاصلہ',
    breaks: 'وقفے',
  },
  hi: {
    title: 'स्मार्ट स्ट्रेस स्कोर',
    score: 'मध्यम तनाव',
    calcDescription: 'तापमान, घंटे, डिलीवरी, दूरी और ब्रेक से सीधे गणना की जाती है।',
    temp: 'तापमान',
    hours: 'घंटे',
    deliveries: 'डिलीवरी',
    distance: 'दूरी',
    breaks: 'ब्रेक',
  },
};

function StressScore({ language }) {
  const text = content[language] || content.ar;
  const metrics = [
    { label: text.temp, value: '40°', icon: Droplets },
    { label: text.hours, value: '6h', icon: Clock },
    { label: text.deliveries, value: '16', icon: Package },
    { label: text.distance, value: '88', icon: MapPin },
    { label: text.breaks, value: '3', icon: AlertCircle },
  ];

  return (
    <section className="stress-score-section">
      <h2>{text.title}</h2>
      <div className="stress-container">
        <div className="score-display">
          <div className="score-number">
            <span className="number">43</span>
            <span className="max">/ 100</span>
          </div>
          <p className="score-label">{text.score}</p>
        </div>
        <p className="calc-description">{text.calcDescription}</p>
      </div>

      <div className="metrics-grid">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div key={index} className="metric">
              <Icon size={24} />
              <div className="metric-info">
                <p className="metric-value">{metric.value}</p>
                <p className="metric-label">{metric.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default StressScore;
