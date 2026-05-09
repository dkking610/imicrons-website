"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";

const courses = [
  "Full Stack Development",
  "Data Science & Data Analytics",
  "Cloud Computing",
  "Cyber Security & Ethical Hacking",
  "AI & Machine Learning",
  "DevOps Engineering",
  "Mobile App Development",
  "UI/UX Design",
  "Software Testing (Selenium/Automation)",
  "Blockchain Technology",
  "Internet of Things (IoT)",
  "Robotic Process Automation (RPA)"
];

type FormState = {
  fullName: string;
  collegeName: string;
  yearOfStudy: string;
  course: string;
  whatsappNumber: string;
};

type ErrorState = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  fullName: "",
  collegeName: "",
  yearOfStudy: "",
  course: "",
  whatsappNumber: ""
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState<ErrorState>({});

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const validate = () => {
    const nextErrors: ErrorState = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!form.collegeName.trim()) nextErrors.collegeName = "Please enter your college name.";
    if (!form.yearOfStudy) nextErrors.yearOfStudy = "Please select your year of study.";
    if (!form.course) nextErrors.course = "Please select a course.";
    if (!form.whatsappNumber.trim()) {
      nextErrors.whatsappNumber = "Please enter your WhatsApp number.";
    } else if (!/^[6-9]\d{9}$/.test(form.whatsappNumber.trim())) {
      nextErrors.whatsappNumber = "Please enter a valid 10-digit Indian mobile number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const message = [
      "Hello imicrons! I want to register for an internship.",
      "",
      `Name: ${form.fullName.trim()}`,
      `College: ${form.collegeName.trim()}`,
      `Year: ${form.yearOfStudy}`,
      `Course: ${form.course}`,
      `Phone: ${form.whatsappNumber.trim()}`
    ].join("\n");

    window.open(`https://wa.me/919524888294?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setForm(initialState);
  };

  const fieldClass =
    "min-h-[52px] w-full min-w-0 rounded-2xl border border-forest/10 bg-white/80 px-4 py-3 text-forest outline-none transition placeholder:text-forest/35 focus:border-teal focus:ring-4 focus:ring-teal/10";

  return (
    <form onSubmit={submit} noValidate className="grid w-full min-w-0 gap-4 rounded-[2rem] border border-white/70 bg-white/80 p-4 shadow-soft backdrop-blur md:grid-cols-2 md:p-6">
      <Field label="Full Name" id="fullName" error={errors.fullName}>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          value={form.fullName}
          onChange={(event) => update("fullName", event.target.value)}
          placeholder="Enter your full name"
          aria-invalid={Boolean(errors.fullName)}
          className={fieldClass}
        />
      </Field>

      <Field label="College Name" id="collegeName" error={errors.collegeName}>
        <input
          id="collegeName"
          name="collegeName"
          type="text"
          required
          value={form.collegeName}
          onChange={(event) => update("collegeName", event.target.value)}
          placeholder="Enter your college name"
          aria-invalid={Boolean(errors.collegeName)}
          className={fieldClass}
        />
      </Field>

      <Field label="Year of Study" id="yearOfStudy" error={errors.yearOfStudy}>
        <select
          id="yearOfStudy"
          name="yearOfStudy"
          required
          value={form.yearOfStudy}
          onChange={(event) => update("yearOfStudy", event.target.value)}
          aria-invalid={Boolean(errors.yearOfStudy)}
          className={fieldClass}
        >
          <option value="">Select Year</option>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
          <option value="Graduated">Graduated</option>
        </select>
      </Field>

      <Field label="Select Course" id="course" error={errors.course}>
        <select
          id="course"
          name="course"
          required
          value={form.course}
          onChange={(event) => update("course", event.target.value)}
          aria-invalid={Boolean(errors.course)}
          className={fieldClass}
        >
          <option value="">Select Course</option>
          {courses.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
      </Field>

      <Field label="WhatsApp Number" id="whatsappNumber" error={errors.whatsappNumber} className="md:col-span-2">
        <input
          id="whatsappNumber"
          name="whatsappNumber"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          required
          value={form.whatsappNumber}
          onChange={(event) => update("whatsappNumber", event.target.value)}
          placeholder="Enter your 10-digit WhatsApp number"
          aria-invalid={Boolean(errors.whatsappNumber)}
          className={fieldClass}
        />
      </Field>

      <button
        type="submit"
        className="inline-flex min-h-14 w-full min-w-0 items-center justify-center gap-2 rounded-full bg-[#128c7e] px-5 py-4 text-center font-extrabold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-[#0f766e] md:col-span-2 md:px-6"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Submit via WhatsApp
      </button>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  className = "",
  children
}: {
  label: string;
  id: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`grid min-w-0 gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-extrabold text-forest">
        {label} <span className="text-coral">*</span>
      </label>
      {children}
      <p id={`${id}-error`} className="min-h-5 text-sm font-bold text-coral" aria-live="polite">
        {error}
      </p>
    </div>
  );
}
