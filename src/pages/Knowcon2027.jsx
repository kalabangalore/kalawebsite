import { motion } from "motion/react";
import PageHead from "../components/PageHead";
import { Reveal, Stagger, stagItem } from "../components/primitives";

const OBJECTIVES = [
  "Explore emerging concepts and models of libraries as knowledge ecosystems.",
  "Examine the impact of Artificial Intelligence and emerging technologies on library services.",
  "Discuss the transformation of libraries through digital technologies and data-driven approaches.",
  "Promote Open Science, Open Access and Open Knowledge.",
  "Strengthen the role of libraries in teaching, learning and research.",
  "Address issues of information, digital and AI literacy.",
  "Promote inclusive, accessible and community-centred library services.",
  "Explore the contribution of libraries towards the UN Sustainable Development Goals.",
  "Examine emerging professional competencies and leadership requirements.",
  "Discuss ethical, legal, policy and societal dimensions of emerging technologies.",
  "Create opportunities for networking, collaboration and knowledge exchange among library professionals and allied disciplines.",
];

const TRACKS = [
  {
    n: "01",
    title: "AI, Emerging Technologies & Intelligent Libraries",
    topics:
      "Artificial intelligence and the future of libraries, generative AI and LLMs, AI-powered discovery, machine learning, NLP, AI literacy, robotics, IoT and smart libraries, AR/VR/XR, blockchain, cloud computing, ethical and human-centred AI.",
  },
  {
    n: "02",
    title: "Digital Transformation, Data & Knowledge Management",
    topics:
      "Digital transformation of libraries, big data and analytics, research data management, data repositories, knowledge management, institutional repositories, digital libraries, digital preservation, metadata and linked data, knowledge graphs, digital archives and asset management.",
  },
  {
    n: "03",
    title: "Open Science, Scholarly Communication & Research Support",
    topics:
      "Open access and open knowledge, open science and open scholarship, OER, scholarly communication, research support services, bibliometrics and altmetrics, research integrity, predatory publishing, copyright and licensing, AI in scholarly communication.",
  },
  {
    n: "04",
    title: "Information, Digital & AI Literacy for an Empowered Society",
    topics:
      "Information and digital literacy, AI literacy and critical awareness, media literacy, misinformation and fake news, critical thinking, cybersecurity, privacy and digital rights, lifelong learning, personalized and competency-based education.",
  },
  {
    n: "05",
    title: "Inclusive, Community-Centred & Sustainable Libraries",
    topics:
      "Knowledge equity and the digital divide, accessible services, assistive technologies, rural and underserved community libraries, libraries as social innovation hubs, indigenous knowledge systems, sustainable development goals, green libraries and climate change.",
  },
  {
    n: "06",
    title: "Future of Academic, Public, Special & Law Libraries",
    topics:
      "Future-ready academic libraries, public libraries as community knowledge centres, school libraries, law and medical libraries, corporate and special libraries, hybrid and online learning, library consortia, next-generation library spaces.",
  },
];

const AUDIENCE = [
  "Librarians and Information Professionals",
  "Faculty Members",
  "Researchers and Academicians",
  "LIS Students and Scholars",
  "Library Administrators",
  "Technology Professionals",
  "Publishers and Information Providers",
  "Policy Makers and Knowledge Professionals",
];

const DATES = [
  { label: "Full paper submission", value: "30 December 2026" },
  { label: "Notification of acceptance", value: "05 January 2027" },
  { label: "Last date for author registration", value: "10 January 2027" },
  { label: "Conference dates", value: "5 – 6 February 2027" },
];

const FEES = [
  { label: "Library Professionals", value: "₹2,000" },
  { label: "Retired Librarians", value: "₹1,000" },
  { label: "Research Scholars", value: "₹1,000" },
  { label: "Current MLISc Students", value: "₹500" },
];

