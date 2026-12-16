import { Lock, Shield, AlertCircle } from 'lucide-react';
import '../styles/Privacy.css';

const content = {
  ar: {
    title: 'الخصوصية أولاً',
    subtitle: 'بيانات السائق ملك للسائق',
    principles: [
      'لا تُستورد البيانات الصحية إلا بموافقة صريحة.',
      'الشركات تحصل على مؤشرات سلامة وليس سجلات طبية.',
      'يمكن للسائق سحب الموافقة في أي وقت.',
    ],
    integrations: 'منصات التوصيل المتصلة',
    note: 'التكاملات تدعم طبقة السلامة ولا تمثل المنتج.',
    partners: ['Talabat', 'Deliveroo', 'Careem', 'Noon Food'],
    contacts: 'إدارة الاتصالات',
  },
  en: {
    title: 'Privacy First',
    subtitle: 'Driver data belongs to the driver',
    principles: [
      'Health data is imported only with explicit consent.',
      'Companies get safety indicators, not medical records.',
      'Drivers can withdraw consent anytime.',
    ],
    integrations: 'Connected delivery platforms',
    note: 'Integrations support the safety layer and do not represent the product.',
    partners: ['Talabat', 'Deliveroo', 'Careem', 'Noon Food'],
    contacts: 'Contact Management',
  },
  ur: {
    title: 'خصوصیت پہلے',
    subtitle: 'ڈرائیور کا ڈیٹا ڈرائیور کا ہے',
    principles: [
      'صحت کے اعداد و شمار صرف واضح رضامندی کے ساتھ درآمد ہوتے ہیں۔',
      'کمپنیوں کو حفاظتی اشارات ملتے ہیں نہ کہ طبی ریکارڈ۔',
      'ڈرائیور کسی بھی وقت رضامندی واپس لے سکتا ہے۔',
    ],
    integrations: 'متصل شدہ ڈیلیوری پلیٹ فارمز',
    note: 'انضمام حفاظتی پرت کی حمایت کرتے ہیں۔',
    partners: ['Talabat', 'Deliveroo', 'Careem', 'Noon Food'],
    contacts: 'رابطہ کی تدابیر',
  },
  hi: {
    title: 'गोपनीयता पहले',
    subtitle: 'ड्राइवर का डेटा ड्राइवर का है',
    principles: [
      'स्वास्थ्य डेटा केवल स्पष्ट सहमति के साथ आयात किया जाता है।',
      'कंपनियों को सुरक्षा संकेतक मिलते हैं, चिकित्सा रिकॉर्ड नहीं।',
      'ड्राइवर किसी भी समय सहमति वापस ले सकते हैं।',
    ],
    integrations: 'जुड़े हुए डिलीवरी प्लेटफॉर्म',
    note: 'एकीकरण सुरक्षा परत का समर्थन करते हैं।',
    partners: ['Talabat', 'Deliveroo', 'Careem', 'Noon Food'],
    contacts: 'संपर्क प्रबंधन',
  },
};

function Privacy({ language }) {
  const text = content[language] || content.ar;

  return (
    <section className="privacy-section">
      <h2>{text.title}</h2>
      <p className="subtitle">{text.subtitle}</p>

      <div className="privacy-container">
        <div className="principles">
          {text.principles.map((principle, idx) => (
            <div key={idx} className="principle-item">
              <Shield size={24} />
              <p>{principle}</p>
            </div>
          ))}
        </div>

        <div className="integrations-box">
          <h3>{text.integrations}</h3>
          <p className="integration-note">{text.note}</p>
          <div className="partners-list">
            {text.partners.map((partner) => (
              <div key={partner} className="partner-tag">
                {partner}
              </div>
            ))}
          </div>
        </div>

        <div className="contacts-info">
          <Lock size={20} />
          <span>{text.contacts}</span>
        </div>
      </div>
    </section>
  );
}

export default Privacy;
