"use client";

import { FormStatus, Honeypot, useInquiry } from "./useInquiry";

const input =
  "w-full bg-surface-container-low border border-surface-container-high rounded-lg p-space-sm font-body-sm text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary";
const label = "block font-label-sm text-label-sm uppercase text-on-surface-variant mb-1 font-semibold";

export default function ConsultForm() {
  const { status, onSubmit, sending } = useInquiry("About — Executive Consultation");
  return (
    <form className="space-y-space-sm relative" onSubmit={onSubmit}>
      <Honeypot />
      <div>
        <label className={label} htmlFor="consult-company">Contractor / Facility Name</label>
        <input className={input} id="consult-company" name="company" placeholder="e.g. Apex Construction Partners" required type="text" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
        <div>
          <label className={label} htmlFor="consult-email">Contact Email</label>
          <input className={input} id="consult-email" name="email" placeholder="director@company.com" required type="email" />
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
        <label className={label} htmlFor="consult-load">Scope / Estimated Load (MW or Type)</label>
        <input className={input} id="consult-load" name="load" placeholder="e.g., 2.5 MVA Distribution Center / Substation" type="text" />
      </div>
      <button
        className="w-full bg-primary hover:bg-primary-container disabled:opacity-60 text-on-primary font-label-md text-label-md uppercase py-space-sm rounded-lg transition-colors font-bold shadow-md mt-space-sm"
        type="submit"
        disabled={sending}
      >
        {sending ? "Sending…" : "Submit for Executive Review"}
      </button>
      <FormStatus status={status} successText="Request received. Our executive estimating desk will follow up promptly." />
    </form>
  );
}
