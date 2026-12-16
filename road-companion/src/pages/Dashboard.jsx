import { useState } from 'react';
import StressScore from '../components/StressScore';
import Recommendations from '../components/Recommendations';
import LiveMap from '../components/LiveMap';
import RoutePlanner from '../components/RoutePlanner';
import ImpactDashboard from '../components/ImpactDashboard';
import WhyItMatters from '../components/WhyItMatters';
import Privacy from '../components/Privacy';
import '../styles/Dashboard.css';

const content = {
  ar: {
    title: 'سلامة السائقين بالذكاء الاصطناعي · العين',
    subtitle: 'بيانات تجريبية',
    description: 'ذكاء اصطناعي يحمي السائقين من الحرارة والإجهاد ومخاطر الطريق',
    details: 'يقرأ صديق الدرب درجة الحرارة وساعات العمل وعدد الطلبات والمسافة والاستراحات، ويتصرف قبل أن يتعرض السائق للخطر.',
  },
  en: {
    title: 'AI-Powered Rider Safety · Al Ain',
    subtitle: 'Demo Data',
    description: 'Artificial intelligence protecting riders from heat, stress, and road hazards',
    details: 'Road Companion reads temperature, work hours, delivery count, distance and breaks, taking action before drivers are at risk.',
  },
  ur: {
    title: 'AI سے محفوظ سائقین · العين',
    subtitle: 'ڈیمو ڈیٹا',
    description: 'گرمی، تناؤ اور سڑک کے خطرات سے سائقین کی حفاظت',
    details: 'روڈ کمپینیون درجہ حرارت، کام کے اوقات، ڈیلیوری کاؤنٹ، فاصلہ اور وقفے پڑھتا ہے۔',
  },
  hi: {
    title: 'एआई द्वारा सुरक्षित सवार · अल अين',
    subtitle: 'डेमो डेटा',
    description: 'गर्मी, तनाव और सड़क के खतरों से सवारों की रक्षा करने वाली कृत्रिम बुद्धिमत्ता',
    details: 'रोड कंपेनियन तापमान, काम के घंटे, डिलीवरी गिनती, दूरी और ब्रेक पढ़ता है।',
  },
};

function Dashboard({ language }) {
  const text = content[language] || content.ar;
  const [selectedArea, setSelectedArea] = useState(null);

  return (
    <div className="dashboard">
      <section className="hero-section">
        <h1>{text.title}</h1>
        <p className="subtitle">{text.subtitle}</p>
        <p className="description">{text.description}</p>
        <p className="details">{text.details}</p>
      </section>

      <StressScore language={language} />
      <Recommendations language={language} />
      <LiveMap language={language} />
      <RoutePlanner language={language} onAreaSelect={setSelectedArea} />
      <ImpactDashboard language={language} />
      <WhyItMatters language={language} />
      <Privacy language={language} />
    </div>
  );
}

export default Dashboard;
