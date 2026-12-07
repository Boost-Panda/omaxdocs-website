import type { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';

export const metadata: Metadata = {
  title: "Notice of Privacy Practices",
  description: "A summary of how we handle your personal data under federal privacy law, available as a PDF.",
};

const PrivacyPolicy = () => {
  return (
    <PageShell q="A" label="Policies" title="Privacy Policy">
      <p>
        The Notice of Privacy Practices form contains important information about how we handle your personal data. It
        is a summary required by federal law that explains our privacy practices to ensure transparency and protect your
        privacy rights as our valued patient.
      </p>
      <p>
        <a href="/pdfs/SUMMARY-OF-PRIVACY-PRACTICES-JUNE-2013.pdf" download>
          Click here to read the Notice of Privacy Practices
        </a>
      </p>
    </PageShell>
  );
};

export default PrivacyPolicy;
