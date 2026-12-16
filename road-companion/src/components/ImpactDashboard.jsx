import { TrendingDown, Thermometer, Shield, AlertCircle } from 'lucide-react';
import '../styles/ImpactDashboard.css';

const content = {
  ar: {
    title: 'لوحة الأثر',
    subtitle: 'ما غيّره الذكاء الاصطناعي اليوم',
    impact: 'الأثر',
    footer: 'أرقام حية من تجربة العين.',
    metrics: [
      { label: 'خفض خطر الإجهاد', value: '17%', icon: 'trend' },
      { label: 'حرارة تم تجنبها', value: '0.5h', icon: 'heat' },
      { label: 'الالتزام بالاستراحات', value: '100%', icon: 'shield' },
      { label: 'استخدام المسارات الآمنة', value: '100%', icon: 'route' },
      { label: 'تنبيهات السلامة المرسلة', value: '5', icon: 'alert' },
    ],
  },
  en: {
    title: 'Impact Dashboard',
    subtitle: 'What AI changed today',
    impact: 'Impact',
    footer: 'Live figures from Al Ain experience.',
    metrics: [
      { label: 'Stress risk reduction', value: '17%', icon: 'trend' },
      { label: 'Heat hours avoided', value: '0.5h', icon: 'heat' },
      { label: 'Break compliance', value: '100%', icon: 'shield' },
      { label: 'Safe route usage', value: '100%', icon: 'route' },
      { label: 'Safety alerts sent', value: '5', icon: 'alert' },
    ],
  },
  ur: {
    title: 'اثر کا ڈیش بورڈ',
    subtitle: 'AI نے آج کیا تبدیل کیا',
    impact: 'اثر',
    footer: 'العین کی تجربے سے براہ راست اعداد',
    metrics: [
      { label: 'تناؤ کے خطرے میں کمی', value: '17%', icon: 'trend' },
      { label: 'گرمی سے بچے گئے گھنٹے', value: '0.5h', icon: 'heat' },
      { label: 'وقفہ کی تعریف', value: '100%', icon: 'shield' },
      { label: 'محفوظ راستے کا استعمال', value: '100%', icon: 'route' },
      { label: 'بھیجی گئی حفاظتی تنبیہیں', value: '5', icon: 'alert' },
    ],
  },
  hi: {
    title: 'प्रभाव डैशबोर्ड',
    subtitle: 'एआई ने आज क्या बदला',
    impact: 'प्रभाव',
    footer: 'अल अैन के अनुभव से लाइव आंकड़े।',
    metrics: [
      { label: 'तनाव जोखिम में कमी', value: '17%', icon: 'trend' },
      { label: 'गर्मी के घंटे से बचे', value: '0.5h', icon: 'heat' },
      { label: 'ब्रेक अनुपालन', value: '100%', icon: 'shield' },
      { label: 'सुरक्षित मार्ग उपयोग', value: '100%', icon: 'route' },
      { label: 'भेजी गई सुरक्षा चेतावनी', value: '5', icon: 'alert' },
    ],
  },
};

function ImpactDashboard({ language }) {
  const text = content[language] || content.ar;

  const getIcon = (iconType) => {
    switch (iconType) {
      case 'trend':
        return <TrendingDown size={24} />;
      case 'heat':
        return <Thermometer size={24} />;
      case 'shield':
        return <Shield size={24} />;
      case 'route':
        return <AlertCircle size={24} />;
      case 'alert':
        return <AlertCircle size={24} />;
      default:
        return <TrendingDown size={24} />;
    }
  };

  return (
    <section className="impact-dashboard-section">
      <h2>{text.title}</h2>
      <p className="subtitle">{text.subtitle}</p>

      <div className="impact-container">
        <p className="impact-label">{text.impact}</p>
        <div className="metrics-cards">
          {text.metrics.map((metric, idx) => (
            <div key={idx} className="metric-card">
              <div className="card-icon">{getIcon(metric.icon)}</div>
              <h4>{metric.label}</h4>
              <p className="metric-value">{metric.value}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="footer-note">{text.footer}</p>
    </section>
  );
}

export default ImpactDashboard;
