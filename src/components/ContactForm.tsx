"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import styles from "./Contact.module.css";

interface Rule {
  required: boolean;
  minLength?: number;
  pattern?: RegExp;
  label: string;
}

const RULES: Record<string, Rule> = {
  fullName: { required: true, minLength: 2, label: "Full name" },
  phone: { required: true, pattern: /^[0-9+\-\s()]{7,20}$/, label: "Phone number" },
  email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, label: "Email" },
  productName: { required: true, minLength: 2, label: "Product name" },
  carBrand: { required: true, label: "Car brand" },
  carModel: { required: true, label: "Car model" },
  vehicleYear: { required: true, pattern: /^(19|20)\d{2}$/, label: "Vehicle year" },
  serviceNeeded: { required: true, label: "Service needed" },
  budget: { required: false, label: "Budget" },
  message: { required: true, minLength: 10, label: "Message" },
};

type Values = Record<keyof typeof RULES, string>;

const EMPTY: Values = {
  fullName: "",
  phone: "",
  email: "",
  productName: "",
  carBrand: "",
  carModel: "",
  vehicleYear: "",
  serviceNeeded: "",
  budget: "",
  message: "",
};

function validate(name: string, value: string): string | null {
  const rule = RULES[name];
  if (!rule) return null;
  const v = value.trim();
  if (rule.required && v === "") return `${rule.label} is required.`;
  if (v !== "" && rule.minLength && v.length < rule.minLength)
    return `${rule.label} must be at least ${rule.minLength} characters.`;
  if (v !== "" && rule.pattern && !rule.pattern.test(v))
    return `Please enter a valid ${rule.label.toLowerCase()}.`;
  return null;
}

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [requestId, setRequestId] = useState<number | null>(null);
  const [submitError, setSubmitError] = useState("");

  // Pre-fill the message when arriving from a product "Order" link
  useEffect(() => {
    const product = searchParams.get("product");
    if (product) {
      setValues((v) => ({
        ...v,
        productName: product,
        message: `Hi, I'd like a quotation for: ${product}.`,
      }));
    }
  }, [searchParams]);

  const setField = (name: string, value: string) =>
    setValues((v) => ({ ...v, [name]: value }));

  const validateField = (name: string) => {
    const msg = validate(name, values[name as keyof Values]);
    setErrors((e) => {
      const next = { ...e };
      if (msg) next[name] = msg;
      else delete next[name];
      return next;
    });
    return !msg;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    Object.keys(RULES).forEach((name) => {
      const msg = validate(name, values[name as keyof Values]);
      if (msg) nextErrors[name] = msg;
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const first = document.querySelector<HTMLElement>(
        `.${styles.invalid} input, .${styles.invalid} select, .${styles.invalid} textarea`
      );
      first?.focus();
      return;
    }

    setSubmitError("");
    setSubmitting(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      const response = await fetch(`${apiUrl.replace(/\/$/, "")}/api/requests`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message || "Unable to send your request.");
      }

      const data = await response.json();
      setSubmitting(false);
      setValues(EMPTY);
      setRequestId(data.request?.id ?? null);
      setSuccess(true);
      document
        .querySelector(`.${styles.formSuccess}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => setSuccess(false), 6000);
    } catch (error) {
      setSubmitting(false);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to send your request. Please try again."
      );
    }
  };

  const fieldClass = (name: string) =>
    `${styles.field} ${errors[name] ? styles.invalid : ""}`;

  return (
    <div className="reveal">
      <h2 style={{ marginBottom: 8 }}>Request a Quotation</h2>
      <p style={{ color: "var(--muted)", marginBottom: 26 }}>
        Fill in the details below and we&apos;ll get back to you within 24 hours.
      </p>

      <div
        className={`${styles.formSuccess} ${success ? styles.show : ""}`}
      >
        <i className="fa-solid fa-circle-check" />
        <span>
           Thanks — your request has been stored and received. We&apos;ll be in
           touch shortly.
           {requestId && <span> Reference: #{requestId}</span>}
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.formGrid}>
          <div className={fieldClass("fullName")}>
            <label htmlFor="fullName">
              Full Name <span className={styles.req}>*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="e.g. Sokha Chan"
              value={values.fullName}
              onChange={(e) => setField("fullName", e.target.value)}
              onBlur={() => validateField("fullName")}
            />
            <span className={styles.errorMsg}>{errors.fullName}</span>
          </div>

          <div className={fieldClass("phone")}>
            <label htmlFor="phone">
              Phone Number <span className={styles.req}>*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="e.g. 087273155"
              value={values.phone}
              onChange={(e) => setField("phone", e.target.value)}
              onBlur={() => validateField("phone")}
            />
            <span className={styles.errorMsg}>{errors.phone}</span>
          </div>

          <div className={fieldClass("email")}>
            <label htmlFor="email">
              Email <span className={styles.req}>*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@email.com"
              value={values.email}
              onChange={(e) => setField("email", e.target.value)}
              onBlur={() => validateField("email")}
            />
            <span className={styles.errorMsg}>{errors.email}</span>
          </div>

          <div className={fieldClass("productName")}>
            <label htmlFor="productName">
              Product Name <span className={styles.req}>*</span>
            </label>
            <input
              type="text"
              id="productName"
              name="productName"
              placeholder="e.g. Forged Wheel Set"
              value={values.productName}
              onChange={(e) => setField("productName", e.target.value)}
              onBlur={() => validateField("productName")}
            />
            <span className={styles.errorMsg}>{errors.productName}</span>
          </div>

          <div className={fieldClass("carBrand")}>
            <label htmlFor="carBrand">
              Car Brand <span className={styles.req}>*</span>
            </label>
            <input
              type="text"
              id="carBrand"
              name="carBrand"
              placeholder="e.g. Toyota"
              value={values.carBrand}
              onChange={(e) => setField("carBrand", e.target.value)}
              onBlur={() => validateField("carBrand")}
            />
            <span className={styles.errorMsg}>{errors.carBrand}</span>
          </div>

          <div className={fieldClass("carModel")}>
            <label htmlFor="carModel">
              Car Model <span className={styles.req}>*</span>
            </label>
            <input
              type="text"
              id="carModel"
              name="carModel"
              placeholder="e.g. GR86"
              value={values.carModel}
              onChange={(e) => setField("carModel", e.target.value)}
              onBlur={() => validateField("carModel")}
            />
            <span className={styles.errorMsg}>{errors.carModel}</span>
          </div>

          <div className={fieldClass("vehicleYear")}>
            <label htmlFor="vehicleYear">
              Vehicle Year <span className={styles.req}>*</span>
            </label>
            <input
              type="text"
              id="vehicleYear"
              name="vehicleYear"
              placeholder="e.g. 2023"
              value={values.vehicleYear}
              onChange={(e) => setField("vehicleYear", e.target.value)}
              onBlur={() => validateField("vehicleYear")}
            />
            <span className={styles.errorMsg}>{errors.vehicleYear}</span>
          </div>

          <div className={fieldClass("serviceNeeded")}>
            <label htmlFor="serviceNeeded">
              Service Needed <span className={styles.req}>*</span>
            </label>
            <select
              id="serviceNeeded"
              name="serviceNeeded"
              value={values.serviceNeeded}
              onChange={(e) => setField("serviceNeeded", e.target.value)}
              onBlur={() => validateField("serviceNeeded")}
            >
              <option value="">Select a service</option>
              <option>Product Purchase / Order</option>
              <option>Installation Service</option>
              <option>Performance Tuning</option>
              <option>Service Package</option>
              <option>General Enquiry</option>
            </select>
            <span className={styles.errorMsg}>{errors.serviceNeeded}</span>
          </div>

          <div className={fieldClass("budget")}>
            <label htmlFor="budget">Budget (Optional)</label>
            <select
              id="budget"
              name="budget"
              value={values.budget}
              onChange={(e) => setField("budget", e.target.value)}
            >
              <option value="">Select a range</option>
              <option>Under $200</option>
              <option>$200 – $500</option>
              <option>$500 – $1,000</option>
              <option>$1,000 – $2,500</option>
              <option>$2,500+</option>
            </select>
            <span className={styles.errorMsg} />
          </div>

          <div className={`${fieldClass("message")} ${styles.full}`}>
            <label htmlFor="message">
              Message <span className={styles.req}>*</span>
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell us about your car and what you're looking for..."
              value={values.message}
              onChange={(e) => setField("message", e.target.value)}
              onBlur={() => validateField("message")}
            />
            <span className={styles.errorMsg}>{errors.message}</span>
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={submitting}
        >
          {submitting ? (
            <>
              <span className={styles.spinner} /> Sending...
            </>
          ) : (
            <>
              <i className="fa-solid fa-paper-plane" /> Send Request
            </>
          )}
        </button>
        {submitError && <p className={styles.submitError}>{submitError}</p>}
        <p className={styles.formNote}>
          By submitting, you agree to be contacted by GooDBy3 Garage regarding
          your request.
        </p>
      </form>
    </div>
  );
}
