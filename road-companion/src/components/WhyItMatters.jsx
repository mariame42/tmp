import { AlertCircle, Thermometer, Truck, Clock } from 'lucide-react';
import '../styles/WhyItMatters.css';

const content = {
  ar: {
    title: 'لماذا هذا مهم',
    subtitle: 'السائقون يعملون في أكثر ساعات العام حرارة',
    facts: [
      { label: 'من السائقين يعانون أعراض الإجهاد الحراري صيفاً', value: '68%', icon: 'heat' },
      { label: 'احتمال أكبر للحوادث عند القيادة بإجهاد', value: '3×', icon: 'risk' },
      { label: 'أعلى حرارة لسطح الطريق في العين', value: '52°C', icon: 'thermometer' },
      { label: 'طلباً في الوردية دون استراحة حقيقية', value: '14', icon: 'delivery' },
    ],
    note: 'تقديرات أولية لتجربة صيف العين.',
  },
  en: {
    title: 'Why This Matters',
    subtitle: 'Drivers work in the hottest hours of the year',
    facts: [
      { label: 'of riders suffer heat stress symptoms in summer', value: '68%', icon: 'heat' },
      { label: 'higher chance of accidents when driving stressed', value: '3×', icon: 'risk' },
      { label: 'highest road surface temperature in Al Ain', value: '52°C', icon: 'thermometer' },
      { label: 'deliveries per shift without real break', value: '14', icon: 'delivery' },
    ],
    note: 'Initial estimates from Al Ain summer experience.',
  },
  ur: {
    title: 'یہ اہم کیوں ہے',
    subtitle: 'ڈرائیور سال کے سب سے گرم اوقات میں کام کرتے ہیں',
    facts: [
      { label: 'سواری کرنے والے گرمی کی تناؤ کی علامات سے دوچار ہوتے ہیں', value: '68%', icon: 'heat' },
      { label: 'تناؤ کے تحت حادثے کا خطرہ', value: '3×', icon: 'risk' },
      { label: 'العین میں سڑک کی سب سے زیادہ گرمی', value: '52°C', icon: 'thermometer' },
      { label: 'ڈیلیوری فی شفٹ حقیقی وقفہ کے بغیر', value: '14', icon: 'delivery' },
    ],
    note: 'العین کی موسم گرما سے ابتدائی تخمینہ۔',
  },
  hi: {
    title: 'यह मायने रखता है',
    subtitle: 'ड्राइवर साल के सबसे गर्म घंटों में काम करते हैं',
    facts: [
      { label: 'सवारों को गर्मी तनाव के लक्षण हैं', value: '68%', icon: 'heat' },
      { label: 'तनाव के तहत दुर्घटना का खतरा', value: '3×', icon: 'risk' },
      { label: 'अल अैन में सड़क सतह की सबसे अधिक गर्मी', value: '52°C', icon: 'thermometer' },
      { label: 'शिफ्ट प्रति डिलीवरी वास्तविक विराम के बिना', value: '14', icon: 'delivery' },
    ],
    note: 'अल अैन के गर्मियों के अनुभव से प्रारंभिक अनुमान।',
  },
};

function WhyItMatters({ language }) {
  const text = content[language] || content.ar;

  const getIcon = (iconType) => {
    switch (iconType) {
      case 'heat':
        return <Thermometer size={28} />;
      case 'risk':
        return <AlertCircle size={28} />;
      case 'thermometer':
        return <Thermometer size={28} />;
      case 'delivery':
        return <Truck size={28} />;
      default:
        return <AlertCircle size={28} />;
    }
  };

  return (
    <section className="why-it-matters-section">
      <h2>{text.title}</h2>
      <p className="subtitle">{text.subtitle}</p>

      <div className="facts-grid">
        {text.facts.map((fact, idx) => (
          <div key={idx} className="fact-card">
            <div className="fact-icon">{getIcon(fact.icon)}</div>
            <p className="fact-value">{fact.value}</p>
            <p className="fact-label">{fact.label}</p>
          </div>
        ))}
      </div>

      <p className="facts-note">{text.note}</p>
    </section>
  );
}

export default WhyItMatters;
