'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { triggerCVDownload } from '@/utils/cv-tracker';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function ResumeSection() {
    const educationRef = useRef<HTMLDivElement>(null);
    const experienceRef = useRef<HTMLDivElement>(null);
    const certificationsRef = useRef<HTMLDivElement>(null);
    const skillsRef = useRef<HTMLDivElement>(null);
    const [educationAnimation, experienceAnimation, certificationsAnimation, skillsAnimation] = useScrollAnimation([
        educationRef, experienceRef, certificationsRef, skillsRef
    ]);

    return (
        <section id="resume" className="portfolio-section">
            <div className="section-content">
                <div className="resume-header">
                    <h2 className="section-title">RESUME</h2>
                    <div className="experience-badge">2+ Years Coding Experience</div>
                </div>
                <div className="resume-grid">
                    <div className="resume-left">
                        <div
                            ref={educationRef}
                            className="resume-section-group"
                            style={{
                                opacity: educationAnimation.opacity,
                                transform: `translateY(${educationAnimation.translateY}px)`,
                                filter: `blur(${educationAnimation.blur}px)`,
                                transition: 'opacity 0.3s ease-out, transform 0.3s ease-out, filter 0.3s ease-out'
                            }}
                        >
                            <h3 className="resume-group-title">EDUCATION</h3>
                            <div className="timeline">
                                <div className="timeline-item">
                                    <div className="timeline-divider"></div>
                                    <div className="timeline-left-part">
                                        <div className="timeline-year">2023 - 2027</div>
                                    </div>
                                    <div className="timeline-right-part">
                                        <h4 className="timeline-title">B.E. in Computer Science Engineering</h4>
                                        <p className="timeline-institution">BMS College of Engineering, Bangalore</p>
                                        <p className="timeline-description">
                                            Expected <strong>2027</strong>. Building hands-on experience across full-stack development, backend systems, REST APIs, authentication, databases, cloud deployment, browser extensions, and generative AI.
                                        </p>
                                    </div>
                                </div>
                                <div className="timeline-item">
                                    <div className="timeline-divider"></div>
                                    <div className="timeline-left-part">
                                        <div className="timeline-year">2020 - 2023</div>
                                    </div>
                                    <div className="timeline-right-part">
                                        <h4 className="timeline-title">Narayana Junior College</h4>
                                        <p className="timeline-institution">Class XII (CBSE) — Hyderabad</p>
                                        <p className="timeline-description">
                                            Scored <strong>89%</strong> in Class XII, achieved <strong>98 percentile</strong> in JEE Main, and secured a <strong>791</strong> COMEDK rank.
                                        </p>
                                    </div>
                                </div>
                                <div className="timeline-item">
                                    <div className="timeline-divider"></div>
                                    <div className="timeline-left-part">
                                        <div className="timeline-year">2016 - 2020</div>
                                    </div>
                                    <div className="timeline-right-part">
                                        <h4 className="timeline-title">Sainik School Kalikiri</h4>
                                        <p className="timeline-institution">Class X (CBSE) — Kalikiri</p>
                                        <div className="timeline-description">
                                            <div className="achievement-badge">96% in Class X</div>
                                            <div className="achievement-badge">🏐 Captain — Volleyball Team</div>
                                            <div className="achievement-badge">🏆 Debate Champion</div>
                                            <div className="achievement-badge">🎤 Elocution Champion</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            ref={experienceRef}
                            className="resume-section-group"
                            style={{
                                opacity: experienceAnimation.opacity,
                                transform: `translateY(${experienceAnimation.translateY}px)`,
                                filter: `blur(${experienceAnimation.blur}px)`,
                                transition: 'opacity 0.3s ease-out, transform 0.3s ease-out, filter 0.3s ease-out'
                            }}
                        >
                            <h3 className="resume-group-title">EXPERIENCE</h3>
                            <div className="experience-list">
                                <div className="experience-entry">
                                    <div className="experience-employer-row">
                                        <div className="experience-employer">
                                            Rotaract Club of BMSCE
                                            <span className="experience-address"> – Bangalore, India</span>
                                        </div>
                                        <div className="experience-duration">June 2025 – December 2025</div>
                                    </div>
                                    <div className="experience-job-title">Club Service Director</div>
                                    <p className="experience-description">
                                        Directed and managed community service initiatives, overseeing end-to-end club operations across a 7-month tenure. Planned and executed impactful service projects, driving member participation and strengthening community outreach.
                                    </p>
                                    <div className="experience-achievement">
                                        <strong>Achievement:</strong> Fostered team collaboration and leadership within the club, contributing to a culture of social responsibility and civic engagement.
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div className="resume-right">
                        <div
                            ref={certificationsRef}
                            className="resume-section-group"
                            style={{
                                opacity: certificationsAnimation.opacity,
                                transform: `translateY(${certificationsAnimation.translateY}px)`,
                                filter: `blur(${certificationsAnimation.blur}px)`,
                                transition: 'opacity 0.3s ease-out, transform 0.3s ease-out, filter 0.3s ease-out'
                            }}
                        >
                            <h3 className="resume-group-title">CERTIFICATIONS</h3>
                            <div className="certifications-list">
                                <div className="certification-item">
                                    <div className="certification-header">
                                        <h4 className="certification-title certification-title-with-logo">
                                            <Image src="/images/google-g.webp" alt="Google" width={28} height={28} />
                                            <span>Build a Website on Google Cloud Skill Badge</span>
                                        </h4>
                                    </div>
                                    <p className="certification-institution">Google Cloud</p>
                                    <p className="certification-date">
                                        <a
                                            className="certification-link"
                                            href="https://www.skills.google/public_profiles/c4f94ee1-dbe8-4d80-8f9f-ad2b4dc13254/badges/29049952"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            View badge
                                        </a>
                                    </p>
                                    <p className="certification-skills">Skills: Cloud Run, Compute Engine, Google Kubernetes Engine, Cloud Build, microservices</p>
                                </div>
                                <div className="certification-item">
                                    <div className="certification-header">
                                        <h4 className="certification-title certification-title-with-logo">
                                            <Image src="/images/google-g.webp" alt="Google" width={28} height={28} />
                                            <span>The Basics of Google Cloud Compute</span>
                                        </h4>
                                    </div>
                                    <p className="certification-institution">Google Cloud</p>
                                    <p className="certification-date">
                                        <a
                                            className="certification-link"
                                            href="https://www.skills.google/public_profiles/c4f94ee1-dbe8-4d80-8f9f-ad2b4dc13254/badges/29039547?qlcampaign=6s-EDUCR-70%3A%3AS8o79eUKinawpKReHd_2gQ"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            View badge
                                        </a>
                                    </p>
                                    <p className="certification-skills">Skills: Compute Engine, Cloud Storage, persistent disks, Linux, NGINX</p>
                                </div>
                            </div>
                        </div>
                        <div
                            ref={skillsRef}
                            className="resume-section-group"
                            style={{
                                opacity: skillsAnimation.opacity,
                                transform: `translateY(${skillsAnimation.translateY}px)`,
                                filter: `blur(${skillsAnimation.blur}px)`,
                                transition: 'opacity 0.3s ease-out, transform 0.3s ease-out, filter 0.3s ease-out'
                            }}
                        >
                            <h3 className="resume-group-title">SKILLS</h3>
                            <div className="skill-item">
                                <div className="skill-header">
                                    <span className="skill-name"><strong>Languages:</strong> Python, C++, JavaScript, SQL</span>
                                    <span className="skill-percentage">90%</span>
                                </div>
                                <div className="skill-bar">
                                    <div className="skill-bar-fill" style={{ width: '90%' }}></div>
                                </div>
                            </div>
                            <div className="skill-item">
                                <div className="skill-header">
                                    <span className="skill-name"><strong>AI &amp; GenAI:</strong> RAG, LLM APIs, prompt engineering, embeddings, semantic search, FAISS</span>
                                    <span className="skill-percentage">100%</span>
                                </div>
                                <div className="skill-bar">
                                    <div className="skill-bar-fill" style={{ width: '100%' }}></div>
                                </div>
                            </div>
                            <div className="skill-item">
                                <div className="skill-header">
                                    <span className="skill-name"><strong>Backend &amp; Databases:</strong> FastAPI, Node.js, Express.js, REST APIs, MongoDB, MySQL, Firebase, WebSockets</span>
                                    <span className="skill-percentage">90%</span>
                                </div>
                                <div className="skill-bar">
                                    <div className="skill-bar-fill" style={{ width: '90%' }}></div>
                                </div>
                            </div>
                            <div className="skill-item">
                                <div className="skill-header">
                                    <span className="skill-name"><strong>Cloud &amp; DevOps:</strong> Google Cloud, Cloud Run, Cloud Build, GKE, Compute Engine, Cloud Storage, Cloud Functions</span>
                                    <span className="skill-percentage">95%</span>
                                </div>
                                <div className="skill-bar">
                                    <div className="skill-bar-fill" style={{ width: '95%' }}></div>
                                </div>
                            </div>
                            <div className="skill-item">
                                <div className="skill-header">
                                    <span className="skill-name"><strong>Frontend:</strong> React.js, HTML5, CSS3, Tailwind CSS</span>
                                    <span className="skill-percentage">85%</span>
                                </div>
                                <div className="skill-bar">
                                    <div className="skill-bar-fill" style={{ width: '85%' }}></div>
                                </div>
                            </div>
                            <div className="skill-item">
                                <div className="skill-header">
                                    <span className="skill-name"><strong>Authentication &amp; Security:</strong> JWT, Google OAuth, bcrypt, RBAC</span>
                                    <span className="skill-percentage">95%</span>
                                </div>
                                <div className="skill-bar">
                                    <div className="skill-bar-fill" style={{ width: '95%' }}></div>
                                </div>
                            </div>
                            <div className="skill-item">
                                <div className="skill-header">
                                    <span className="skill-name"><strong>Developer Tools:</strong> Linux, Git, GitHub, NGINX, Manifest V3</span>
                                    <span className="skill-percentage">90%</span>
                                </div>
                                <div className="skill-bar">
                                    <div className="skill-bar-fill" style={{ width: '90%' }}></div>
                                </div>
                            </div>
                            <div style={{ marginTop: '2rem', textAlign: 'right' }}>
                                <Link 
                                    href="/cv-download" 
                                    scroll={false} 
                                    className="download-cv-link download-cv-link-orange"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        triggerCVDownload();
                                    }}
                                >
                                    Download CV
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