const COMPETITIONS = [
  {
    tag: "Reels Contest — Lights, Camera, Libraries!",
    body: "Got a story about the power of libraries? Top 25 reels get screened at the International Conference, with special awards for the Top 3. Reels must be under 2 minutes.",
  },
  {
    tag: "Quiz Contest — Between the Lines",
    body: "Elimination rounds narrow the field to a Super 6, who battle live on stage for the championship title in the Grand Finale. Special awards for the Top 3.",
  },
  {
    tag: "Best Paper Award",
    body: "Awarded across three categories — Students, Research Scholars and Professionals.",
  },
];

export default function Knowcon2027() {
  return (
    <>
      <PageHead
        crumb={<span>KNOWCON-2027</span>}
        title="KALA KNOWCON-2027"
        lead="International Conference on Libraries as Knowledge Ecosystems — 5–6 February 2027, KLE Centenary Convention Centre, JNMC Campus, Nehru Nagar, Belagavi."
      />

      <section className="section paper-bg">
        <div className="wrap" style={{ maxWidth: 880 }}>
          <Reveal>
            <span className="eyebrow">About the conference</span>
            <h2 className="section-title">Libraries as knowledge ecosystems.</h2>
            <p className="lead" style={{ marginTop: 18 }}>
              Libraries are evolving from traditional repositories of knowledge into dynamic centres of
              innovation, inclusion, digital transformation and community engagement. KNOWCON-2027 is an
              international conference organised by the Karnataka State Library Association (KALA) in
              association with Kitturu Rani Channamma University, Belagavi and KLE Academy of Higher
              Education, Belagavi — bringing together librarians, information professionals, educators,
              researchers, academicians, technology experts, policymakers and students to exchange ideas and
              explore emerging trends in library and information services.
            </p>
          </Reveal>

          <Reveal>
            <div className="center mt-l">
              <a
                href="https://forms.gle/WmyJPsf5DfcUp8Hd9"
                className="btn btn--solid"
                target="_blank"
                rel="noreferrer"
              >
                Register for KNOWCON-2027 →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ background: "var(--ink)" }}>
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Conference objectives</span>
            <h2 className="section-title" style={{ color: "var(--text)" }}>
              What the conference sets out to do.
            </h2>
          </Reveal>
          <Stagger className="mt-l" gap={0.05}>
            {OBJECTIVES.map((o, i) => (
              <motion.div className="law" variants={stagItem} key={i}>
                <div className="law__n">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <div className="law__note" style={{ marginTop: 0, fontSize: 17, color: "var(--text)" }}>{o}</div>
                </div>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section paper-bg">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Conference tracks</span>
            <h2 className="section-title">Six tracks, one conversation.</h2>
          </Reveal>
          <div
            className="mt-l"
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}
          >
            {TRACKS.map((t) => (
              <div className="notice" key={t.n}>
                <span className="tag">Track {t.n}</span>
                <h3 style={{ fontSize: 22, marginTop: 10 }}>{t.title}</h3>
                <p style={{ marginTop: 10, color: "var(--muted-dark)" }}>{t.topics}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--ink)" }}>
        <div className="wrap" style={{ maxWidth: 880 }}>
          <Reveal>
            <span className="eyebrow">Call for papers</span>
            <h2 className="section-title" style={{ color: "var(--text)" }}>
              Share original research and practice.
            </h2>
            <p className="lead" style={{ marginTop: 18 }}>
              Original research papers, review papers, conceptual papers, case studies, best-practice papers
              and innovative project reports are invited from:
            </p>
          </Reveal>
          <Stagger className="mt-l" gap={0.04} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
            {AUDIENCE.map((a) => (
              <motion.div variants={stagItem} key={a} style={{ color: "var(--text)", fontSize: 16 }}>
                — {a}
              </motion.div>
            ))}
          </Stagger>

          <Reveal>
            <div className="notice" style={{ marginTop: 36 }}>
              <span className="tag">Submission & guidelines</span>
              <p style={{ marginTop: 10 }}>
                Submit papers as an email attachment to{" "}
                <a href="mailto:papers.knowcon@gmail.com" style={{ color: "#9a6a28" }}>
                  papers.knowcon@gmail.com
                </a>
                . Papers should not exceed 5,000 words (6–8 pages), with the title followed by author name(s),
                affiliation, address, email and contact number.
              </p>
              <p style={{ marginTop: 10 }}>
                Only registered participants can attend. A certificate of participation / presentation is
                awarded to the participant only, and at least one author/co-author must be available to
                present the paper. Selected papers are notified to the corresponding author by email.
                Registration fee is not refundable.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section paper-bg">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Reels & Riddles</span>
            <h2 className="section-title">Conference competitions.</h2>
          </Reveal>
          <div
            className="mt-l"
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}
          >
            {COMPETITIONS.map((c) => (
              <div className="notice" key={c.tag}>
                <span className="tag">{c.tag}</span>
                <p style={{ marginTop: 14 }}>{c.body}</p>
              </div>
            ))}
          </div>
          <p className="formnote" style={{ marginTop: 20 }}>
            Prior registration to the conference is mandatory to participate in either or both contests.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "var(--ink)" }}>
        <div className="wrap">
          <Reveal>
            <span className="eyebrow">Plan your participation</span>
            <h2 className="section-title" style={{ color: "var(--text)" }}>
              Important dates & registration fee.
            </h2>
          </Reveal>
          <div className="mt-l" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32 }}>
            <div>
              <h3 style={{ color: "var(--brass-soft)", fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>
                Important dates
              </h3>
              {DATES.map((d) => (
                <div
                  key={d.label}
                  style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "12px 0", borderBottom: "1px solid var(--line)", color: "var(--text)" }}
                >
                  <span>{d.label}</span>
                  <b>{d.value}</b>
                </div>
              ))}
            </div>
            <div>
              <h3 style={{ color: "var(--brass-soft)", fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>
                Registration fee
              </h3>
              {FEES.map((f) => (
                <div
                  key={f.label}
                  style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "12px 0", borderBottom: "1px solid var(--line)", color: "var(--text)" }}
                >
                  <span>{f.label}</span>
                  <b>{f.value}</b>
                </div>
              ))}
              <p className="formnote" style={{ marginTop: 14 }}>
                Includes conference kit, e-book with ISBN and refreshments. Fee is not refundable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section paper-bg">
        <div className="wrap" style={{ maxWidth: 880 }}>
          <Reveal>
            <span className="eyebrow">Payment & contact</span>
            <h2 className="section-title">Bank details for registration.</h2>
          </Reveal>
          <Reveal>
            <div className="notice" style={{ marginTop: 24 }}>
              <p>
                <b>Account name:</b> Karnataka State Library Association
                <br />
                <b>Bank:</b> Canara Bank, Vijayanagar Branch
                <br />
                <b>A/c No.:</b> 1146101024883
                <br />
                <b>IFSC:</b> CNRB0001146
              </p>
              <p style={{ marginTop: 14 }}>
                Or pay via GPay / PhonePe / Paytm using the QR code in the conference brochure. After
                remittance, email the acknowledgement to{" "}
                <a href="mailto:knowcon.2027@gmail.com" style={{ color: "#9a6a28" }}>
                  knowcon.2027@gmail.com
                </a>
                .
              </p>
              <p style={{ marginTop: 14 }}>
                <b>Contact:</b> +91 76193 67582 · +91 94490 70311 · +91 99727 09888 · +91 93803 71629
                <br />
                <b>Email:</b> knowcon.2027@gmail.com, karnatakalibraryassociation@gmail.com
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="center mt-l">
              <a
                href="https://forms.gle/WmyJPsf5DfcUp8Hd9"
                className="btn btn--solid"
                target="_blank"
                rel="noreferrer"
              >
                Register for KNOWCON-2027 →
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
