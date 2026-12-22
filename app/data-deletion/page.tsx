"use client";
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { content } from '../translations';

const DataProtectionAndDeletionPolicy = () => {
  const [language, setLanguage] = React.useState<'en' | 'hi'>('en');
  const t = content[language];

  return (
    <div className={`min-h-screen ${language === 'hi' ? 'font-hindi' : ''}`}>
      <Navbar t={t.nav} language={language} setLanguage={setLanguage} />

      <main className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          
          {/* Header Section */}
          <div className="mb-12 border-b border-slate-100 pb-10 text-left">
            <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
              Data Protection &amp; Deletion Policy
            </h1>
            <p className="text-slate-500 text-sm">
              Effective Date: <span className="font-medium text-slate-700">December 22, 2026</span>
            </p>
          </div>

          {/* Policy Body */}
          <div className="space-y-10 text-slate-700 leading-relaxed text-justify">
            
            <section>
              <p>
                This Data Protection &amp; Deletion Policy describes how <strong>LYSS TECHNOLOGY PRIVATE LIMITED</strong> and its affiliates (collectively &ldquo;LYSS TECHNOLOGY PRIVATE LIMITED, we, our, us&rdquo;) safeguard personal data and process deletion requests across platforms operated by us—including <a href="https://lyss.in" className="text-purple-700 font-medium hover:underline">https://lyss.in</a>, <strong>ATPLC (atplc.in)</strong>, <strong>Mithila Aayojan (aayojan.lyss.in)</strong>, <strong>Examvia (examvia.lyss.in)</strong>, and <strong>Stockman</strong>.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 text-left">1. Data Protection Practices</h2>
              <p className="mb-3">
                We apply reasonable technical and organizational safeguards to protect your personal information against unauthorized access, alteration, or disclosure:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-left">
                <li>
                  <strong>Encrypted Transmission:</strong> Data exchanged between your browser or device and our servers is transmitted over HTTPS/TLS encryption.
                </li>
                <li>
                  <strong>Credential Security:</strong> Account passwords are stored as one-way cryptographic hashes (such as <code>argon2id</code>) rather than plaintext, and protected API routes use signed authentication tokens and rate limiting.
                </li>
                <li>
                  <strong>Access Control &amp; Isolation:</strong> Production databases and cloud object storage are restricted to authorized system processes and personnel on a need-to-know basis.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 text-left">2. Right to Erasure &amp; Data Deletion</h2>
              <p>
                Users have the right to request the deletion of their personal data and associated account records collected through our Platforms, subject to applicable legal, regulatory, and contractual retention obligations.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 text-left">3. Data Covered by Deletion Requests</h2>
              <p className="mb-3">
                Upon verification and approval of a deletion request, we will permanently delete or irreversibly anonymize the following categories of data, where applicable:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-left">
                <li>
                  <strong>Account &amp; Identity Data:</strong> Full name, email address, mobile/WhatsApp number, login credentials (password hashes), and profile photographs.
                </li>
                <li>
                  <strong>Platform Activity &amp; Course Data:</strong> Enrolled course records, dashboard preferences, uploaded assignments, and non-certified learning logs.
                </li>
                <li>
                  <strong>Event &amp; Registration Data:</strong> Guest registration forms, event check-in statuses, and food-claim/QR pass metadata (for Mithila Aayojan).
                </li>
                <li>
                  <strong>Examination Data:</strong> Candidate profiles, practice test attempts, and uploaded OMR sheet images stored on cloud infrastructure (for Examvia).
                </li>
                <li>
                  <strong>Third-Party Integrations:</strong> Tokens, phone numbers, or messaging preferences linked via Meta/WhatsApp Business API or Google Sign-In.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 text-left">4. Data Retained for Legal, Financial &amp; Academic Compliance</h2>
              <p className="mb-3">
                In accordance with Indian tax, corporate, and educational verification standards, certain records cannot be immediately deleted and will be retained in restricted, read-only storage only for the legally required period:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-left">
                <li>
                  <strong>Billing &amp; Tax Records:</strong> Invoices, payment transaction IDs (e.g., Razorpay/Cashfree references), GST billing details, and udhaar/POS ledgers (typically retained for up to 8 financial years under applicable Indian tax laws).
                </li>
                <li>
                  <strong>Issued Certificates &amp; Verification Logs:</strong> Internship acceptance letters, course completion certificates, and exam result records issued by ATPLC or partner institutions, retained solely to prevent fraud and verify authenticity.
                </li>
                <li>
                  <strong>Security &amp; Abuse Logs:</strong> Server access logs, rate-limiting records, and audit trails maintained temporarily for fraud prevention, cybersecurity, and dispute resolution.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 text-left">5. Local / Offline Data (Progressive Web Apps)</h2>
              <p>
                For offline-first applications (such as Mithila Aayojan, Examvia, and Stockman PWAs), cached copies of data may reside locally on your device inside browser storage (e.g., IndexedDB/Dexie.js and Service Worker caches). Server-side deletion removes your data from our cloud databases, while clearing local device data requires signing out or clearing your browser/app site storage on your device.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 text-left">6. Deletion Request Procedure &amp; Verification</h2>
              <p className="mb-3">
                To protect your account from unauthorized deletion, all requests must undergo identity verification:
              </p>
              <ol className="list-decimal pl-6 space-y-2 text-left">
                <li>
                  Send an email with the subject <strong>&ldquo;Data Deletion Request&rdquo;</strong> to <a href="mailto:support@lyss.in?subject=Data%20Deletion%20Request" className="text-purple-700 font-medium hover:underline">support@lyss.in</a> from your registered email address, or contact our Grievance Officer from your verified mobile/WhatsApp number.
                </li>
                <li>
                  We may send a one-time verification code (OTP) or confirmation link to verify ownership of the account.
                </li>
                <li>
                  Unverified requests will not be processed and will automatically expire after 14 days.
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 text-left">7. Processing Timelines &amp; Backups</h2>
              <p>
                We will acknowledge receipt of your deletion request within <strong>48 hours</strong> (2 business days). Verified requests are typically processed and removed from active production databases within <strong>15 business days</strong> (and generally no later than <strong>30 days</strong> for complex multi-tenant or institutional accounts). Residual copies in encrypted, automated database backups are purged automatically during our regular backup rotation cycle (typically within 30 to 60 days) and will not be restored to active systems except in the event of a disaster recovery scenario, after which your deletion request will be re-applied.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-3 text-left">8. Third-Party &amp; Institutional Accounts</h2>
              <p>
                If your account was created through an educational institution, employer, or event organizer (for example, a college cohort on ATPLC or an event managed by a third-party organizer on Mithila Aayojan), we may notify or coordinate with the relevant Data Fiduciary or organizer before deleting shared institutional records.
              </p>
            </section>

            {/* Grievance Officer Box - Styled as a Professional Card */}
            <section className="mt-16 bg-slate-50 rounded-2xl p-8 border border-slate-200 text-left shadow-sm">
              <h2 className="text-lg font-bold text-purple-900 mb-6 uppercase tracking-wider">Grievance Redressal</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                <div>
                  <p className="text-slate-500 uppercase text-[10px] font-bold mb-1">Grievance Officer</p>
                  <p className="text-slate-900 font-semibold text-base mb-4">Mr. Atul Kumar</p>
                  
                  <p className="text-slate-500 uppercase text-[10px] font-bold mb-1">Designation</p>
                  <p className="text-slate-900 mb-4 font-medium">CEO</p>
                </div>
                <div>
                  <p className="text-slate-500 uppercase text-[10px] font-bold mb-1">Contact Details</p>
                  <p className="text-slate-900 font-medium">+91-6205695667</p>
                  <p className="text-purple-700 font-medium mt-2">support@lyss.in</p>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-200">
                <p className="text-slate-500 uppercase text-[10px] font-bold mb-1">Registered Address</p>
                <p className="text-slate-700 italic">
                  3/365, Aryan Bhawan, Lakho Binda Campus, Santunagar, Madhubani (Bihar)-847211
                </p>
              </div>
            </section>

          </div>
        </div>
      </main>

      <Footer t={t} />
    </div>
  );
};

export default DataProtectionAndDeletionPolicy;

