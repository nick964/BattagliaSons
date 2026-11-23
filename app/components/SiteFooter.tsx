import Image from "next/image";
import Icon from "./Icon";
import FooterNav from "./FooterNav";
import { EMAIL_ESTIMATING, LICENSES, PHONE_DISPLAY, PHONE_HREF, mailto } from "../lib/site";

export default function SiteFooter() {
  return (
    <footer className="w-full bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop py-space-3xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-xl">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-space-md mb-space-md">
              <Image src="/images/logo.png" alt="" width={222} height={99} className="h-9 w-auto object-contain" />
              <span className="font-headline-sm text-headline-sm text-slate-900 tracking-tight font-bold">Battaglia &amp; Sons</span>
            </div>
            <p className="font-body-sm text-body-sm text-slate-600 mb-space-lg max-w-sm">
              Heavy commercial, institutional, and utility-scale electrical infrastructure contractor. Operating with rigorous
              safety compliance and multi-decade engineered reliability across the Tri-State corridor.
            </p>
            <div className="inline-flex items-center gap-space-sm font-label-sm text-label-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded px-space-md py-space-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span>100% WOMAN OWNED • LICENSED &amp; INSURED MASTER ELECTRICIAN</span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-label-md text-label-md uppercase text-slate-900 mb-space-md tracking-wider">Regional Operations</h4>
            <div className="space-y-space-sm font-body-sm text-body-sm text-slate-600">
              <p className="text-slate-900 font-bold">Tri-State Service Coverage:</p>
              {LICENSES.map((l) => (
                <p key={l.abbr} className="flex items-center gap-space-xs">
                  <Icon name="check_box" className="text-[16px] text-emerald-600" />
                  {`${l.state} (${l.number})`}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-label-md text-label-md uppercase text-slate-900 mb-space-md tracking-wider">Site Map</h4>
            <FooterNav />
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-label-md text-label-md uppercase text-slate-900 mb-space-md tracking-wider">Contact</h4>
            <div className="space-y-space-sm font-body-sm text-body-sm text-slate-600">
              <p className="text-slate-900 font-bold">Headquarters</p>
              <p>Philadelphia Industrial Corridor</p>
              <p className="text-slate-900">
                Phone:{" "}
                <a className="text-emerald-600 font-semibold hover:underline" href={PHONE_HREF}>
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>
                Bids:{" "}
                <a className="hover:text-emerald-600 break-all" href={mailto(EMAIL_ESTIMATING, "Bid / RFP Submission")}>
                  {EMAIL_ESTIMATING}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-space-2xl pt-space-lg border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-space-md text-slate-500 font-label-sm text-label-sm">
          <p>© {new Date().getFullYear()} Battaglia &amp; Sons Electrical Contracting Inc. All Rights Reserved.</p>
          <div className="flex flex-wrap justify-center items-center gap-space-lg font-semibold text-slate-600">
            <span>OSHA 30 CERTIFIED</span>
            <span>NECA MEMBER</span>
            <span>IBEW AFFILIATED</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
