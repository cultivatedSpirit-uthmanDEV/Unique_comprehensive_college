import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Loader2,
  Send,
} from 'lucide-react';
import { publicService } from '../../api/services/publicService';
import {
  AdmissionInquiryPayload,
  AdmissionInquiryResponse,
} from '../../types/public.types';

const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Submit Online Inquiry',
    detail:
      'Complete the digital inquiry form to receive the 2027/2028 Admissions Prospectus and fee schedule.',
  },
  {
    step: '02',
    title: 'Entrance Assessment',
    detail:
      'Candidates sit Mathematics, English Rhetoric, and Analytical Reasoning exams at Victoria Island Campus.',
  },
  {
    step: '03',
    title: 'Dean & Family Interview',
    detail:
      'Shortlisted scholars and legal guardians meet with the Academic Dean and Boarding Housemaster.',
  },
  {
    step: '04',
    title: 'Matriculation & Smart Pass',
    detail:
      'Upon bursary clearance, scholars receive their Registration Slip, NIN/Biometric enrollment, and RFID Pass.',
  },
];

const INITIAL_FORM: AdmissionInquiryPayload = {
  parentFullName: '',
  parentEmail: '',
  parentPhone: '',
  prospectiveStudentName: '',
  targetClass: 'JSS 1',
  boardingPreference: 'Boarding (Lugard / Heritage)',
  preferredCampus: 'Victoria Island Campus',
  notes: '',
};

export function AdmissionsHubSection() {
  const [form, setForm] = useState<AdmissionInquiryPayload>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<AdmissionInquiryResponse | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (
      !form.parentFullName.trim() ||
      !form.parentEmail.trim() ||
      !form.parentPhone.trim() ||
      !form.prospectiveStudentName.trim()
    ) {
      setError('Please complete all required parent and prospective scholar fields.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await publicService.submitAdmissionInquiry(form);
      setReceipt(response);
      setForm(INITIAL_FORM);
    } catch {
      setError(
        'Unable to submit inquiry at this moment. Please verify your connection or contact registry@crestwood.sch.ng.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="admissions"
      className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold tracking-wider text-[#9E7C14] uppercase">
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span>Admissions Hub</span>
            </div>
            <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#0B132B] sm:text-4xl">
              2027/2028 Admissions Guidelines
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              We admit motivated scholars into Junior Secondary, Senior
              Secondary, and Sixth Form based on academic readiness, character,
              and availability within each cohort.
            </p>

            <div className="mt-8 space-y-4">
              {ADMISSION_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B132B] font-mono text-xs font-bold text-[#D4AF37]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-sans text-sm font-bold text-[#0B132B]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#D4AF37]/40 bg-[#FFFBEB] p-4 text-xs text-[#785B0A]">
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7C14]" />
              <p className="leading-relaxed">
                <strong>Required Verification Documents:</strong> Birth
                certificate (NPC), two previous academic transcripts, NIN slip,
                and immunization clearance upon formal offer.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8">
              <div className="border-b border-slate-100 pb-5">
                <h3 className="font-serif text-2xl font-semibold text-[#0B132B]">
                  Online Admission Inquiry Form
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Direct submission to the Crestwood Registry &amp; Admissions Desk.
                </p>
              </div>

              {receipt ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-[#0B132B]">
                        Inquiry Logged Successfully
                      </h4>
                      <p className="mt-1 text-sm text-slate-700">
                        {receipt.nextStepMessage}
                      </p>
                      <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 font-mono text-xs font-bold text-emerald-800">
                        Reference ID: {receipt.referenceId}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-5 rounded-lg bg-[#0B132B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#131E3A]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="parentFullName"
                        className="block text-xs font-semibold text-[#0B132B]"
                      >
                        Parent / Guardian Full Name *
                      </label>
                      <input
                        id="parentFullName"
                        type="text"
                        required
                        placeholder="e.g. Dr. Folake Adeleke"
                        value={form.parentFullName}
                        onChange={(e) =>
                          setForm({ ...form, parentFullName: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="parentEmail"
                        className="block text-xs font-semibold text-[#0B132B]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="parentEmail"
                        type="email"
                        required
                        placeholder="guardian@example.com"
                        value={form.parentEmail}
                        onChange={(e) =>
                          setForm({ ...form, parentEmail: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="parentPhone"
                        className="block text-xs font-semibold text-[#0B132B]"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="parentPhone"
                        type="tel"
                        required
                        placeholder="+234 (0) 803 000 0000"
                        value={form.parentPhone}
                        onChange={(e) =>
                          setForm({ ...form, parentPhone: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="prospectiveStudentName"
                        className="block text-xs font-semibold text-[#0B132B]"
                      >
                        Prospective Scholar Name *
                      </label>
                      <input
                        id="prospectiveStudentName"
                        type="text"
                        required
                        placeholder="Full name of candidate"
                        value={form.prospectiveStudentName}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            prospectiveStudentName: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="targetClass"
                        className="block text-xs font-semibold text-[#0B132B]"
                      >
                        Target Entry Class
                      </label>
                      <select
                        id="targetClass"
                        value={form.targetClass}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            targetClass: e.target
                              .value as AdmissionInquiryPayload['targetClass'],
                          })
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:bg-white focus:outline-none"
                      >
                        <option value="JSS 1">JSS 1 (Lower Secondary)</option>
                        <option value="JSS 2">JSS 2 (Transfer)</option>
                        <option value="SS 1">SS 1 (Senior Secondary)</option>
                        <option value="SS 2">SS 2 (Transfer)</option>
                        <option value="Sixth Form (A-Level)">
                          Sixth Form (Cambridge A-Levels)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="boardingPreference"
                        className="block text-xs font-semibold text-[#0B132B]"
                      >
                        Residency Preference
                      </label>
                      <select
                        id="boardingPreference"
                        value={form.boardingPreference}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            boardingPreference: e.target
                              .value as AdmissionInquiryPayload['boardingPreference'],
                          })
                        }
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:bg-white focus:outline-none"
                      >
                        <option value="Boarding (Lugard / Heritage)">
                          Boarding (Lugard / Heritage Hall)
                        </option>
                        <option value="Day Scholar">Day Scholar</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold text-[#0B132B]"
                    >
                      Academic Interests or Questions (Optional)
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      placeholder="Indicate preferred stream (Science, Humanities, Commercial), scholarship interest, or campus tour request..."
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0B132B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B132B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#131E3A] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-[#D4AF37]" />
                        <span>Submitting to Registry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-[#D4AF37]" />
                        <span>Submit Admission Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
