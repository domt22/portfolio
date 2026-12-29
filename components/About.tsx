'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FaGraduationCap, FaMicrochip, FaBriefcase } from 'react-icons/fa';

interface TimelineEntry {
  period: string;
  title: string;
  institution?: string;
  description: string;
  icon: React.ReactNode;
}

const EDUCATION: TimelineEntry[] = [
  {
    period: '2026 - Present',
    title: 'B.Sc. Computer Science',
    institution: 'Lakehead University',
    description: 'Focusing on backend engineering, embedded systems, and distributed architectures.',
    icon: <FaGraduationCap className="text-primary" />,
  },
  {
    period: '2024 - 2026',
    title: 'College Diploma, Computer Programming',
    institution: 'Georgian College',
    description: 'Built core software engineering, database, and full-stack development fundamentals.',
    icon: <FaGraduationCap className="text-primary" />,
  },
  {
    period: '2020 - 2024',
    title: 'High School Diploma',
    institution: 'St Joan of Arc',
    description: 'Foundational studies in mathematics and computer science fundamentals.',
    icon: <FaGraduationCap className="text-primary" />,
  },
];

const EXPERIENCE: TimelineEntry[] = [
  {
    period: '2024 - Present',
    title: 'Personal Projects',
    institution: 'Personal Lab & Open-Source Builds',
    description:
      'Building an ESP32 password vault in C/C++ and a REST API with Spring Boot and PostgreSQL, and running my own Linux homelab on a Dell Precision 3430.',
    icon: <FaMicrochip className="text-primary" />,
  },
  {
    period: '2022 - Present',
    title: 'Team Member',
    institution: 'Tim Hortons',
    description:
      'Serving customers and working as a team through busy rushes, while balancing shifts with my studies.',
    icon: <FaBriefcase className="text-primary" />,
  },
];

export function About() {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');
  const entries = activeTab === 'experience' ? EXPERIENCE : EDUCATION;

  return (
    <section id="about" className="py-24 px-6 bg-base-100 w-full">
      <div className="max-w-6xl mx-auto">
        {/* TOP SECTION: Split About Me */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          <div className="lg:col-span-5 relative group w-full max-w-sm mx-auto lg:max-w-none">
            <div className="relative z-10 overflow-hidden rounded-3xl border border-base-300 shadow-2xl">
              <Image
                className="w-full h-auto object-cover transition-transform duration-700"
                src="/images/placeholder.jpg"
                alt="Picture of me (Dominykas Tiapkov)"
                width={500}
                height={600}
                sizes="(min-width: 1024px) 450px, (min-width: 432px) 384px, 90vw"
              />
            </div>
            <div className="pointer-events-none absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
          </div>

          <div className="lg:col-span-7">
            <h2 className="mb-6 text-5xl md:text-7xl font-bold tracking-tighter text-base-content">
              About.
            </h2>
            <div className="space-y-5 text-lg text-base-content/70 leading-relaxed">
              <p>
                Outside of my coursework at Lakehead University, I spend a lot of time building projects to see how software behaves from the hardware layer up to the browser.
                Recently that has meant writing C and C++ firmware for an ESP32 hardware security vault alongside running my own Ubuntu homelab to self-host web apps.
              </p>
              <p>
                Whether I am debugging low-level communication protocols or connecting a backend service to a frontend, I enjoy understanding how the whole system fits together.
                I am currently looking for software engineering, backend, or embedded opportunities where I can build reliable tools with a collaborative team.
              </p>
              <div className="pt-3">
                <a
                  className="inline-flex items-center px-8 py-4 rounded-full bg-base-200 text-base-content font-semibold border border-base-300 hover:border-primary hover:text-primary transition-all duration-300 group"
                  href="/resume.pdf"
                  download
                >
                  Download Resume
                  <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: Timeline */}
        <div className="mt-20 pt-20 border-t border-base-300">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold tracking-tighter text-base-content">Experience and Education</h2>
            <p className="text-base-content/70 mt-2">
              A timeline of my academic and technical progression.
            </p>
          </div>

          <div role="tablist" aria-label="Timeline section" className="flex justify-center mb-16">
            <div className="bg-base-200 p-1.5 rounded-2xl inline-flex">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'experience'}
                onClick={() => setActiveTab('experience')}
                className={`px-5 sm:px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                  activeTab === 'experience'
                    ? 'bg-base-100 text-primary shadow-md'
                    : 'text-base-content/70 hover:text-base-content'
                }`}
              >
                Experience
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'education'}
                onClick={() => setActiveTab('education')}
                className={`px-5 sm:px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                  activeTab === 'education'
                    ? 'bg-base-100 text-primary shadow-md'
                    : 'text-base-content/70 hover:text-base-content'
                }`}
              >
                Education
              </button>
            </div>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute top-0 bottom-0 w-0.5 bg-base-300 left-1/2 -translate-x-1/2 hidden md:block" />

            <div className="space-y-12">
              {entries.map((item, idx) => {
                const isLeft = idx % 2 === 0;

                return (
                  <div
                    key={`${activeTab}-${item.title}-${item.period}`}
                    className="relative flex flex-col md:flex-row items-center group"
                  >
                    <div
                      className={`md:w-1/2 order-2 text-center md:text-left ${
                        isLeft
                          ? 'md:pr-12 md:order-1 md:text-right flex flex-col md:items-end'
                          : 'md:pl-12 md:order-3 flex flex-col md:items-start'
                      }`}
                    >
                      <span className="text-sm font-mono text-primary mb-1">{item.period}</span>
                      <h3 className="text-2xl font-bold text-base-content">{item.title}</h3>
                      {item.institution && (
                        <p className="text-base-content/70 font-medium mt-1">{item.institution}</p>
                      )}
                      <p className="text-base-content/70 mt-2">{item.description}</p>
                    </div>

                    <div className="z-10 w-12 h-12 rounded-full bg-base-100 border-4 border-base-200 flex items-center justify-center text-xl shadow-sm group-hover:border-primary transition-all duration-500 order-1 md:order-2 my-3 md:my-0">
                      {item.icon}
                    </div>

                    <div
                      className={`md:w-1/2 hidden md:block ${isLeft ? 'md:pl-12 md:order-3' : 'md:pr-12 md:order-1'}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}