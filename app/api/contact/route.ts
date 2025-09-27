import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, company, website, budget, message, gdprConsent } = body

    // Validate required fields
    if (!name || !email || !company || !budget || !message || !gdprConsent) {
      return NextResponse.json(
        { error: 'Alle verplichte velden moeten ingevuld zijn' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Ongeldig e-mailadres' },
        { status: 400 }
      )
    }

    // Create transporter (configure with your SMTP settings)
    const transporter = nodemailer.createTransporter({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    // Email to company
    const companyEmailHtml = `
      <h2>Nieuwe offerte aanvraag van ${name}</h2>
      <p><strong>Naam:</strong> ${name}</p>
      <p><strong>E-mail:</strong> ${email}</p>
      <p><strong>Telefoon:</strong> ${phone || 'Niet opgegeven'}</p>
      <p><strong>Bedrijf:</strong> ${company}</p>
      <p><strong>Huidige website:</strong> ${website || 'Niet opgegeven'}</p>
      <p><strong>Budget:</strong> ${budget}</p>
      <p><strong>Bericht:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
      <p><strong>GDPR toestemming:</strong> ${gdprConsent ? 'Ja' : 'Nee'}</p>
      <hr>
      <p><em>Dit bericht is verzonden via het contactformulier op falounweb.nl</em></p>
    `

    const companyEmailText = `
      Nieuwe offerte aanvraag van ${name}
      
      Naam: ${name}
      E-mail: ${email}
      Telefoon: ${phone || 'Niet opgegeven'}
      Bedrijf: ${company}
      Huidige website: ${website || 'Niet opgegeven'}
      Budget: ${budget}
      
      Bericht:
      ${message}
      
      GDPR toestemming: ${gdprConsent ? 'Ja' : 'Nee'}
      
      ---
      Dit bericht is verzonden via het contactformulier op falounweb.nl
    `

    // Confirmation email to customer
    const customerEmailHtml = `
      <h2>Bedankt voor uw offerte aanvraag!</h2>
      <p>Beste ${name},</p>
      <p>Bedankt voor uw interesse in onze diensten. Wij hebben uw offerte aanvraag ontvangen en zullen deze binnen 24 uur behandelen.</p>
      
      <h3>Uw aanvraag samenvatting:</h3>
      <ul>
        <li><strong>Bedrijf:</strong> ${company}</li>
        <li><strong>Budget:</strong> ${budget}</li>
        <li><strong>Datum:</strong> ${new Date().toLocaleDateString('nl-NL')}</li>
      </ul>
      
      <p>Wij nemen zo spoedig mogelijk contact met u op via ${email}${phone ? ` of ${phone}` : ''}.</p>
      
      <p>Met vriendelijke groet,<br>
      Het team van Falounweb</p>
      
      <hr>
      <p><small>
        Falounweb<br>
        E-mail: info@falounweb.nl<br>
        Telefoon: +31 6 12 34 56 78<br>
        Website: https://falounweb.nl
      </small></p>
    `

    const customerEmailText = `
      Bedankt voor uw offerte aanvraag!
      
      Beste ${name},
      
      Bedankt voor uw interesse in onze diensten. Wij hebben uw offerte aanvraag ontvangen en zullen deze binnen 24 uur behandelen.
      
      Uw aanvraag samenvatting:
      - Bedrijf: ${company}
      - Budget: ${budget}
      - Datum: ${new Date().toLocaleDateString('nl-NL')}
      
      Wij nemen zo spoedig mogelijk contact met u op via ${email}${phone ? ` of ${phone}` : ''}.
      
      Met vriendelijke groet,
      Het team van Falounweb
      
      ---
      Falounweb
      E-mail: info@falounweb.nl
      Telefoon: +31 6 12 34 56 78
      Website: https://falounweb.nl
    `

    // Send emails
    await Promise.all([
      // Email to company
      transporter.sendMail({
        from: process.env.SMTP_FROM || 'noreply@falounweb.nl',
        to: process.env.CONTACT_EMAIL || 'info@falounweb.nl',
        subject: `Nieuwe offerte aanvraag van ${name} - ${company}`,
        html: companyEmailHtml,
        text: companyEmailText,
      }),
      // Confirmation email to customer
      transporter.sendMail({
        from: process.env.SMTP_FROM || 'noreply@falounweb.nl',
        to: email,
        subject: 'Bedankt voor uw offerte aanvraag - Falounweb',
        html: customerEmailHtml,
        text: customerEmailText,
      })
    ])

    // Log the submission (you might want to save to database here)
    console.log(`New contact form submission from ${name} (${email}) at ${new Date().toISOString()}`)

    return NextResponse.json(
      { message: 'Bericht succesvol verzonden' },
      { status: 200 }
    )

  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Er is een fout opgetreden bij het verzenden van het bericht' },
      { status: 500 }
    )
  }
}
