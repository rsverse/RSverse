import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, CheckCircle, XCircle } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

type Certificate = {
  id: string;
  student_name: string;
  domain_name: string;
  duration_text: string;
  issue_date: string | null;
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const VerifyCertificate = () => {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get("id") || "";
  const [certId, setCertId] = useState(initialId);
  const [cert, setCert] = useState<Certificate | null>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = useCallback(async (id?: string) => {
    const searchId = (id ?? certId).trim();
    if (!searchId) return;
    setSearched(true);
    if (!UUID_REGEX.test(searchId)) {
      setCert(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const { data } = await supabase
        .from("internship_certificates")
        .select("*")
        .eq("id", searchId)
        .maybeSingle();
      setCert(data);
    } finally {
      setLoading(false);
    }
  }, [certId]);

  useEffect(() => {
    const queryId = searchParams.get("id");
    if (queryId) {
      setCertId(queryId);
      handleSearch(queryId);
    }
  }, [searchParams, handleSearch]);

  const verifyUrl = typeof window !== "undefined" ? `${window.location.origin}/verify-certificate?id=${cert?.id}` : "";

  return (
    <div className="py-12 sm:py-16 lg:py-24 w-full bg-surface min-h-[80vh]">
      <div className="site-gutter">
          <div className="text-center mb-8 sm:mb-10">
            <img src="/navbar_logo.svg" alt="RSverse" className="h-16 w-auto mx-auto mb-4 object-contain" />
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">Verify Certificate</h1>
            <p className="text-muted-foreground text-sm sm:text-base">Enter a certificate ID or scan a QR code to verify official RSverse credentials.</p>
          </div>

        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-2 mb-8">
            <Input
              placeholder="Enter Certificate ID..."
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="w-full bg-white"
            />
            <Button onClick={() => handleSearch()} disabled={loading} className="w-full sm:w-auto shrink-0">
              <Search size={16} className="mr-1" /> Verify
            </Button>
          </div>

          {loading && <p className="text-center text-muted-foreground">Searching...</p>}

          {searched && !loading && !cert && (
            <Card className="border-destructive/30">
              <CardContent className="flex items-center gap-3 py-6">
                <XCircle className="text-destructive shrink-0" size={24} />
                <div>
                  <p className="font-semibold text-foreground">Certificate Not Found</p>
                  <p className="text-sm text-muted-foreground">The ID you entered does not match any certificate in our records.</p>
                </div>
              </CardContent>
            </Card>
          )}

          {cert && (
            <Card className="border-primary/30 bg-white shadow-elevated overflow-hidden">
              <div className="h-1.5 w-full bg-brand-gradient" />
              <CardHeader className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle className="text-[#16A34A]" size={22} />
                  <Badge className="bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/25">Verified Credential</Badge>
                </div>
                <CardTitle className="text-2xl font-serif text-foreground">Certificate of Completion</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-center">
                <div>
                  <p className="text-sm text-muted-foreground">Awarded to</p>
                  <p className="text-xl font-semibold text-foreground">{cert.student_name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Domain</p>
                  <p className="text-lg font-medium text-foreground">{cert.domain_name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="text-foreground">{cert.duration_text}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Issue Date</p>
                  <p className="text-foreground">{cert.issue_date ? new Date(cert.issue_date).toLocaleDateString() : "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Certificate ID</p>
                  <p className="font-mono text-xs text-foreground bg-muted p-2 rounded break-all">{cert.id}</p>
                </div>
                <div className="flex justify-center pt-4">
                  <QRCodeSVG value={verifyUrl} size={128} />
                </div>
                <p className="text-xs text-muted-foreground">Scan QR code to verify this certificate</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyCertificate;
