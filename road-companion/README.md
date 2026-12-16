# Road Companion (صديق الدرب)

An AI-powered delivery rider safety platform for Al Ain. This application protects delivery riders from heat stress, fatigue, and road hazards with intelligent monitoring and real-time recommendations.

## Features

✅ **Smart Stress Score** - Real-time calculation based on:
- Temperature
- Work hours
- Delivery count
- Distance traveled
- Rest breaks

✅ **AI Recommendations** - Immediate safety actions:
- Take a break now
- Drink water alerts
- Nearest shaded rest areas
- Water points
- Safer route suggestions

✅ **Live Safety Map** - Interactive map showing:
- Rider location and shaded routes
- Heat zones
- Rest areas
- Accident-prone areas

✅ **Route Planner** - Choose safer paths:
- Select departure and destination areas
- View shaded route options
- Compare temperature and shade percentages
- 8 Al Ain areas available

✅ **Impact Dashboard** - Daily metrics:
- Stress risk reduction percentage
- Heat hours avoided
- Break compliance
- Safe route usage
- Safety alerts sent

✅ **Multi-Language Support**
- Arabic (العربية)
- English
- Urdu (اردو)
- Hindi (हिन्दी)

✅ **Privacy First**
- Driver data belongs to driver
- Health data imported with explicit consent
- Companies get safety indicators, not medical records
- Drivers can withdraw consent anytime

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

Output will be in the `dist` directory.

## Project Structure

```
road-companion/
├── src/
│   ├── components/        # React components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── StressScore.jsx
│   │   ├── Recommendations.jsx
│   │   ├── LiveMap.jsx
│   │   ├── RoutePlanner.jsx
│   │   ├── ImpactDashboard.jsx
│   │   ├── WhyItMatters.jsx
│   │   └── Privacy.jsx
│   ├── pages/             # Page components
│   │   └── Dashboard.jsx
│   ├── styles/            # Component CSS files
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Mock Data

All data in this application is mocked and does not connect to real APIs. The following are mock implementations:

- **Stress Score**: Fixed values (43/100)
- **Metrics**: Temperature (40°C), Hours (6h), Deliveries (16), Distance (88), Breaks (3)
- **AI Recommendations**: Static recommendations with mock reasoning
- **Live Map**: Mock areas in Al Ain
- **Routes**: 3 mock route options with different shade and temperature values
- **Impact Data**: Mock daily impact metrics
- **Partners**: Static list of delivery platforms

## Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Lucide React** - Icon library
- **CSS3** - Styling with CSS custom properties

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Contributing

This is a demo/mock version. All functionality is working with mocked data for demonstration purposes.

## License

MIT
