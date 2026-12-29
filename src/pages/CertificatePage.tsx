import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { QRCodeSVG } from "qrcode.react";
import { Download, Printer } from "lucide-react";

type Certificate = {
  id: string;
  student_name: string;
  domain_name: string;
  duration_text: string;
  issue_date: string | null;
};

type OrgBranding = {
  name: string;
  website: string;
  logo: string;
  signature: string;
};

const loadOrgBranding = (): OrgBranding => {
  const defaults: OrgBranding = {
    name: "RSverse",
    website: "",
    logo: "/navbar_logo.svg",
    signature: "",
  };
  if (typeof window === "undefined") return defaults;
  try {
    const rawSettings = window.localStorage.getItem("technoml_admin_settings");
    const parsed = rawSettings ? (JSON.parse(rawSettings) as { name?: string; website?: string }) : {};
    const logo = window.localStorage.getItem("technoml_admin_logo") || "/navbar_logo.svg";
    const signature = window.localStorage.getItem("technoml_admin_signature") || "";
    return {
      name: parsed?.name?.trim() || "RSverse",
      website: parsed?.website?.trim() || "",
      logo,
      signature,
    };
  } catch {
    return defaults;
  }
};

const CertificatePage = () => {
  const { id } = useParams<{ id: string }>();
  const [cert, setCert] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [branding] = useState<OrgBranding>(loadOrgBranding);
  const certRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trimmed = id?.trim() || "";
    if (!trimmed || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(trimmed)) {
      setCert(null);
      setLoading(false);
      return;
    }
    supabase
      .from("internship_certificates")
      .select("*")
      .eq("id", trimmed)
      .maybeSingle()
      .then(({ data }) => {
        setCert(data);
        setLoading(false);
      });
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  const verifyUrl = typeof window !== "undefined" ? `${window.location.origin}/verify-certificate?id=${cert?.id}` : "";

  if (loading) return <div className="py-24 text-center text-muted-foreground">Loading certificate...</div>;
  if (!cert) return <div className="py-24 text-center text-muted-foreground">Certificate not found.</div>;

  return (
    <div className="py-10 sm:py-16 lg:py-24 w-full">
      <div className="site-gutter">
        {/* Action Buttons - hidden when printing */}
        <div className="flex flex-wrap justify-center gap-3 mb-6 sm:mb-8 print:hidden">
          <Button onClick={handlePrint} variant="outline" className="gap-2 w-full sm:w-auto">
            <Printer size={16} /> Print / Save as PDF
          </Button>
          <Button onClick={handlePrint} className="gap-2 w-full sm:w-auto">
            <Download size={16} /> Download PDF
          </Button>
        </div>

        {/* Certificate */}
        <div ref={certRef} className="certificate-print-area w-full bg-white print:shadow-none shadow-xl rounded-lg overflow-hidden">
          {/* Decorative Border */}
          <div className="border-[6px] border-double border-primary/40 m-2 sm:m-3 p-5 sm:p-8 md:p-12 relative">
            {/* Corner Decorations */}
            <div className="hidden sm:block absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary/60 -translate-x-px -translate-y-px" />
            <div className="hidden sm:block absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-primary/60 translate-x-px -translate-y-px" />
            <div className="hidden sm:block absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-primary/60 -translate-x-px translate-y-px" />
            <div className="hidden sm:block absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary/60 translate-x-px translate-y-px" />

            <div className="text-center space-y-5 sm:space-y-6">
              {/* Header */}
              <div className="space-y-2">
                {branding.logo && (
                  <img
                    src={branding.logo}
                    alt={`${branding.name} logo`}
                    className="h-20 sm:h-24 w-auto mx-auto object-contain"
                  />
                )}
                <p className="text-xs sm:text-sm uppercase tracking-[0.28em] font-semibold text-primary">{branding.name} · Official Credential</p>
                {branding.website && (
                  <p className="text-[11px] font-mono text-muted-foreground">{branding.website}</p>
                )}
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#172B4D]">Certificate of Completion</h1>
                <div className="w-28 h-0.5 bg-brand-gradient mx-auto mt-4" />
              </div>

              {/* Body */}
              <div className="py-3 sm:py-4 space-y-3 sm:space-y-4">
                <p className="text-muted-foreground text-sm">This is to certify that</p>
                <p className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold text-[#172B4D] border-b-2 border-accent/40 pb-2 inline-block px-4 sm:px-8 break-words max-w-full">
                  {cert.student_name}
                </p>
                <p className="text-muted-foreground text-sm">has successfully completed the</p>
                <p className="text-lg sm:text-xl md:text-2xl font-display font-semibold text-primary">{cert.domain_name}</p>
                <p className="text-muted-foreground text-sm">internship program</p>
                <p className="text-[#172B4D]/80 text-sm sm:text-base">
                  Duration: <span className="font-semibold">{cert.duration_text}</span>
                </p>
              </div>

              {/* Footer */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 items-center pt-6 sm:pt-8 gap-6 border-t border-gray-100">
                <div className="text-center md:text-left">
                  <p className="text-xs text-gray-400 mb-1">Issue Date</p>
                  <p className="text-sm font-medium text-gray-700">
                    {cert.issue_date ? new Date(cert.issue_date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "N/A"}
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <QRCodeSVG value={verifyUrl} size={80} />
                  <p className="text-[10px] text-gray-400 mt-1">Scan to verify</p>
                </div>

                <div className="flex flex-col items-center">
                  {branding.signature ? (
                    <img
                      src={branding.signature}
                      alt="Authorized signature"
                      className="h-10 w-auto object-contain mb-1"
                    />
                  ) : (
                    <div className="h-8 w-28 border-b border-gray-300 mb-1" />
                  )}
                  <p className="text-[11px] font-medium text-gray-600">Authorized Signatory</p>
                  <p className="text-[10px] text-gray-400">{branding.name}</p>
                </div>

                <div className="text-center md:text-right max-w-full">
                  <p className="text-xs text-gray-400 mb-1">Certificate ID</p>
                  <p className="text-[10px] font-mono text-gray-500 break-all">{cert.id}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Print styles */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .print\\:hidden { display: none !important; }
          .certificate-print-area, .certificate-print-area * { visibility: visible; }
          .certificate-print-area { position: absolute; left: 0; top: 0; width: 100%; }
          header, footer, nav { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default CertificatePage;
