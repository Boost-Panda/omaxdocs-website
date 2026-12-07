import type { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';

export const metadata: Metadata = {
  title: "Financing Your Care",
  description: "How our staff works with your insurance for covered procedures, and what to bring to your first visit.",
};

const Insurance = () => {
  return (
    <PageShell billing q="A" label="Paying for care" title="Financing Your Care">
      <p>
        At Associated Oral & Maxillofacial Surgeons, we understand the importance of addressing your insurance needs
        with utmost care and efficiency. We recognize that navigating through insurance policies can often be a complex
        process, which is why our dedicated team works alongside you to ensure maximal reimbursement for covered
        procedures.
      </p>
      <p>
        Our staff members are well-trained and constantly updated on the latest developments in insurance regulations
        and requirements. Therefore, if you encounter any issues or have any questions during this process, please do
        not hesitate to reach out to us; we are here to assist you every step of the way.
      </p>
      <p>
        For your initial visit, we kindly request that you bring along your insurance information for a swift
        consultation and expedited reimbursement process. Rest assured that at Associated Oral & Maxillofacial Surgeons,
        our commitment lies not only in providing exceptional care but also in making sure your financial concerns are
        addressed effectively with regard to your insurance coverage.
      </p>
      <p>Please call us if you have any questions. See below for information about our offices.</p>
    </PageShell>
  );
};

export default Insurance;
