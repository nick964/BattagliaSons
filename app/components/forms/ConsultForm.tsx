"use client";

import { FormStatus, Honeypot, useInquiry } from "./useInquiry";

const input =
  "w-full bg-surface-container-low border border-surface-container-high rounded-lg p-space-sm font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary";
const label = "block font-label-sm text-label-sm uppercase text-on-surface-variant mb-1 font-semibold";

export default function ConsultForm() {
  const { status, onSubmit, sending } = useInquiry("About — Project Inquiry");
  return (
    <form className="space-y-space-sm relative" onSubmit={onSubmit}>
      <Honeypot />
      <div>
        <label className={label} htmlFor="consult-company">Company or Business Name</label>
        <input className={input} id="consult-company" name="company" placeholder="e.g. your company name" required type="text" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
        <div>
          <label className={label} htmlFor="consult-email">Contact Email</label>
          <input className={input} id="consult-email" name="email" placeholder="you@company.com" required type="email" />
        </div>
        <div>
          <label className={label} htmlFor="consult-location">Project Location</label>
          <select className={input} id="consult-location" name="location">
            <option>Pennsylvania (PA)</option>
            <option>New Jersey (NJ)</option>
            <option>Delaware (DE)</option>
          </select>
        </div>
      </div>
      <div>
        <label className={label} htmlFor="consult-load">What&apos;s the Project?</label>
        <input className={input} id="consult-load" name="load" placeholder="e.g. office build-out, lighting upgrade, panel replacement" type="text" />
      </div>
      <button
        className="w-full bg-primary hover:bg-primary-container disabled:opacity-60 text-on-primary font-label-md text-label-md uppercase py-space-sm rounded-lg transition-colors font-bold shadow-md mt-space-sm"
        type="submit"
        disabled={sending}
      >
        {sending ? "Sending…" : "Send Request"}
      </button>
      <FormStatus status={status} successText="Thanks! We got your request and will be in touch soon." />
    </form>
  );
}
