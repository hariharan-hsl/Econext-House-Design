import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import Toast from './Toast';
import './Contact.css';

const defaultApiBase = import.meta.env.PROD
  ? 'https://econext-house-design.onrender.com'
  : 'http://localhost:5000';
const API_BASE = (import.meta.env.VITE_API_BASE || defaultApiBase).replace(/\/+$/, '');
const FORMSPREE_URL = 'https://formspree.io/f/xqpbzaag';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  subject: '',
  service: 'Eco Home Construction',
  property: 'New Build',
  message: '',
  phone: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({});
  const [toast, setToast] = useState({ open: false, type: 'success', message: '', name: '' });

  const errors = useMemo(() => {
    const e = {};
    if (!form.firstName.trim() || form.firstName.trim().length < 2) e.firstName = 'Please enter your first name.';
    if (!form.lastName.trim() || form.lastName.trim().length < 2) e.lastName = 'Please enter your last name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.service) e.service = 'Please select a service.';
    if (!form.property) e.property = 'Please select a property type.';
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
    return e;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };
  const handleBlur = (e) => setTouched((p) => ({ ...p, [e.target.name]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({
      firstName: true, lastName: true, email: true,
      service: true, property: true, message: true,
    });
    setStatus({ type: '', text: '' });
    if (!isValid) {
      const msg = 'Please fix the highlighted fields before submitting.';
      setStatus({ type: 'error', text: msg });
      setToast({ open: true, type: 'error', message: msg });
      return;
    }
    setLoading(true);
    const submittedName = `${form.firstName} ${form.lastName}`.trim();
    try {
      const formData = new FormData(e.currentTarget);
      formData.append('name', submittedName);
      const [databaseResult, formspreeResult] = await Promise.allSettled([
        axios.post(`${API_BASE}/api/enquiries`, {
          name: submittedName,
          email: form.email,
          phone: form.phone || 'N/A',
          service: `${form.service} • ${form.property}`,
          budget: form.subject || '',
          message: form.message,
        }),
        axios.post(FORMSPREE_URL, formData, {
          headers: { Accept: 'application/json' },
        }),
      ]);

      if (databaseResult.status === 'fulfilled' && formspreeResult.status === 'fulfilled') {
        const msg = formspreeResult.value.data?.message
          || databaseResult.value.data.message
          || 'Enquiry submitted successfully!';
        setStatus({ type: 'success', text: msg });
        setToast({ open: true, type: 'success', message: msg, name: submittedName });
        setForm(initialForm);
        setTouched({});
      } else if (databaseResult.status === 'fulfilled' || formspreeResult.status === 'fulfilled') {
        const savedBy = databaseResult.status === 'fulfilled' ? 'MongoDB' : 'Formspree';
        const failedAt = databaseResult.status === 'rejected' ? 'MongoDB' : 'Formspree';
        const msg = `Your enquiry was received by ${savedBy}, but could not be saved to ${failedAt}. Please contact us before submitting again.`;
        setStatus({ type: 'error', text: msg });
        setToast({ open: true, type: 'error', message: msg });
      } else {
        const databaseError = databaseResult.reason?.response?.data?.message || 'Request failed.';
        const formspreeError = formspreeResult.reason?.response?.data?.errors
          ?.map((error) => error.message)
          .join(' ') || formspreeResult.reason?.response?.data?.error || 'Request failed.';
        const msg = `Could not submit your enquiry. Formspree: ${formspreeError} MongoDB: ${databaseError}`;
        setStatus({ type: 'error', text: msg });
        setToast({ open: true, type: 'error', message: msg });
      }
    } catch (err) {
      const msg = err?.message || 'Unable to submit your enquiry. Please try again.';
      setStatus({ type: 'error', text: msg });
      setToast({ open: true, type: 'error', message: msg });
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    { icon: <FiPhone />, label: 'Phone', value: '+1 (555) 245-8890' },
    { icon: <FiMail />, label: 'Email', value: 'hello@econext.build' },
    { icon: <FiMapPin />, label: 'Location', value: 'Saint Paul, Minnesota' },
  ];

  return (
    <section className="section contact band-cream" id="contact">
      <Toast
        open={toast.open}
        type={toast.type}
        message={toast.message}
        name={toast.name}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        duration={3000}
      />

      <div className="container">
        <div className="contact-head">
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Get Your Free Estimate.</h2>
          <p className="section-subtitle">
            Tell us about your project and property. A certified eco builder will get back to
            you within one business day.
          </p>
        </div>

        <div className="contact-cards">
          {cards.map((c, i) => (
            <motion.div
              key={c.label}
              className="contact-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              <span className="contact-card-icon">{c.icon}</span>
              <div>
                <h4>{c.label}</h4>
                <p>{c.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="field-row">
            <div className="field">
              <label>First Name *</label>
              <input
                name="firstName" value={form.firstName} onChange={handleChange} onBlur={handleBlur}
                placeholder="John"
                className={touched.firstName && errors.firstName ? 'input-error' : ''}
              />
              {touched.firstName && errors.firstName && <small className="field-error">{errors.firstName}</small>}
            </div>
            <div className="field">
              <label>Last Name *</label>
              <input
                name="lastName" value={form.lastName} onChange={handleChange} onBlur={handleBlur}
                placeholder="Doe"
                className={touched.lastName && errors.lastName ? 'input-error' : ''}
              />
              {touched.lastName && errors.lastName && <small className="field-error">{errors.lastName}</small>}
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label>Email Address *</label>
              <input
                type="email" name="email" value={form.email} onChange={handleChange} onBlur={handleBlur}
                placeholder="you@email.com"
                className={touched.email && errors.email ? 'input-error' : ''}
              />
              {touched.email && errors.email && <small className="field-error">{errors.email}</small>}
            </div>
            <div className="field">
              <label>Subject</label>
              <input
                name="subject" value={form.subject} onChange={handleChange}
                placeholder="Budget range (optional)"
              />
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label>Service Type *</label>
              <select
                name="service" value={form.service} onChange={handleChange} onBlur={handleBlur}
                className={touched.service && errors.service ? 'input-error' : ''}
              >
                <option>Eco Home Construction</option>
                <option>Green Renovation</option>
                <option>Solar-Ready Planning</option>
                <option>Consultation</option>
              </select>
              {touched.service && errors.service && <small className="field-error">{errors.service}</small>}
            </div>
            <div className="field">
              <label>Property Type *</label>
              <select
                name="property" value={form.property} onChange={handleChange} onBlur={handleBlur}
                className={touched.property && errors.property ? 'input-error' : ''}
              >
                <option>New Build</option>
                <option>Detached Home</option>
                <option>Apartment / Condo</option>
                <option>Commercial</option>
              </select>
              {touched.property && errors.property && <small className="field-error">{errors.property}</small>}
            </div>
          </div>

          <div className="field">
            <label>Phone (optional)</label>
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 555 000 0000" />
          </div>

          <div className="field">
            <label>Comments *</label>
            <textarea
              name="message" value={form.message} onChange={handleChange} onBlur={handleBlur}
              placeholder="Tell us about your project, goals and timeline..."
              rows="5"
              className={touched.message && errors.message ? 'input-error' : ''}
            />
            {touched.message && errors.message && <small className="field-error">{errors.message}</small>}
          </div>

          {status.text && <div className={`form-status ${status.type}`}>{status.text}</div>}

          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send Estimate Request'}
          </button>
        </motion.form>
      </div>
    </section>
  );
}