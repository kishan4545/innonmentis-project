import { ShieldCheck } from "lucide-react";
import type { CertData } from "@/lib/types";
import { AiBrainMark, CornerOrnament, InnomentisLogo, RobotIllustration } from "./certificate-art";

const OUTLINE: React.CSSProperties = {
  textShadow:
    "0 1px 0 #fdf6e3, -1.5px -1.5px 0 #fdf6e3, 1.5px -1.5px 0 #fdf6e3, -1.5px 1.5px 0 #fdf6e3, 1.5px 1.5px 0 #fdf6e3, 0 4px 6px rgba(70,45,0,0.45)",
};

export function CertificateView({ cert, uid = "cert", verified = false }: { cert: CertData; uid?: string; verified?: boolean }) {
  return (
    <div className="cert-paper relative w-[1180px] overflow-hidden rounded-[4px]">
      {/* gold corner filigree */}
      <CornerOrnament uid={`${uid}-c1`} className="absolute left-[14px] top-[14px] z-20 h-[118px] w-[118px]" />
      <CornerOrnament uid={`${uid}-c2`} className="absolute right-[14px] top-[14px] z-20 h-[118px] w-[118px] rotate-90" />
      <CornerOrnament uid={`${uid}-c3`} className="absolute bottom-[14px] left-[14px] z-20 h-[118px] w-[118px] -rotate-90" />
      <CornerOrnament uid={`${uid}-c4`} className="absolute bottom-[14px] right-[14px] z-20 h-[118px] w-[118px] rotate-180" />

      <div className="relative z-10 flex flex-col items-center px-[104px] pb-[24px] pt-[30px]">
        <InnomentisLogo uid={`${uid}-logo`} />

        {/* gold ribbon title */}
        <div className="relative mt-[16px] h-[84px] w-[1010px] shrink-0">
          <div
            className="gold-ribbon absolute left-[-52px] top-[13px] h-[58px] w-[178px]"
            style={{ clipPath: "polygon(0 0, 100% 0, 84% 50%, 100% 100%, 0 100%, 14% 50%)" }}
          />
          <div
            className="gold-ribbon absolute right-[-52px] top-[13px] h-[58px] w-[178px]"
            style={{ clipPath: "polygon(0 0, 100% 0, 86% 50%, 100% 100%, 0 100%, 16% 50%)" }}
          />
          <div className="gold-ribbon absolute inset-x-[58px] top-0 flex h-[84px] items-center justify-center rounded-[12px] px-8">
            <h2
              className="whitespace-nowrap font-cert text-[44px] font-extrabold uppercase tracking-[0.035em] text-[#181d86]"
              style={OUTLINE}
            >
              Certificate of Participation
            </h2>
          </div>
        </div>

        <p className="mt-[20px] font-cert text-[29px] leading-none text-[#2b2620]">This is to certify that</p>

        <h3
          className="mt-[12px] text-center font-cert text-[58px] font-extrabold uppercase leading-none tracking-[0.02em] text-certred-600"
          style={{ textShadow: "0 2px 0 rgba(120,10,20,0.16)" }}
        >
          {cert.recipientName}
        </h3>
        <div className="cert-name-underline mt-[10px] w-[580px]" />

        <p className="mt-[20px] text-center font-cert text-[27px] leading-[1.42] text-[#2b2620]">
          has successfully participated in the{" "}
          <strong className="font-extrabold text-royal-800">{cert.program}</strong>
        </p>

        <p className="mt-[4px] text-center font-cert text-[29px] leading-[1.4] text-[#2b2620]">
          held from <strong className="font-extrabold text-royal-800">{cert.startDate}</strong> to{" "}
          <strong className="font-extrabold text-royal-800">{cert.endDate}</strong>
        </p>
        <p className="mt-[2px] text-center font-cert text-[27px] leading-[1.4] text-[#2b2620]">
          by <strong className="font-extrabold text-royal-800">{cert.organization}</strong> , {cert.location}
        </p>

        {/* description with side artwork sitting in the margins */}
        <div className="relative mt-[16px] w-full">
          <RobotIllustration
            uid={`${uid}-robot`}
            className="absolute -left-[6px] bottom-[-14px] z-0 w-[158px] drop-shadow-[0_18px_24px_rgba(20,26,80,0.22)]"
          />
          <AiBrainMark uid={`${uid}-ai`} className="absolute -right-[8px] top-[26px] z-0 w-[160px]" />

          <div className="relative z-10 mx-auto max-w-[648px] text-center">
            <p className="font-cert text-[23.5px] leading-[1.52] text-[#2b2620]">
              The internship focused on enhancing knowledge and practical skills in{" "}
              <strong className="font-extrabold text-royal-800">{cert.focus}</strong>, empowering educators with
              modern technological teaching methodologies.
            </p>
            <p className="mt-[12px] font-cert text-[24px] leading-[1.45] text-[#2b2620]">
              <span className="mr-2 inline-block h-[7px] w-[7px] rounded-full bg-[#2b2620] align-middle" />
              Contributed in building a <strong className="font-extrabold text-royal-800">AI automated Electric car.</strong>
            </p>
            <p className="mt-[14px] font-cert text-[24.5px] italic leading-[1.4] text-royal-800">
              We appreciate your enthusiasm, dedication and commitment to continuous learning.
            </p>
          </div>
        </div>

        {/* signatures */}
        <div className="mt-[22px] grid w-full grid-cols-[300px_minmax(0,1fr)_300px] items-end">
          <div className="flex flex-col items-center">
            <span className="signature-script self-center pl-10 text-[46px] leading-[0.9] text-[#1c1c1c]">Siva M</span>
            <div className="mt-[6px] h-[2px] w-[280px] bg-[#3c3c3c]" />
            <span className="mt-[5px] font-cert text-[26px] font-extrabold leading-none text-certred-600">{cert.ceoName}</span>
            <span className="mt-[3px] font-cert text-[19px] font-bold leading-none text-[#222]">CEO</span>
          </div>

          <div className="flex justify-center pb-[2px]">
            <InnomentisLogo uid={`${uid}-foot`} compact />
          </div>

          <div className="flex flex-col items-center">
            <span className="signature-script self-center pr-8 text-[52px] leading-[0.85] text-royal-800">Ajith</span>
            <div className="mt-[8px] h-[2px] w-[280px] bg-[#3c3c3c]" />
            <span className="mt-[5px] font-cert text-[25px] font-extrabold leading-none text-certred-600">{cert.directorName}</span>
            <span className="mt-[3px] font-cert text-[19px] font-bold leading-none text-[#222]">Director</span>
          </div>
        </div>

        {/* digital verification line */}
        <div className="mt-[16px] flex w-full items-center justify-center gap-3 border-t border-royal-900/15 pt-[10px]">
          {verified && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3 py-1 font-display text-[12px] font-bold uppercase tracking-[0.18em] text-white">
              <ShieldCheck className="h-3.5 w-3.5" /> Verified digital record
            </span>
          )}
          <span className="font-mono text-[13px] font-semibold tracking-[0.18em] text-royal-900/75">
            CREDENTIAL ID · {cert.credentialId}
          </span>
          <span className="font-mono text-[13px] tracking-[0.14em] text-royal-900/55">ISSUED {cert.issueDate}</span>
        </div>
      </div>
    </div>
  );
}
