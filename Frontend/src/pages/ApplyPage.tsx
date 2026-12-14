import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  Lock,
  ShieldCheck,
  UploadCloud,
} from 'lucide-react';

const stepTitles = [
  'Candidate Bio-Data & Venue',
  'Scholastic Records',
  'Document Verification',
  'Family Governance',
  'Dossier Audit',
  'Statutory Settlement',
];

export function ApplyPage() {
  const [step, setStep] = useState(1);
  const [showCheckout, setShowCheckout] = useState(false);
  const [paid, setPaid] = useState(false);

  const [form, setForm] = useState({
    fullName: 'Ayomide C. Adeleke-Cole',
    dob: '2014-05-18',
    gender: 'Male',
    entryClass: 'JSS1',
    boardingOption: 'Full Boarding',
    campusVenue: 'Victoria Island Main Campus',
    previousSchool: 'Corona Primary School, Victoria Island',
    guardianName: 'Dr. Babatunde Adeleke-Cole',
    guardianPhone: '+234 803 555 0194',
    guardianEmail: 'b.adeleke@familymail.ng',
    declarationAgreed: true,
  });

  function updateField(key: keyof typeof form, value: string | boolean) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="bg-[#FBFAF7] min-h-[80vh]">
      <section className="bg-[#18284A] text-white py-10">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5C542]">
            2027/2028 ADMISSIONS DOSSIER
          </span>
          <h1 className="font-serif text-3xl sm:text-[40px] font-semibold mt-3 text-white">
            Begin Your Scholar&rsquo;s Journey at{' '}
            <span className="italic text-[#F5C542]">Crestwood</span>
          </h1>
          <p className="text-xs sm:text-sm text-white/75 mt-2 max-w-2xl">
            Complete the 6-stage candidate dossier below. Progress is preserved across steps so
            families can review academic records and statutory declarations carefully.
          </p>

          <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {stepTitles.map((title, idx) => {
              const num = idx + 1;
              const active = step === num;
              const done = step > num || paid;
              return (
                <button
                  key={title}
                  type="button"
                  onClick={() => setStep(num)}
                  className={`text-left rounded-lg px-3 py-2.5 border transition-colors ${
                    active
                      ? 'bg-[#F5C542] text-[#18284A] border-[#F5C542]'
                      : done
                        ? 'bg-white/12 text-white border-[#C9A227]/60'
                        : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="text-[9.5px] font-bold uppercase tracking-wider">
                    Step {num} of 6
                  </div>
                  <div className="text-[11.5px] font-semibold truncate mt-0.5">{title}</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E5E7EB] p-6 sm:p-8 shadow-xs">
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                  STAGE 1 OF 6
                </span>
                <h2 className="font-serif text-2xl font-semibold text-[#18284A] mt-1">
                  Candidate Bio-Data &amp; Assessment Venue
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#18284A] mb-1.5">
                    Candidate Full Name
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#FBFAF7] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#18284A] mb-1.5">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={form.dob}
                    onChange={(e) => updateField('dob', e.target.value)}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#FBFAF7] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#18284A] mb-1.5">
                    Target Class
                  </label>
                  <select
                    value={form.entryClass}
                    onChange={(e) => updateField('entryClass', e.target.value)}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#FBFAF7] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  >
                    <option>JSS1</option>
                    <option>JSS2 (Transfer)</option>
                    <option>SS1 (Transfer)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#18284A] mb-1.5">
                    Residency Preference
                  </label>
                  <select
                    value={form.boardingOption}
                    onChange={(e) => updateField('boardingOption', e.target.value)}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#FBFAF7] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  >
                    <option>Full Boarding</option>
                    <option>Day Scholar</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#18284A] mb-1.5">
                  Preferred Entrance Examination Center
                </label>
                <select
                  value={form.campusVenue}
                  onChange={(e) => updateField('campusVenue', e.target.value)}
                  className="w-full rounded-lg border border-[#E5E7EB] bg-[#FBFAF7] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                >
                  <option>Victoria Island Main Campus</option>
                  <option>Abuja Supervised Center</option>
                  <option>Remote Proctored Assessment (Diaspora)</option>
                </select>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                  STAGE 2 OF 6
                </span>
                <h2 className="font-serif text-2xl font-semibold text-[#18284A] mt-1">
                  Previous Schooling &amp; Scholastic Distinctions
                </h2>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#18284A] mb-1.5">
                  Current / Previous School Name
                </label>
                <input
                  type="text"
                  value={form.previousSchool}
                  onChange={(e) => updateField('previousSchool', e.target.value)}
                  className="w-full rounded-lg border border-[#E5E7EB] bg-[#FBFAF7] px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                />
              </div>
              <div className="rounded-xl bg-[#FBFAF7] border border-[#E5E7EB] p-4 text-xs text-[#18284A]/75 leading-relaxed">
                Candidates applying for JSS1 must provide Primary 5 &amp; Primary 6 continuous
                assessment report cards. Mid-stream transfers require certified transcripts.
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                  STAGE 3 OF 6
                </span>
                <h2 className="font-serif text-2xl font-semibold text-[#18284A] mt-1">
                  Certified Candidate Dossier Uploads
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  'Passport Photograph (White Background)',
                  'NPC Birth Certificate',
                  'Last Two Term Report Cards',
                  'Medical & Immunization Clearance',
                ].map((doc) => (
                  <div
                    key={doc}
                    className="rounded-xl border border-dashed border-[#C9A227] bg-[#FBFAF7] p-4 flex items-center gap-3"
                  >
                    <UploadCloud className="w-5 h-5 text-[#C9A227] shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-[#18284A]">{doc}</div>
                      <div className="text-[11px] text-[#18284A]/60">PDF or JPG up to 5 MB</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                  STAGE 4 OF 6
                </span>
                <h2 className="font-serif text-2xl font-semibold text-[#18284A] mt-1">
                  Family Governance Agreement &amp; Statutory Undertaking
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#18284A] mb-1.5">
                    Parent / Guardian Name
                  </label>
                  <input
                    type="text"
                    value={form.guardianName}
                    onChange={(e) => updateField('guardianName', e.target.value)}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#FBFAF7] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#18284A] mb-1.5">
                    Guardian Phone
                  </label>
                  <input
                    type="text"
                    value={form.guardianPhone}
                    onChange={(e) => updateField('guardianPhone', e.target.value)}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#FBFAF7] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <label className="flex items-start gap-2.5 rounded-xl bg-[#FBFAF7] border border-[#E5E7EB] p-4 text-xs text-[#18284A]/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.declarationAgreed}
                  onChange={(e) => updateField('declarationAgreed', e.target.checked)}
                  className="mt-0.5 accent-[#18284A]"
                />
                <span>
                  I affirm that all academic and identity records provided in this dossier are
                  accurate and agree to uphold the Crestwood Code of Conduct.
                </span>
              </label>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                  STAGE 5 OF 6
                </span>
                <h2 className="font-serif text-2xl font-semibold text-[#18284A] mt-1">
                  Statutory Dossier Audit
                </h2>
              </div>
              <div className="rounded-xl bg-[#FBFAF7] border border-[#E5E7EB] p-5 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#18284A]/65">Candidate:</span>
                  <span className="font-semibold text-[#18284A]">{form.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#18284A]/65">Entry Class &amp; Track:</span>
                  <span className="font-semibold text-[#18284A]">
                    {form.entryClass} &bull; {form.boardingOption}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#18284A]/65">Assessment Venue:</span>
                  <span className="font-semibold text-[#18284A]">{form.campusVenue}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#18284A]/65">Previous School:</span>
                  <span className="font-semibold text-[#18284A]">{form.previousSchool}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#18284A]/65">Guardian:</span>
                  <span className="font-semibold text-[#18284A]">{form.guardianName}</span>
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9A227]">
                  STAGE 6 OF 6
                </span>
                <h2 className="font-serif text-2xl font-semibold text-[#18284A] mt-1">
                  Statutory Settlement &amp; Final Seal
                </h2>
              </div>

              <div className="rounded-xl bg-[#18284A] text-white p-6 space-y-3">
                <div className="flex items-center justify-between text-xs text-white/75">
                  <span>Entrance Examination &amp; Dossier Processing</span>
                  <span>&#8358;100,000.00</span>
                </div>
                <div className="flex items-center justify-between text-xs text-white/75">
                  <span>Diagnostic Aptitude &amp; Administrative Fee</span>
                  <span>&#8358;22,600.00</span>
                </div>
                <div className="pt-3 border-t border-white/15 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#F5C542]">
                    Total Statutory Settlement
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#F5C542]">
                    &#8358;122,600.00
                  </span>
                </div>
              </div>

              {paid ? (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-3 text-emerald-900 text-xs">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <div className="font-semibold">Application Submitted &amp; Fee Settled</div>
                    <div>
                      Your candidate reference is <strong>CWS-2027-0491</strong>. Examination slip
                      sent to {form.guardianEmail}.
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowCheckout(true)}
                  className="w-full rounded-lg bg-[#0BA4DB] hover:bg-[#0993C5] text-white font-semibold text-sm py-3 inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <CreditCard className="w-4 h-4" />
                  Proceed to Paystack Checkout (&#8358;122,600)
                </button>
              )}
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-[#E5E7EB] flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E7EB] px-4 py-2 text-xs font-semibold text-[#18284A] disabled:opacity-40 hover:bg-[#FBFAF7]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous Stage
            </button>
            {step < 6 && (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(6, s + 1))}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#8A6D1C] hover:bg-[#745B16] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
              >
                Save &amp; Proceed to Step {step + 1}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white shadow-xs">
            <div className="relative aspect-[16/10]">
              <img
                src="/images/IMG-20261102-WA0035.jpg"
                alt="Crestwood Registry Hall"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#18284A]/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <div className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#F5C542]">
                  OFFICE OF THE REGISTRAR
                </div>
                <div className="font-serif text-base font-semibold">Founders Hall Secretariat</div>
              </div>
            </div>
            <div className="p-5 space-y-3 text-xs text-[#18284A]/75">
              <div className="flex items-center gap-2 font-semibold text-[#18284A]">
                <FileCheck2 className="w-4 h-4 text-[#C9A227]" />
                Need Admissions Assistance?
              </div>
              <p>
                Our admissions desk responds within 24 hours on weekdays (8:00 AM – 4:00 PM WAT).
              </p>
              <div className="pt-2 border-t border-[#E5E7EB] font-medium text-[#18284A]">
                admissions@crestwood.edu.ng &bull; +234 1 234 5678
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#18284A] text-white p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F5C542]">
              <ShieldCheck className="w-4 h-4" />
              Safeguarding &amp; Data Protection
            </div>
            <p className="text-[11.5px] text-white/75 leading-relaxed">
              All candidate documents are encrypted and reviewed solely by the Crestwood Admissions
              Board.
            </p>
          </div>
        </aside>
      </section>

      {showCheckout && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#0BA4DB]">
                  Paystack Checkout
                </div>
                <div className="font-serif text-lg font-bold text-[#18284A]">
                  Crestwood Bursary Settlement
                </div>
              </div>
              <div className="font-serif text-xl font-bold text-[#18284A]">&#8358;122,600</div>
            </div>

            <div className="text-xs text-[#18284A]/75 space-y-2">
              <p>
                Candidate: <strong>{form.fullName}</strong> ({form.entryClass})
              </p>
              <p className="flex items-center gap-1.5 text-emerald-700">
                <Lock className="w-3.5 h-3.5" />
                Secured by Paystack &bull; Live Bursary Gateway
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowCheckout(false)}
                className="flex-1 rounded-lg border border-[#E5E7EB] py-2.5 text-xs font-semibold text-[#18284A]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setPaid(true);
                  setShowCheckout(false);
                }}
                className="flex-1 rounded-lg bg-[#3BB75E] hover:bg-[#32A051] text-white py-2.5 text-xs font-semibold"
              >
                Confirm &#8358;122,600 Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
