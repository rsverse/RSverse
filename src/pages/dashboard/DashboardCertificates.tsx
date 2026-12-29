import { useNavigate } from "react-router-dom";
import { useStudentInternship } from "@/hooks/useStudentInternship";
import { CertificateReadinessCard } from "@/components/CertificateReadinessCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Award, ShieldCheck, Eye, Clock } from "lucide-react";

const DashboardCertificates = () => {
  const navigate = useNavigate();
  const {
    loading,
    currentApp,
    pendingApp,
    certificates,
    currentCertificate,
    completion,
  } = useStudentInternship();

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-muted rounded-lg animate-pulse" />
        <div className="flex flex-wrap gap-6 w-full">
          {[1, 2].map((i) => (
            <div key={i} className="h-48 w-full lg:w-[calc(50%-0.75rem)] bg-card rounded-xl animate-pulse border border-border/50" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground font-display">Certificates</h1>
        <p className="text-muted-foreground text-sm">
          Certificates are approved and issued by Admin once all domain tasks, assessments, and your timeline are finished.
        </p>
      </div>

      {currentApp && completion && !currentCertificate && (
        <CertificateReadinessCard
          completion={completion}
          hasCertificate={false}
        />
      )}

      {certificates.length === 0 ? (
        !currentApp && (
          <div className="rounded-xl bg-card border border-border/50 p-12 text-center shadow-sm">
            {pendingApp ? (
              <>
                <Clock className="h-10 w-10 text-amber-500 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-foreground mb-2">Application Pending Admin Approval</h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Your application for <strong>{pendingApp.domain?.title}</strong> is waiting for Admin approval.
                </p>
              </>
            ) : (
              <>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mb-3">
                  <Award className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">No Certificates Yet</h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Finish all domain tasks, pass your assessments, and complete your internship timeline to qualify for certificate approval.
                </p>
              </>
            )}
          </div>
        )
      ) : (
        <div className="flex flex-wrap gap-6 w-full">
          {certificates.map((cert) => (
            <div key={cert.id} className={`${certificates.length === 1 ? "w-full" : "w-full lg:w-[calc(50%-0.75rem)]"} rounded-xl bg-brand-card border border-border/70 shadow-card brand-card-hover overflow-hidden`}>
              <div className="flex flex-col sm:flex-row">
                <div className="w-full sm:w-1/3 flex flex-col items-center justify-center p-6 bg-brand-gradient text-white">
                  <Award className="h-14 w-14 mb-2" />
                  <span className="font-bold text-[10px] tracking-[0.2em] uppercase opacity-80">Earned</span>
                </div>

                <div className="w-full sm:w-2/3 p-5 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                    <Badge variant="secondary" className="text-[10px]">Verified</Badge>
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-1">{cert.domain_name}</h3>
                  <p className="text-xs text-muted-foreground mb-0.5">
                    {cert.student_name} • {cert.duration_text}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-mono mb-1">
                    ID: {cert.id.slice(0, 12)}...
                  </p>
                  <p className="text-[10px] text-muted-foreground mb-auto">
                    Issued: {cert.issue_date ? new Date(cert.issue_date).toLocaleDateString() : "N/A"}
                  </p>

                  <div className="flex gap-2 pt-3 mt-3 border-t border-border/40">
                    <Button
                      size="sm"
                      className="flex-1 text-xs rounded-lg"
                      onClick={() => navigate(`/certificate/${cert.id}`)}
                    >
                      <Download className="mr-1.5 h-3.5 w-3.5" /> Download
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 text-xs rounded-lg"
                      onClick={() => window.open(`/verify-certificate?id=${cert.id}`, "_blank")}
                    >
                      <Eye className="mr-1.5 h-3.5 w-3.5" /> Verify
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardCertificates;
