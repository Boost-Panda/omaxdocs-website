import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import { PageHeader } from '@/components/site/PageHeader';
import { Prose } from '@/components/site/Prose';
import { Surgeons } from '@/components/site/home/Sections';
import { wrap } from '@/components/site/ui';
import Layout from '@/components/website/Layout';
import Locations from '@/components/website/Locations';
import { doctors } from '@/lib/doctors';
import { cn } from '@/lib/utils';

type Params = { params: Promise<{ doctor: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { doctor: slug } = await params;
  const doctor = doctors.find((d) => d.slug === slug);
  if (!doctor) return {};
  return {
    title: `Dr. ${doctor.name}`,
    description: `Dr. ${doctor.name}, ${doctor.title}, oral and maxillofacial surgeon at Associated Oral & Maxillofacial Surgeons.`,
  };
}

const DoctorPage = async ({ params }: Params) => {
  const { doctor: slug } = await params;
  const doctor = doctors.find((d) => d.slug === slug);
  if (!doctor) notFound();

  return (
    <Layout>
      <main>
        <PageHeader q="O" label="Our surgeons" title={`Dr. ${doctor.name}`} subtitle={doctor.title} actions />

        <div className={cn(wrap, 'grid gap-10 py-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20 lg:py-20')}>
          <div className="lg:sticky lg:top-8 lg:self-start">
            <Image
              src={doctor.image}
              alt={`Dr. ${doctor.name}`}
              width={760}
              height={950}
              sizes="(min-width: 1024px) 380px, 100vw"
              className="aspect-[4/5] w-full max-w-[380px] rounded-[10px] object-cover object-top"
              priority
            />
          </div>
          <div className="max-w-[720px]">
            <Prose>{doctor.about}</Prose>
          </div>
        </div>

        <Surgeons exclude={slug} heading="Meet the other surgeons." />

        <div className={cn(wrap, 'py-16 lg:py-24')}>
          <Locations />
        </div>
      </main>
    </Layout>
  );
};

export async function generateStaticParams() {
  return doctors.map((doctor) => ({
    doctor: doctor.slug,
  }));
}

export default DoctorPage;
