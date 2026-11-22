"use client";

import { FormStatus, Honeypot, useInquiry } from "./useInquiry";

const input =
  "w-full font-body-sm text-body-sm bg-surface-container-low border border-surface-container-high text-on-surface rounded p-space-sm outline-none focus:bg-surface-container-lowest focus:border-primary focus:shadow-sm transition-all";
const label = "font-label-sm text-label-sm uppercase font-semibold text-on-surface-variant block mb-1";

export default function BidInquiryForm() {
  const { status, onSubmit, sending } = useInquiry("Services — Direct Bid Inquiry");
  return (
    <form className="flex flex-col gap-space-xs relative" onSubmit={onSubmit}>
      <Honeypot />
      <div>
        <label className={label} htmlFor="bid-company">Company / GC Name</label>
        <input className={input} id="bid-company" name="company" placeholder="e.g. Apex Construction Partners" required type="text" />
      </div>
      <div>
        <label className={label} htmlFor="bid-scope">Service Scope</label>
        <select className={input} id="bid-scope" name="scope">
          <option>Power Distribution &amp; Utility Service</option>
          <option>Switchgear / MCC Systems</option>
          <option>Commercial Lighting Automation</option>
          <option>Backup Generators / UPS</option>
          <option>Safety Audit &amp; Thermography</option>
        </select>
      </div>
      <div>
        <label className={label} htmlFor="bid-contact">Direct Phone or Email</label>
        <input className={input} id="bid-contact" name="contact" placeholder="267-000-0000 / pm@company.com" required type="text" />
      </div>
      <button
        className="mt-space-xs w-full bg-primary hover:bg-primary-container disabled:opacity-60 text-on-primary font-label-lg text-label-lg uppercase py-space-sm rounded-lg shadow-sm transition-all"
        type="submit"
        disabled={sending}
      >
        {sending ? "Sending…" : "Transmit Scope Request"}
      </button>
      <FormStatus status={status} successText="Scope request received. An estimating engineer will reach out shortly." />
    </form>
  );
}
