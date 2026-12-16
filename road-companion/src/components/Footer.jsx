import '../styles/Footer.css';

const content = {
  ar: {
    title: 'صديق الدرب',
    tagline: 'نحمي كل رحلة، ونرعى كل سائق.',
    partners: 'شركاؤنا',
  },
  en: {
    title: 'Road Companion',
    tagline: 'We protect every trip and care for every rider.',
    partners: 'Our Partners',
  },
  ur: {
    title: 'Road Companion',
    tagline: 'ہم ہر سفر کو محفوظ رکھتے ہیں',
    partners: 'ہمارے شریک',
  },
  hi: {
    title: 'Road Companion',
    tagline: 'हम हर यात्रा की सुरक्षा करते हैं',
    partners: 'हमारे साझेदार',
  },
};

const partners = [
  { name: 'Talabat', type: 'delivery' },
  { name: 'Deliveroo', type: 'delivery' },
  { name: 'Careem', type: 'delivery' },
  { name: 'Noon Food', type: 'delivery' },
  { name: 'TAMM', type: 'strategic' },
];

function Footer({ language }) {
  const text = content[language] || content.ar;

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>{text.title}</h3>
          <p>{text.tagline}</p>
        </div>
        <div className="footer-section">
          <h4>{text.partners}</h4>
          <div className="partners-list">
            {partners.map((partner) => (
              <div key={partner.name} className="partner-badge">
                {partner.name}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 Road Companion. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
