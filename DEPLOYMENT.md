# Deployment Guide - Falounweb

Deze guide helpt u bij het deployen van de Falounweb website naar productie.

## 🚀 Snelle Start (Vercel - Aanbevolen)

### Stap 1: Repository Setup
```bash
# Clone de repository
git clone https://github.com/falounweb/falounweb-website.git
cd falounweb-website

# Installeer dependencies
npm install
```

### Stap 2: Environment Variabelen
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

### Stap 3: Vercel Deployment
1. Ga naar [vercel.com](https://vercel.com)
2. Klik "New Project"
3. Import vanuit GitHub repository
4. Configureer environment variabelen in Vercel dashboard
5. Deploy!

## 📧 Email Setup

### Gmail SMTP (Aanbevolen voor start)
1. Schakel 2-factor authenticatie in bij Gmail
2. Genereer een App Password:
   - Ga naar Google Account settings
   - Security → 2-Step Verification → App passwords
   - Genereer password voor "Mail"
3. Gebruik dit password in `SMTP_PASS`

### Alternatieve Providers
- **SendGrid**: Professional email service
- **Mailgun**: Developer-friendly API
- **AWS SES**: Cost-effective voor grote volumes

## 🔧 Pre-deployment Checklist

### Code Quality
- [ ] `npm run lint` - geen errors
- [ ] `npm run type-check` - geen TypeScript errors
- [ ] `npm run build` - succesvolle build
- [ ] Alle environment variabelen geconfigureerd

### Content Review
- [ ] Contact informatie geüpdatet
- [ ] Telefoonnummers correct
- [ ] Email adressen gecontroleerd
- [ ] Social media links werkend
- [ ] Testimonials en cases realistisch

### SEO & Analytics
- [ ] Google Analytics ID ingesteld
- [ ] Google Search Console geconfigureerd
- [ ] Meta descriptions uniek per pagina
- [ ] Open Graph images geüpload
- [ ] Sitemap.xml gegenereerd

### Security
- [ ] Environment variabelen niet in code
- [ ] SMTP credentials beveiligd
- [ ] CSP headers geconfigureerd
- [ ] Rate limiting actief

## 🌐 DNS & Domain Setup

### Domain Configuratie
1. **A-record**: Point naar Vercel IP
2. **CNAME**: www → falounweb.nl
3. **MX-records**: Voor email (indien van toepassing)

### SSL Certificate
- Automatisch via Vercel
- Let's Encrypt certificaat
- Auto-renewal geconfigureerd

## 📊 Post-deployment

### Testing
1. **Functionele tests**:
   - Contact formulier werkt
   - Alle links functioneren
   - Responsive design correct
   - Cross-browser compatibility

2. **Performance tests**:
   - Lighthouse score > 90
   - Core Web Vitals in groen
   - Mobile performance geoptimaliseerd

3. **SEO tests**:
   - Sitemap toegankelijk
   - Meta tags correct
   - Structured data gevalideerd

### Monitoring Setup
1. **Analytics**:
   - Google Analytics 4 actief
   - Conversion tracking geconfigureerd
   - Goal tracking ingesteld

2. **Uptime monitoring**:
   - Vercel monitoring actief
   - Externe service (UptimeRobot)
   - Alerting geconfigureerd

3. **Error tracking**:
   - Vercel error logs
   - Sentry (optioneel)
   - Email notifications

## 🔄 Maintenance

### Reguliere Updates
```bash
# Maandelijks: Dependency updates
npm update
npm audit fix

# Security patches
npm audit fix --force
```

### Content Updates
- Blog posts via CMS (toekomstig)
- Cases via code updates
- Testimonials via code updates
- Prijzen via code updates

### Backup Strategy
- **Code**: Git repository
- **Database**: Automatische backups (indien van toepassing)
- **Media**: Vercel asset backups
- **Environment**: Vercel environment backup

## 🆘 Troubleshooting

### Veelvoorkomende Problemen

#### Build Errors
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

#### Email Issues
- Controleer SMTP credentials
- Test met eenvoudige email
- Check spam folder
- Verify SMTP host toegankelijk

#### Performance Issues
- Check image optimization
- Verify CDN delivery
- Monitor bundle size
- Check third-party scripts

#### SEO Issues
- Validate sitemap.xml
- Check robots.txt
- Verify meta tags
- Test structured data

### Support Contact
- **Email**: info@falounweb.nl
- **Telefoon**: +31 6 12 34 56 78
- **Documentatie**: Deze README
- **Issues**: GitHub Issues

## 📈 Scaling

### Traffic Growth
- Vercel auto-scaling
- CDN optimalisatie
- Image optimization
- Database scaling (indien van toepassing)

### Feature Additions
- CMS integratie
- Blog systeem
- Klant portal
- API endpoints

### Performance Optimization
- Code splitting
- Lazy loading
- Service workers
- Edge functions

---

**Deployment succesvol? 🎉**

De website is nu live en klaar voor gebruik. Monitor de performance en reageer snel op eventuele issues.
