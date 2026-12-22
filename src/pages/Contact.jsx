import { useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from '../components/ui/Icons';
import { contactIcons } from '../components/ui/iconMaps';
import { contactFaqs, projectTypes, site } from '../data/portfolio';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  projectType: 'Website',
  message: '',
};

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Enter a valid email address.';
  if (form.subject.trim().length < 3) errors.subject = 'Add a short subject.';
  if (!form.projectType) errors.projectType = 'Pick one project type.';
  if (form.message.trim().length < 10) errors.message = 'Tell me a little more (at least 10 characters).';
  if (form.message.length > 600) errors.message = 'Please keep it under 600 characters.';
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [mailto, setMailto] = useState('');
  const formRef = useRef(null);

  const infos = useMemo(() => [
    { icon: 'mail', label: 'Email', value: site.email, note: 'Best for project enquiries', href: `mailto:${site.email}` },
    { icon: 'phone', label: 'Phone', value: site.phone, note: 'Call or message me directly', href: `tel:+919068645897` },
    { icon: 'chat', label: 'WhatsApp', value: 'Chat on WhatsApp', note: 'Direct message, no sign-up needed', href: site.whatsapp, external: true },
    { icon: 'pin', label: 'Location', value: site.location, note: site.timezone },
  ], []);

  const update = (field, value) => {
    const next = { ...form, [field]: value };
    setForm(next);
    if (submitted || touched[field]) {
      setErrors(validate(next));
    }
  };

  const blur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(form));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, projectType: true, message: true });
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      const el = formRef.current?.querySelector(`[name="${first}"]`);
      if (el) el.focus();
      return;
    }

    const subject = `${form.subject.trim()} — ${form.projectType}`;
    const body = [
      `Hi ${site.name.split(' ')[0] || 'there'},`,
      '',
      form.message.trim(),
      '',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Project type: ${form.projectType}`,
    ].join('\n');
    const link = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setMailto(link);
    setSubmitted(true);
    window.setTimeout(() => {
      try { window.location.href = link; } catch { /* email client unavailable — the draft link below still works */ }
    }, 60);
  };

  const resetForm = () => {
    setForm(initialForm);
    setErrors({});
    setTouched({});
    setSubmitted(false);
    setMailto('');
  };

  const fieldState = (field) => ({
    invalid: Boolean(errors[field] && (touched[field] || submitted)),
  });

  return (
    <>
      <header className="page-head" style={{ paddingBottom: 48 }}>
        <div className="container">
          <div className="eyebrow"><b>08</b> — Contact</div>
          <div className="head-grid">
            <h1 className="h1">Let's talk.</h1>
            <div>
              <p className="lede">Tell me what you're building. I read every message myself.</p>
              <span className="avail" style={{ marginTop: 20 }}><i />{site.availability}</span>
            </div>
          </div>
        </div>
      </header>

      <section style={{ padding: '10px 0 0' }}>
        <div className="container">
          <div className="contact-grid">
            <div>
              {infos.map((info) => {
                const Icon = contactIcons[info.icon];
                return (
                  <div className="info-card" key={info.label} data-reveal>
                    <span className="ic"><Icon /></span>
                    <div>
                      <small>{info.label}</small>
                      {info.href ? <b><a href={info.href} {...(info.external ? { target: '_blank', rel: 'noreferrer' } : {})}>{info.value}</a></b> : <b>{info.value}</b>}
                      <span>{info.note}</span>
                    </div>
                  </div>
                );
              })}

              <div className="call-link is-pending" aria-disabled="true" title="Booking link coming soon">
                <div>
                  <b>Prefer a call? <span className="pending-tag">Soon</span></b>
                  <span> booking link coming soon</span>
                </div>
                <span className="icon-btn"><ArrowUpRight /></span>
              </div>

              <div className="eyebrow" style={{ margin: '26px 0 14px' }}><b>Elsewhere</b></div>
              <div className="contact-socials">
                {site.socials.map((social) => (
                  <a key={social.label} href={social.url} target="_blank" rel="noreferrer">{social.label}</a>
                ))}
              </div>

            </div>

            <div className="form-panel" data-reveal>
              {submitted ? (
                <div className="form-success" role="status" aria-live="polite">
                  <span className="success-check">
                    <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4.5 10.5 3.6 3.6 7.4-8" /></svg>
                  </span>
                  <h3>Message is ready in your email app.</h3>
                  <p>
                    I've opened a pre-filled draft addressed to {site.email}. Press send there and it will reach me.
                    If nothing opened, use the button below.
                  </p>
                  <div className="project-actions">
                    <a className="btn btn-primary btn-sm" href={mailto}>Open email draft <ArrowUpRight /></a>
                    <button className="btn btn-glass btn-sm" type="button" onClick={resetForm}>Send another message</button>
                  </div>
                  <button
                    type="button"
                    className="field-copy"
                    style={{ background: 'none', border: 0, color: 'var(--smoke)', fontSize: 12.5, textDecoration: 'underline', textUnderlineOffset: 4, padding: 0 }}
                    onClick={() => navigator.clipboard?.writeText(`${site.email}\n\n${form.message}`)}
                  >
                    Copy message text instead
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={onSubmit} noValidate>
                  {Object.keys(errors).length > 0 && (submitted || Object.keys(touched).length > 0) && (
                    <div className="form-error-summary" role="alert">
                      Please fix the highlighted fields before sending.
                    </div>
                  )}

                  <div className="f-row">
                    <div className={`field${fieldState('name').invalid ? ' invalid' : ''}`}>
                      <label htmlFor="contact-name">Name</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(event) => update('name', event.target.value)}
                        onBlur={() => blur('name')}
                        aria-invalid={fieldState('name').invalid}
                        aria-describedby={fieldState('name').invalid ? 'error-name' : undefined}
                      />
                      {fieldState('name').invalid && <span className="error-msg" id="error-name">{errors.name}</span>}
                    </div>
                    <div className={`field${fieldState('email').invalid ? ' invalid' : ''}`}>
                      <label htmlFor="contact-email">Email</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(event) => update('email', event.target.value)}
                        onBlur={() => blur('email')}
                        aria-invalid={fieldState('email').invalid}
                        aria-describedby={fieldState('email').invalid ? 'error-email' : undefined}
                      />
                      {fieldState('email').invalid && <span className="error-msg" id="error-email">{errors.email}</span>}
                    </div>
                  </div>

                  <div className={`field${fieldState('subject').invalid ? ' invalid' : ''}`}>
                    <label htmlFor="contact-subject">Subject <em>Required</em></label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="New product — collaboration"
                      value={form.subject}
                      onChange={(event) => update('subject', event.target.value)}
                      onBlur={() => blur('subject')}
                      aria-invalid={fieldState('subject').invalid}
                      aria-describedby={fieldState('subject').invalid ? 'error-subject' : undefined}
                    />
                    {fieldState('subject').invalid && <span className="error-msg" id="error-subject">{errors.subject}</span>}
                  </div>

                  <div className="field">
                    <label>Project type <em>Pick one</em></label>
                    <div className="type-row" role="group" aria-label="Project type">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          className={`chip${form.projectType === type ? ' on' : ''}`}
                          aria-pressed={form.projectType === type}
                          onClick={() => { update('projectType', type); setTouched((prev) => ({ ...prev, projectType: true })); }}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={`field textarea${fieldState('message').invalid ? ' invalid' : ''}`}>
                    <label htmlFor="contact-message">Message <em>{form.message.length} / 600</em></label>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Tell me about the product, the people using it, and what “done” looks like…"
                      value={form.message}
                      onChange={(event) => update('message', event.target.value)}
                      onBlur={() => blur('message')}
                      maxLength={600}
                      aria-invalid={fieldState('message').invalid}
                      aria-describedby={fieldState('message').invalid ? 'error-message' : undefined}
                    />
                    {fieldState('message').invalid
                      ? <span className="error-msg" id="error-message">{errors.message}</span>
                      : (
                        <div className="hint">
                          <span>No attachments needed — we can share files later.</span>
                          <span>600 max</span>
                        </div>
                      )}
                  </div>

                  <div className="submit-row">
                    <button className="btn btn-primary" type="submit">
                      Send message
                      <svg className="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="16" height="16" aria-hidden="true"><path d="M3 8h10M9.2 4.2 13 8l-3.8 3.8" /></svg>
                    </button>
                    <p>Your email app opens with a ready-to-send draft. No newsletters, no spam.</p>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="faq">
            {contactFaqs.map((faq, index) => {
              const open = openFaq === index;
              return (
                <div className={`faq-item${open ? ' open' : ''}`} key={faq.q}>
                  <button
                    className="faq-q"
                    type="button"
                    aria-expanded={open}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenFaq(open ? -1 : index)}
                  >
                    {faq.q}
                    <span className="pm">{open ? '−' : '+'}</span>
                  </button>
                  <div className="faq-a" id={`faq-answer-${index}`}>{faq.a}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
