import { PageHeader } from '../components/common/PageHeader';
import { Container } from '../components/common/Container';
import { SITE_CONFIG } from '../data/config';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'cookies';
}

const EFFECTIVE_DATE = 'November 26, 2026';

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy Policy',
    metaDescription:
      'Learn how ALPHORAA AI INNOVATIONS collects, uses, stores, and protects enquiry and testimonial data.',
    subtitle: `Effective Date: ${EFFECTIVE_DATE} — How ALPHORAA AI INNOVATIONS collects, processes, and safeguards your information.`,
    sections: [
      {
        heading: '1. Who We Are',
        body: `This Privacy Policy explains how ${SITE_CONFIG.companyName} (founded by ${SITE_CONFIG.founder.name}, located at ${SITE_CONFIG.contactPlaceholders.address}) handles personal information submitted through our website.`,
      },
      {
        heading: '2. Information Collected via Contact & Enquiry Forms',
        body: 'When you submit an enquiry on our Contact page, we collect your full name, email address, phone number, optional company name, area of interest, required service, and project message.',
      },
      {
        heading: '3. Information Collected via Testimonial Submissions',
        body: 'When you submit a customer testimonial, we collect your full name, email address, optional company name and designation, star rating, written review, and explicit consent to publish. Your email address is used strictly for administrative verification and is never displayed publicly on our website.',
      },
      {
        heading: '4. Purpose of Collecting Information',
        body: 'We use submitted information solely to respond to service enquiries, coordinate project discussions, review and publish consented customer testimonials, and protect our forms against automated spam.',
      },
      {
        heading: '5. Infrastructure, Storage & Third-Party Service Providers',
        body: 'Our website is hosted on GitHub Pages. Form submissions are processed through Cloudflare Workers and protected against automated abuse by Cloudflare Turnstile. Enquiry records are stored in Neon PostgreSQL and backed up in Google Sheets via Google Apps Script, which also delivers internal email notifications to alphoraa.ai@outlook.com. Customer testimonials are stored in Google Sheets.',
      },
      {
        heading: '6. Customer Consent & Public Display',
        body: 'Testimonials are published publicly only after you provide explicit consent on the submission form and an administrator reviews and approves the submission. Unapproved or rejected testimonials are never shown on public pages.',
      },
      {
        heading: '7. Data Retention',
        body: 'We retain enquiry and testimonial records only as long as necessary to fulfill business communications, maintain project records, or display approved testimonials, unless deletion is requested sooner.',
      },
      {
        heading: '8. Your Rights: Access, Correction & Deletion',
        body: `You may request access to, correction of, or deletion of your enquiry or testimonial data at any time by emailing ${SITE_CONFIG.contactPlaceholders.email} or calling ${SITE_CONFIG.contactPlaceholders.phone}. Note: This policy is provided for operational transparency and should be reviewed by qualified legal counsel for jurisdiction-specific statutory compliance.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    metaDescription:
      'Terms and Conditions governing access to and use of the ALPHORAA AI INNOVATIONS website and service enquiries.',
    subtitle: `Effective Date: ${EFFECTIVE_DATE} — Terms governing your use of the ALPHORAA AI INNOVATIONS website.`,
    sections: [
      {
        heading: '1. Website Usage',
        body: `By accessing this website operated by ${SITE_CONFIG.companyName}, you agree to use it lawfully and not attempt to disrupt, scrape, overload, or bypass security controls (including spam protection and administrative routes).`,
      },
      {
        heading: '2. Service Enquiries & Non-Binding Information',
        body: 'Submitting an enquiry through our Contact form initiates a business conversation and does not create a binding service contract, SLA, or client-vendor relationship. All project scopes, timelines, and commercial terms are governed exclusively by a separate written agreement.',
      },
      {
        heading: '3. Intellectual Property',
        body: `All branding, logos, visual assets, source code, and written content published on this website are the property of ${SITE_CONFIG.companyName} unless otherwise noted. You may not reproduce or redistribute our proprietary materials without prior written permission.`,
      },
      {
        heading: '4. Accuracy of Website Information',
        body: 'While we strive to keep service descriptions, product previews ("Coming Soon"), and illustrative architecture case studies accurate and current, information on this website is provided "as is" without warranties of completeness or fitness for a particular purpose.',
      },
      {
        heading: '5. Limitation of Liability',
        body: `To the maximum extent permitted by applicable law, ${SITE_CONFIG.companyName} shall not be liable for any indirect, incidental, or consequential damages arising from your use of, or inability to access, this website.`,
      },
      {
        heading: '6. External Links',
        body: 'This website may contain links to third-party platforms (such as WhatsApp). We are not responsible for the content, availability, or privacy practices of external websites.',
      },
      {
        heading: '7. Contact Information',
        body: `Questions regarding these Terms & Conditions may be directed to ${SITE_CONFIG.contactPlaceholders.email} or ${SITE_CONFIG.contactPlaceholders.phone}. Note: These terms should be reviewed by legal counsel before formal commercial contracting.`,
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    metaDescription:
      'Accurate disclosure of local browser storage and Cloudflare Turnstile usage on the ALPHORAA AI INNOVATIONS website.',
    subtitle: `Effective Date: ${EFFECTIVE_DATE} — How ALPHORAA AI INNOVATIONS uses browser storage.`,
    sections: [
      {
        heading: '1. No Advertising or Analytics Trackers',
        body: 'ALPHORAA AI INNOVATIONS does not currently use advertising cookies, marketing pixels, or third-party behavioral analytics trackers on this website.',
      },
      {
        heading: '2. Essential Browser Storage We Actually Use',
        body: 'We use standard browser storage strictly for functional preferences and admin authentication: (a) localStorage key "alphoraa_cookie_consent_v1" remembers whether you accepted or dismissed our notice banner; (b) localStorage key "alphoraa-theme" remembers your dark or light theme preference; and (c) sessionStorage key "alphoraa_admin_token" stores the temporary session token exclusively when an administrator logs into /admin.',
      },
      {
        heading: '3. Spam Protection on Forms (Cloudflare Turnstile)',
        body: 'Our Contact and Testimonial Submission forms use Cloudflare Turnstile (loaded from challenges.cloudflare.com) to verify human submissions and block automated bots. Cloudflare may process technical request signals or set essential security tokens strictly for anti-bot verification.',
      },
      {
        heading: '4. Managing Browser Storage',
        body: 'You can clear localStorage, sessionStorage, or cookies at any time through your browser settings. Clearing them may reset your theme preference or require logging in again on /admin.',
      },
    ],
  },
};

export default function LegalPage({ type }: LegalPageProps) {
  const doc = LEGAL_COPY[type];
  useDocumentMeta(doc.title, doc.metaDescription);

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: doc.title }]}
        title={doc.title}
        subtitle={doc.subtitle}
      />
      <section className="py-14 sm:py-20 bg-black">
        <Container>
          <div className="max-w-3xl space-y-6">
            <div className="p-7 sm:p-10 rounded-3xl bg-[#0A0A0A] border border-white/10 space-y-6">
              {doc.sections.map((sec) => (
                <div key={sec.heading} className="space-y-2">
                  <h2 className="font-display text-lg font-bold text-[#EAF4FB]">
                    {sec.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-[#0A0A0A] border border-white/10 text-xs sm:text-sm text-[#9CA3AF] space-y-1">
              <p className="font-semibold text-white">Privacy &amp; Legal Contact</p>
              <p>
                {SITE_CONFIG.companyName} · Founder: {SITE_CONFIG.founder.name}
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contactPlaceholders.email}`}
                  className="text-[#5BB4F5] hover:underline"
                >
                  {SITE_CONFIG.contactPlaceholders.email}
                </a>{' '}
                · Phone: {SITE_CONFIG.contactPlaceholders.phone}
              </p>
              <p>Address: {SITE_CONFIG.contactPlaceholders.address}</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
