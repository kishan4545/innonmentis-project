import { getCertificate } from "@/lib/queries";
import { CertificateView } from "@/components/certificate/certificate-view";
import { ScaledCertificate } from "@/components/certificate/scaled-certificate";

export async function CertificatePreview() {
  const cert = await getCertificate();
  return (
    <ScaledCertificate>
      <CertificateView cert={cert} uid="home-cert" verified />
    </ScaledCertificate>
  );
}
