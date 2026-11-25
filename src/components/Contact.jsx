import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TelegramIcon, PhoneCallIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copyError, setCopyError] = useState('');

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Please provide your name';
    } else if (formData.name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address';
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      errs.subject = 'Please specify a subject';
    } else if (formData.subject.trim().length < 3) {
      errs.subject = 'Subject must be at least 3 characters';
    }

    if (!formData.message.trim()) {
      errs.message = 'Please enter your message';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters';
    }

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmissionError('');
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmissionError('');
    try {
      const apiBase = import.meta.env.VITE_API_BASE_URL || '';
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        setSubmissionError(result.error || 'Your message could not be sent. Please try again.');
        return;
      }

      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmissionError('Unable to reach the contact service. Please try again or email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    setCopyError('');
    try {
      await navigator.clipboard.writeText(personalInfo.socialLinks.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopyError('Clipboard access is unavailable. Select and copy the email address instead.');
    }
  };

  return (
    <section id="contact" className="section contact-section reveal" aria-labelledby="contact-title">
      <div className="container">
        <div className="editorial-grid">
          <div className="editorial-label">
            <span className="editorial-kicker">Contact</span>
            <h2 className="editorial-heading" id="contact-title">Say Hello</h2>
            <p className="editorial-sub">
              Open to internships, practical projects, and technical collaboration.
            </p>
          </div>
          <div className="contact-layout">
          {/* Left Column: Direct Channels */}
          <div className="contact-channels">
            <div className="contact-panel">
              <h3>Contact Channels</h3>
              <p className="contact-panel__lead">
                Reach out directly via email, phone, Telegram, or connect on LinkedIn and GitHub.
              </p>

              <div className="contact-item-list">
                <div className="contact-item">
                  <div className="contact-item__left">
                    <div className="contact-item__icon"><MapPin size={18} /></div>
                    <div>
                      <div className="contact-item__label">Location</div>
                      <div className="contact-item__value">Jimma, Ethiopia</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item__left">
                    <div className="contact-item__icon"><Mail size={18} /></div>
                    <div>
                      <div className="contact-item__label">Email</div>
                      <a href={`mailto:${personalInfo.socialLinks.email}`} className="contact-item__value">
                        {personalInfo.socialLinks.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copiedEmail ? 'Email address copied' : 'Copy email address'}
                    title="Copy email address"
                    className="contact-copy-btn"
                  >
                    {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                {copyError && <p className="contact-status" role="status">{copyError}</p>}

                <div className="contact-item">
                  <div className="contact-item__left">
                    <div className="contact-item__icon"><PhoneCallIcon size={18} /></div>
                    <div>
                      <div className="contact-item__label">Phone (Primary)</div>
                      <a href={`tel:${personalInfo.socialLinks.phonePrimary}`} className="contact-item__value">
                        {personalInfo.socialLinks.phonePrimary}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item__left">
                    <div className="contact-item__icon"><TelegramIcon size={18} /></div>
                    <div>
                      <div className="contact-item__label">Telegram</div>
                      <a
                        href={personalInfo.socialLinks.telegram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-item__value"
                      >
                        <span>{personalInfo.socialLinks.telegramHandle}</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item__left">
                    <div className="contact-item__icon"><GithubIcon size={18} /></div>
                    <div>
                      <div className="contact-item__label">GitHub</div>
                      <a
                        href={personalInfo.socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-item__value"
                      >
                        <span>{personalInfo.socialLinks.githubUsername}</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item__left">
                    <div className="contact-item__icon"><LinkedinIcon size={18} /></div>
                    <div>
                      <div className="contact-item__label">LinkedIn</div>
                      <a
                        href={personalInfo.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-item__value"
                      >
                        <span>chala-jima</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-panel">
            <h3>Send a Direct Message</h3>
            <p className="contact-panel__lead">
              Interested in discussing an internship, technical project, or cybersecurity topic? Send a message below.
            </p>

            {isSubmitted ? (
              <div className="contact-success" role="status" aria-live="polite">
                <div style={{ margin: '0 auto 0.85rem', width: '44px', height: '44px', borderRadius: '50%', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CheckCircle2 size={24} />
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                  Message Sent Successfully!
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                  Thank you for reaching out. Chala will review your message promptly.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="btn btn-secondary"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                {submissionError && <p className="contact-status" role="alert">{submissionError}</p>}
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="contact-field">
                    <label htmlFor="contact-name">Your Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      minLength={2}
                      maxLength={100}
                      placeholder="e.g. Jane Doe"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                      <span id="name-error" className="contact-error">
                        <AlertCircle size={12} />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email">Your Email *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      maxLength={255}
                      placeholder="e.g. jane@example.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <span id="email-error" className="contact-error">
                        <AlertCircle size={12} />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-subject">Subject *</label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      minLength={3}
                      maxLength={200}
                      placeholder="e.g. Cybersecurity Internship / Project Discussion"
                      aria-invalid={!!errors.subject}
                      aria-describedby={errors.subject ? 'subject-error' : undefined}
                    />
                    {errors.subject && (
                      <span id="subject-error" className="contact-error">
                        <AlertCircle size={12} />
                        {errors.subject}
                      </span>
                    )}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-message">Message *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      minLength={10}
                      maxLength={5000}
                      placeholder="Write your message here (min. 10 characters)..."
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                    />
                    {errors.message && (
                      <span id="message-error" className="contact-error">
                        <AlertCircle size={12} />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary"
                    style={{ width: '100%', opacity: isSubmitting ? 0.7 : 1 }}
                  >
                    <Send size={16} aria-hidden="true" />
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
