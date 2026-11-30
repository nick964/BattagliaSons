"use client";

import { useState } from "react";
import Icon from "../Icon";
import { FormStatus, Honeypot, useInquiry } from "./useInquiry";

const input =
  "w-full bg-slate-50 border border-slate-300 rounded-lg text-slate-900 px-space-md py-space-sm font-body-md text-body-md focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 focus:bg-white transition-colors";
const label = "font-label-sm text-label-sm uppercase text-slate-700 font-semibold";

export const SCOPE_OPTIONS = [
  "Office / Commercial Electrical Installation",
  "Lighting (Interior & Exterior)",
  "Power Distribution & Panel Work",
  "HVAC Equipment Power & Controls",
  "Cable Tray & Low-Voltage (Security, Access Control, Nurse Call)",
  "General RFP / Subcontractor Solicitation",
  "Other",
];

const MAX_MB = 4;

export default function RfqForm() {
  const { status, onSubmit, sending } = useInquiry("Homepage RFP / Quote");
  const [files, setFiles] = useState<File[]>([]);
  const totalMb = files.reduce((n, f) => n + f.size, 0) / (1024 * 1024);
  const tooBig = totalMb > MAX_MB;

  return (
    <form
      className="space-y-space-md relative"
      onSubmit={async (e) => {
        if (tooBig) {
          e.preventDefault();
          return;
        }
        await onSubmit(e);
        setFiles([]);
      }}
    >
      <Honeypot />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <label className={label} htmlFor="rfq-name">Full Name *</label>
          <input className={input} id="rfq-name" name="name" placeholder="e.g. Michael Rossi" required type="text" autoComplete="name" />
        </div>
        <div className="flex flex-col gap-space-xs">
          <label className={label} htmlFor="rfq-company">Company / Organization *</label>
          <input className={input} id="rfq-company" name="company" placeholder="e.g. Apex Industrial Logistics" required type="text" autoComplete="organization" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <label className={label} htmlFor="rfq-email">Email Address *</label>
          <input className={input} id="rfq-email" name="email" placeholder="e.g. name@company.com" required type="email" autoComplete="email" />
        </div>
        <div className="flex flex-col gap-space-xs">
          <label className={label} htmlFor="rfq-phone">Phone Number *</label>
          <input className={input} id="rfq-phone" name="phone" placeholder="e.g. 267-000-0000" required type="tel" autoComplete="tel" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <label className={label} htmlFor="rfq-scope">Project Scope / Service Type</label>
          <select className={input} id="rfq-scope" name="scope" defaultValue={SCOPE_OPTIONS[0]}>
            {SCOPE_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-space-xs">
          <label className={label} htmlFor="rfq-bid-due">Bid Due Date</label>
          <input className={input} id="rfq-bid-due" name="bid_due" type="date" />
        </div>
      </div>
      <div className="flex flex-col gap-space-xs">
        <label className={label} htmlFor="rfq-message">Message / Project Details *</label>
        <textarea
          className={`${input} resize-none`}
          id="rfq-message"
          name="message"
          placeholder="Describe site location, timeline, load requirements, or link to plan sets..."
          required
          rows={4}
        />
      </div>

      {/* Drawings / spec upload */}
      <div className="flex flex-col gap-space-xs">
        <span className={label}>Drawings, Specs &amp; RFP Documents</span>
        <label
          htmlFor="rfq-files"
          className={`flex flex-col sm:flex-row items-center justify-center gap-space-sm px-space-md py-space-lg border-2 border-dashed rounded-lg cursor-pointer text-center transition-colors focus-within:border-emerald-600 ${
            tooBig ? "border-red-300 bg-red-50" : "border-slate-300 bg-slate-50 hover:border-emerald-600 hover:bg-white"
          }`}
        >
          <Icon name="upload_file" className="text-[28px] text-emerald-600" />
          <span className="font-body-sm text-body-sm text-slate-600">
            <span className="text-emerald-700 font-semibold">Choose files</span> — PDF, DWG, images, ZIP, Office docs.
            Up to 5 files, {MAX_MB} MB total.
          </span>
          <input
            id="rfq-files"
            name="attachments"
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg,.zip,.dwg,.dxf,.doc,.docx,.xls,.xlsx,.csv,.txt"
            className="sr-only"
            onChange={(e) => setFiles(Array.from(e.currentTarget.files ?? []))}
          />
        </label>
        {files.length > 0 && (
          <ul className="font-body-sm text-body-sm text-slate-700 space-y-1">
            {files.map((f) => (
              <li key={f.name} className="flex items-center gap-space-xs">
                <Icon name="description" className="text-[16px] text-emerald-600" />
                <span className="truncate">{f.name}</span>
                <span className="text-slate-500 shrink-0">({(f.size / (1024 * 1024)).toFixed(1)} MB)</span>
              </li>
            ))}
          </ul>
        )}
        {tooBig && (
          <p className="font-body-sm text-body-sm text-red-700">
            Files total {totalMb.toFixed(1)} MB. Please keep uploads under {MAX_MB} MB, or put a download link to the full plan
            set in the details above.
          </p>
        )}
      </div>

      <div className="flex items-start gap-space-sm pt-space-xs">
        <input className="mt-1 w-4 h-4 accent-emerald-600 rounded border-slate-300" id="rfq-consent" name="consent" required type="checkbox" />
        <label className="font-body-sm text-body-sm text-slate-600" htmlFor="rfq-consent">
          I authorize Battaglia &amp; Sons Electrical Contracting to process this technical inquiry and contact me regarding
          quotes, site surveys, or engineering proposals.
        </label>
      </div>
      <button
        className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-label-md text-label-md uppercase py-space-md px-space-lg rounded-lg transition-colors font-bold shadow-md flex items-center justify-center gap-space-sm mt-space-md"
        type="submit"
        disabled={sending || tooBig}
      >
        <span>{sending ? "Sending…" : "Submit Commercial Inquiry"}</span>
        <Icon name="send" className="text-[18px]" />
      </button>
      <FormStatus status={status} successText="Inquiry received. A Battaglia & Sons project engineer will contact you shortly." />
    </form>
  );
}
