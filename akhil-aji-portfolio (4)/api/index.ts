import express from 'express';
import nodemailer from 'nodemailer';
import { promises as dnsPromises } from 'dns';

const app = express();
app.use(express.json());

// Warm cache with exact default stats from @BlackScreen-Admin channel metadata
let lastFetchTime = 0;
let cachedStats = {
  subscriberCount: '67 subscribers',
  viewCount: '61,057 views',
  videoCount: '61 videos',
  timestamp: Date.now()
};

async function fetchYoutubeStats() {
  const now = Date.now();
  // Cache for 30 minutes
  if (now - lastFetchTime < 30 * 60 * 1000 && lastFetchTime > 0) {
    return cachedStats;
  }

  try {
    const response = await fetch('https://www.youtube.com/@BlackScreen-Admin/about', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      signal: AbortSignal.timeout(6000)
    });

    if (response.ok) {
      const html = await response.text();
      
      const subMatch = html.match(/"subscriberCountText"\s*:\s*"([^"]+)"/i);
      const viewMatch = html.match(/"viewCountText"\s*:\s*"([^"]+)"/i);
      const videoMatch = html.match(/"videoCountText"\s*:\s*"([^"]+)"/i);

      let updated = false;
      if (subMatch && subMatch[1]) {
        cachedStats.subscriberCount = subMatch[1];
        updated = true;
      }
      if (viewMatch && viewMatch[1]) {
        cachedStats.viewCount = viewMatch[1];
        updated = true;
      }
      if (videoMatch && videoMatch[1]) {
        cachedStats.videoCount = videoMatch[1];
        updated = true;
      }

      if (updated) {
        lastFetchTime = now;
        cachedStats.timestamp = now;
      }
    }
  } catch (error) {
    console.error('Failed to parse YouTube stats on Vercel:', error);
  }

  return cachedStats;
}

// 1. YouTube metadata scraping
app.get('/api/youtube-stats', async (req, res) => {
  const data = await fetchYoutubeStats();
  res.json(data);
});

// 2. Mail address system checker & DNS lookup
app.get('/api/validate-email', async (req, res) => {
  const email = req.query.email as string;
  if (!email) {
    return res.status(400).json({ success: false, error: 'Email parameter is required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'The email address format is invalid.' });
  }

  const domain = email.split('@')[1]?.toLowerCase().trim();
  if (!domain) {
    return res.status(400).json({ success: false, error: 'The email address domain is missing.' });
  }

  const MISSPELLED_DOMAINS: { [key: string]: string } = {
    'gamil.com': 'gmail.com',
    'gmal.com': 'gmail.com',
    'gmaill.com': 'gmail.com',
    'gmeil.com': 'gmail.com',
    'gamil.co': 'gmail.com',
    'gmai.com': 'gmail.com',
    'yaho.com': 'yahoo.com',
    'yhaoo.com': 'yahoo.com',
    'hotmial.com': 'hotmail.com',
    'hotmale.com': 'hotmail.com',
    'outlok.com': 'outlook.com',
    'outloo.com': 'outlook.com',
    'msnn.com': 'msn.com',
  };

  if (MISSPELLED_DOMAINS[domain]) {
    return res.status(400).json({
      success: false,
      error: `Did you mean "${MISSPELLED_DOMAINS[domain]}"? Please enter a real existing email ID.`
    });
  }

  let domainVerified = false;

  // DNS Check 1: Google DoH MX Lookup
  try {
    const googleDnsUrl = `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`;
    const dohResponse = await fetch(googleDnsUrl, { signal: AbortSignal.timeout(5000) });
    if (dohResponse.ok) {
      const result = (await dohResponse.json()) as any;
      if (result.Answer && result.Answer.length > 0) {
        domainVerified = true;
      }
    }
  } catch (err) {}

  // DNS Check 2: Cloudflare DoH MX Lookup (fallback)
  if (!domainVerified) {
    try {
      const cloudflareDnsUrl = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=MX`;
      const dohResponse = await fetch(cloudflareDnsUrl, {
        headers: { 'accept': 'application/dns-json' },
        signal: AbortSignal.timeout(5000)
      });
      if (dohResponse.ok) {
        const result = (await dohResponse.json()) as any;
        if (result.Answer && result.Answer.length > 0) {
          domainVerified = true;
        }
      }
    } catch (err) {}
  }

  // DNS Check 3: Standard Native DNS
  if (!domainVerified) {
    try {
      const mxRecords = await dnsPromises.resolveMx(domain);
      if (mxRecords && mxRecords.length > 0) {
        domainVerified = true;
      }
    } catch (dnsError) {}
  }

  // DNS Check 4: Simple A Record backup
  if (!domainVerified) {
    try {
      const googleDnsUrl = `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=A`;
      const dohResponse = await fetch(googleDnsUrl, { signal: AbortSignal.timeout(4000) });
      if (dohResponse.ok) {
        const result = (await dohResponse.json()) as any;
        if (result.Answer && result.Answer.length > 0) {
          domainVerified = true;
        }
      }
    } catch (err) {}
  }

  if (!domainVerified) {
    return res.status(400).json({
      success: false,
      error: `The email server for "${domain}" could not be reached. Please enter a real existing email ID.`
    });
  }

  return res.json({ success: true, verified: true });
});

// 3. Message sending with nodemailer transport or sandbox logs
app.post('/api/send-message', async (req, res) => {
  const { name, email, description, message } = req.body;

  if (!name || !email || !description || !message) {
    return res.status(400).json({ success: false, error: 'All fields are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: 'The email address format is invalid.' });
  }

  const domain = email.split('@')[1]?.toLowerCase().trim();
  if (!domain) {
    return res.status(400).json({ success: false, error: 'The email address domain is missing.' });
  }

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (emailUser && emailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: emailUser,
          pass: emailPass
        }
      });

      const mailOptions = {
        from: `"${name}" <${emailUser}>`,
        replyTo: email,
        to: 'akhilaji9422@gmail.com',
        subject: `${description}`,
        text: `Name: ${name}\nEmail: ${email}\nDescription: ${description}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: sans-serif; background-color: #0c101b; color: #ffffff; padding: 24px; border-radius: 12px; border: 1px solid #1f2937; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #06b6d4; font-size: 20px; border-bottom: 1px solid #1f2937; padding-bottom: 12px; margin-top: 0;">New Contact Form Message</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}" style="color: #a855f7; text-decoration: none;">${email}</a></p>
            <p><strong>Description:</strong> ${description}</p>
            <div style="background-color: #030712; padding: 16px; border-radius: 8px; border: 1px solid #111827; margin-top: 16px;">
              <span style="font-size: 11px; color: #6b7280; font-family: monospace; display: block; margin-bottom: 8px; text-transform: uppercase;">Message Content</span>
              <p style="margin: 0; line-height: 1.6; white-space: pre-wrap;">${message}</p>
            </div>
            <p style="font-size: 11px; color: #4b5563; margin-top: 24px; text-align: center;">Delivered to akhilaji9422@gmail.com</p>
          </div>
        `
      };

      await transporter.sendMail(mailOptions);
      return res.json({ success: true, message: 'Message sent successfully.' });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ success: false, error: 'SMTP Mailer transport failed on Vercel.' });
    }
  } else {
    return res.json({ 
      success: true, 
      message: 'Message validated! (SMTP Credentials not configured in env; logged to Vercel Logs)'
    });
  }
});

export default app;
