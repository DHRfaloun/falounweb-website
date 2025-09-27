# Falounweb - Professionele Website

Een moderne, responsieve website voor Falounweb, een Nederlands webbureau dat websites bouwt en onderhoudt.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Vercel
- **Email**: Nodemailer
- **Analytics**: Google Analytics 4
- **Forms**: React Hook Form

## 📋 Features

### 🏠 Homepage
- Hero sectie met call-to-action
- USP strip (Snelle levering, Volledig beheer, Transparante prijzen)
- Diensten preview
- Cases showcase met resultaten
- Prijs teaser
- Testimonials
- Logo strip

### 📞 Contact & Formulieren
- Uitgebreid contactformulier met validatie
- Email integratie met Nodemailer
- FAQ sectie
- Contact informatie
- GDPR compliance

### 💰 Pakketten & Prijzen
- Onderhoudspakketten (Bronze, Silver, Gold)
- Bouwpakketten (Start, Professional, E-commerce, Maatwerk)
- Pakket vergelijking
- FAQ over pakketten

### 🔍 SEO & Performance
- Complete SEO optimalisatie
- Structured data (JSON-LD)
- Sitemap.xml en robots.txt
- Meta tags en Open Graph
- Performance optimalisatie

## 🛠️ Installatie & Setup

### Vereisten
- Node.js 18+ 
- npm of yarn

### Stappen

1. **Clone de repository**
```bash
git clone https://github.com/falounweb/falounweb-website.git
cd falounweb-website
```

2. **Installeer dependencies**
```bash
npm install
```

3. **Environment variabelen**
Maak een `.env.local` bestand aan:
```env
# Email configuratie
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@falounweb.nl
CONTACT_EMAIL=info@falounweb.nl

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Website configuratie
NEXT_PUBLIC_SITE_URL=https://falounweb.nl
```

4. **Start development server**
```bash
npm run dev
```

De website is nu beschikbaar op [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment

### Vercel (Aanbevolen)

1. **Push naar GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy naar Vercel**
- Ga naar [vercel.com](https://vercel.com)
- Import project vanuit GitHub
- Configureer environment variabelen
- Deploy

### Alternatieve hosting

#### Netlify
```bash
npm run build
# Upload de .next folder naar Netlify
```

#### VPS/Dedicated Server
```bash
# Build voor productie
npm run build

# Start productie server
npm start
```

## 📧 Email Configuratie

### Gmail SMTP
1. Schakel 2-factor authenticatie in
2. Genereer een App Password
3. Gebruik de App Password in SMTP_PASS

### Alternatieve providers
- **SendGrid**: Professional email service
- **Mailgun**: Developer-friendly email API
- **AWS SES**: Cost-effective voor grote volumes

## 🔧 Configuratie

### Kleuren aanpassen
Bewerk `tailwind.config.js`:
```javascript
colors: {
  primary: {
    // Aanpassen naar gewenste kleuren
  }
}
```

### Content aanpassen
- **Teksten**: Bewerk componenten in `/components`
- **Afbeeldingen**: Plaats in `/public`
- **SEO**: Bewerk `/lib/seo.ts`

## 📊 Analytics & Monitoring

### Google Analytics 4
1. Maak een GA4 property aan
2. Voeg de tracking ID toe aan environment variabelen
3. Analytics wordt automatisch geladen

### Performance Monitoring
- **Lighthouse**: Geïntegreerd in Vercel
- **Core Web Vitals**: Automatisch gemeten
- **Uptime**: Configureer alerts in Vercel

## 🔒 Beveiliging

### Geïmplementeerd
- HTTPS overal (Vercel)
- Content Security Policy headers
- X-Frame-Options
- Input sanitization
- Rate limiting (Vercel)

### Aanbevelingen
- Regelmatige dependency updates
- Security headers monitoring
- Backup strategie

## 📱 Responsive Design

De website is volledig responsive en geoptimaliseerd voor:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1440px+)

## ♿ Accessibility

- WCAG AA compliant
- Keyboard navigation
- Screen reader support
- High contrast ratios
- Semantic HTML

## 🧪 Testing

### Lighthouse Scores (Doelstelling)
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

### Test Commands
```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Build test
npm run build
```

## 📈 Performance

### Geoptimaliseerd voor
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

### Technieken gebruikt
- Image optimization (Next.js)
- Code splitting
- Lazy loading
- CDN (Vercel)
- Compression

## 🔄 Updates & Onderhoud

### Reguliere updates
```bash
# Dependency updates
npm update

# Security updates
npm audit fix
```

### Content updates
- Blog posts: Bewerk in `/app/blog`
- Cases: Bewerk in `/components/home/CasesShowcase.tsx`
- Testimonials: Bewerk in `/components/home/Testimonials.tsx`

## 📞 Support

Voor vragen of ondersteuning:
- 📧 Email: info@falounweb.nl
- 📱 Telefoon: +31 6 12 34 56 78
- 💬 WhatsApp: +31 6 12 34 56 78

## 📄 Licentie

© 2024 Falounweb. Alle rechten voorbehouden.

## 🎯 Roadmap

### Geplande features
- [ ] Blog systeem
- [ ] Portfolio filter
- [ ] Klant portal
- [ ] Online offerte tool
- [ ] Multi-language support

### Performance verbeteringen
- [ ] Image optimization
- [ ] Font optimization
- [ ] Bundle size reduction
- [ ] Caching strategie

---

**Gemaakt met ❤️ door Falounweb**
