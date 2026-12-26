import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Banknote, Briefcase, Clock, GraduationCap, MapPin } from 'lucide-react';

import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SEO } from '@/components/SEO';
import { JobApplicationForm } from '@/components/careers/JobApplicationForm';
import { supabase } from '@/lib/supabase';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const getEmploymentTypeForSchema = (type: string) => {
  const t = type.toLowerCase();
  if (t.includes('part')) return 'PART_TIME';
  if (t.includes('contract')) return 'CONTRACTOR';
  if (t.includes('intern')) return 'INTERN';
  return 'FULL_TIME';
};

export default function CareerDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState<any>(null);

  useEffect(() => {
    async function fetchJob() {
      const column = UUID_PATTERN.test(slug || '') ? 'id' : 'slug';
      const { data, error } = await supabase.from('careers').select('*').eq(column, slug).single();

      if (error || !data) {
        navigate('/company/careers');
        return;
      }
      setJob(data);
    }

    if (slug) fetchJob();
  }, [slug, navigate]);

  if (!job) {
    return (
      <div className="manuscript-root parchment-surface min-h-screen flex items-center justify-center" role="status" aria-label="Loading job">
        <div className="w-8 h-8 rounded-full border-2 border-manuscript-rust border-t-transparent animate-spin" />
      </div>
    );
  }

  const employmentType = job.employment_type || 'Full-time';
  const description = job.description || '';

  const facts = [
    { Icon: Briefcase, label: 'Department', value: job.department },
    { Icon: MapPin, label: 'Location', value: job.location },
    { Icon: Clock, label: 'Type', value: employmentType },
    { Icon: GraduationCap, label: 'Experience', value: job.experience_level },
    { Icon: Banknote, label: 'Salary', value: job.salary_range },
  ].filter((fact) => fact.value);

  const lists = [
    { title: 'What you will do', items: job.responsibilities },
    { title: 'What we are looking for', items: job.requirements },
    { title: 'What we offer', items: job.benefits },
  ].filter((list) => list.items?.length > 0);

  const jobPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description,
    datePosted: job.created_at || new Date().toISOString(),
    employmentType: getEmploymentTypeForSchema(employmentType),
    hiringOrganization: {
      '@type': 'Organization',
      name: 'AINCURU LLP',
      sameAs: 'https://www.aincuru.com',
      logo: { '@type': 'ImageObject', url: 'https://www.aincuru.com/images/np-logo.png' },
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location || 'Chennai, Tamil Nadu (Hybrid)',
        addressCountry: 'IN',
      },
    },
    experienceRequirements: job.experience_level || undefined,
    industry: job.department || undefined,
  };

  return (
    <>
      <SEO
        title={`${job.title} | Careers | AINCURU`}
        description={description.substring(0, 160)}
        url={`https://www.aincuru.com/company/careers/${job.slug || job.id}`}
        jsonLd={jobPostingSchema}
      />
      <Header />
      <main className="manuscript-root parchment-surface">
        <header className="relative border-b border-manuscript-parchmentDeep pt-32 pb-12 lg:pt-40 lg:pb-16">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(91,58,31,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(91,58,31,0.04)_1px,transparent_1px)] bg-[size:60px_60px]"
          />
          <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
            <Link
              to="/company/careers"
              className="inline-flex items-center gap-2 mb-8 text-sm font-semibold text-manuscript-inkMuted transition-colors hover:text-manuscript-rust"
            >
              <ArrowLeft size={16} aria-hidden="true" /> Back to careers
            </Link>
            <h1 className="heading-manuscript text-4xl sm:text-5xl lg:text-6xl max-w-4xl break-words">{job.title}</h1>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
              {facts.map(({ Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3">
                  <Icon size={20} className="shrink-0 text-manuscript-rust" aria-hidden="true" />
                  <div>
                    <dt className="text-sm text-manuscript-inkMuted">{label}</dt>
                    <dd className="font-semibold text-manuscript-ink">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <a href="#apply" className="btn-manuscript-primary mt-8 lg:hidden">Apply now</a>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 lg:py-20 grid gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
          <div className="space-y-12">
            <section>
              <h2 className="heading-manuscript text-2xl lg:text-3xl mb-4">About the role</h2>
              <p className="max-w-[65ch] whitespace-pre-wrap break-words text-lg leading-relaxed text-manuscript-inkSoft">{description}</p>
            </section>

            {lists.map(({ title, items }) => (
              <section key={title}>
                <h2 className="heading-manuscript text-2xl lg:text-3xl mb-4">{title}</h2>
                <ul className="max-w-[65ch] list-disc space-y-3 pl-5 text-lg leading-relaxed text-manuscript-inkSoft marker:text-manuscript-rust">
                  {items.map((item: string) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            ))}
          </div>

          <aside
            id="apply"
            className="scroll-mt-28 self-start rounded-2xl border border-manuscript-walnut/20 bg-manuscript-parchmentLight p-6 sm:p-8 shadow-[0_16px_40px_-24px_rgba(31,26,20,0.35)]"
          >
            <JobApplicationForm jobId={job.id} jobTitle={job.title} />
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
