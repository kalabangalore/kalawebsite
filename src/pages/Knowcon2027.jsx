import { useState } from "react";
import { motion } from "motion/react";
import PageHead from "../components/PageHead";
import { Reveal, Stagger, stagItem } from "../components/primitives";

const REG_LINK = "https://forms.gle/WmyJPsf5DfcUp8Hd9";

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

const ORGANIZING_COMMITTEE = [
  { role: "Chief Patron", names: ["Padma Shree Dr. Prabhakar B. Kore — Hon'ble Chancellor, KAHER Belagavi"] },
  { role: "Chief Patron", names: ["Prof. C. M. Thyagaraja — Vice-Chancellor, Kitturu Rani Channamma University, Belagavi"] },
  { role: "Chief Patron", names: ["Prof. Dr. Sandeep Shrivastava — Vice-Chancellor, KAHER Belagavi"] },
  { role: "Patron(s)", names: ["Sri. Shravan Naik, K.A.S. — Registrar (Administration), KRCU, Belagavi", "Dr. V. M. Pattanashetti — Registrar, KAHER Belagavi", "Prof. P V Konnur — President, LIS Academy, Bengaluru"] },
  { role: "Organizing Chair", names: ["Dr. S L Kadadevaramath — President, KALA, Bengaluru"] },
  { role: "Organizing Co-Chair", names: ["Dr. Shekara H P — Librarian, Jain University & General Secretary, KALA, Bengaluru"] },
  { role: "Conference Director", names: ["Dr. Nagappa V Bakkannanavar — Regional Head, IRC, Tata Consultancy Services, Bengaluru"] },
  { role: "Conference Co-Director", names: ["Dr. Somaraya B Tallolli — Librarian, VTU, Belagavi"] },
  { role: "Director, Souvenir Committee", names: ["Dr. Subhash Reddy B — Chief Librarian, PES University, Bengaluru"] },
  { role: "Co-Director, Souvenir Committee", names: ["Dr. Yacob Johnson — Sr. Library Information Officer, Communication Training Institute, Indian Air Force, Bengaluru"] },
  { role: "Rapporteur", names: ["Dr. Vishala B K. — Former Librarian, St. Agnes College, Mangalore"] },
  { role: "Co-Rapporteur", names: ["Dr. Rajesh N Turamari — Librarian (SG), Kittel Arts College, Dharwad"] },
  { role: "Organizing Secretary", names: ["Dr. Kiran P Savanur — Associate Professor, Dept. of Lib. & Info. Sc., Kitturu Rani Channamma University, Belagavi"] },
  { role: "Co-Organizing Secretaries", names: ["Mr. Ravi D. Shivanaikar — Librarian, KLE Jawaharlal Nehru Medical College, Belagavi", "Dr. Bhavanishankara B. — Librarian (I/c), Kitturu Rani Channamma University, Belagavi"] },
  { role: "Joint Organizing Secretaries", names: ["Dr. Ramesh B. Kuri — Associate Professor, Kitturu Rani Channamma University, Belagavi", "Dr. Bharat B. Alasandi — Vice Principal & Librarian, Mahaveer P Mirji College of Commerce, Belagavi", "Dr. Kiran Malavade — Librarian, KLE College of Pharmacy, Basavan Kudachi, Belagavi"] },
];

const KALA_COUNCIL = [
  { role: "President", names: ["Dr. S L Kadadevarmath"] },
  { role: "Vice Presidents", names: ["Dr. Nagappa V Bakkannanavar", "Dr. Subhash Reddy B"] },
  { role: "General Secretary", names: ["Dr. Shekara H P"] },
  { role: "Joint Secretaries", names: ["Dr. Rupesh Kumar A", "Dr. Yacob Johnson"] },
  { role: "Treasurer", names: ["Dr. Meeramani N"] },
];

const GOVERNING_COUNCIL = [
  "Dr. Prakash I N, Librarian, Alliance University, Bangalore",
  "Dr. Arun Kumar H S, Assistant Librarian, Karnataka Sanskrit University, Bangalore",
  "Ms. Sarita Jena, Senior Assistant Librarian, Alliance University, Bengaluru",
  "Ms. Malini T S, Librarian, St Pauls College, Bangalore",
  "Dr. Jairaj S Hosamani, Librarian, Library by Brigade, RV University, Bengaluru",
  "Dr. Nagaraj M N, Assistant Librarian, Raman Research Institute, Bangalore",
  "Dr. B S Malwad, Librarian, Kadasiddeshwar Arts College, Hubballi",
  "Dr. Jayaprakash S, Librarian, Army Institute of Hotel Management & Catering Technology, Bangalore",
  "Dr. Vasudev Deshpande, CMD, Easylib Ltd, Bangalore",
];

const BELAGAVI_CHAPTER = [
  { role: "Advisor", names: ["Dr. Kiran P. Savanur"] },
  { role: "President", names: ["Dr. Bharat B. Alasandi"] },
  { role: "Vice Presidents", names: ["Mr. Ravi D. Shivanaikar", "Dr. Ramesh B. Kuri"] },
  { role: "Secretary", names: ["Dr. Kiran Malavade"] },
  { role: "Joint Secretary", names: ["Mr. Prakash Ichalkaranji"] },
  { role: "Treasurer", names: ["Dr. Suman Muddapur"] },
];

const DISTRICT_PRESIDENTS = [
  "Dr. Shivananda Bulla — Uttarakannada District, Karwar",
  "Dr. Rajesh Turamari — Dharwad District",
  "Dr. Savitri Krishna — Gulbarga District",
  "Dr. Paramanand Hangaragi — Raichur District",
  "Dr. Mahantesh K Biradar — Vijayapura District",
  "Dr. Vishala B K — Dakshinakannada District, Mangalore",
  "Mr. Niranjan — Shivamogga District",
  "Dr. Karunakar — Mandya District",
  "Dr. Siddaramu P & Dr. Ravindra Rajan — Mysore District",
  "Dr. Deepitha — Chamarajanagar District",
  "Mr. Malipatil — Yadgir District",
  "Dr. Sujatha DN — Hosapete District",
  "Dr. Bharat Alasandi — Belagavi District",
  "Dr. Rajakumar — Bidar District",
  "Dr. Naveen Chitte — Hassan District",
  "Mr. Mohan Kumar — Tumkur District",
];

const NATIONAL_ADVISORY = [
  "Prof. (Smt.) Devika Madalli, Director, INFLIBNet, Gandhinagar",
  "Dr. B. S. Biradar, Vice Chancellor, Bidar University, Bidar",
  "Prof. V G Talawar, Former Vice Chancellor, Mysore University, Mysuru",
  "Dr. T D Kemparaju, Former Vice Chancellor, Bangalore North University, Kolar",
  "Dr. B D Kumbar, Former Vice Chancellor, Davanagere University, Davanagere",
  "Prof. Shivalingaiah, Former Vice Chancellor, KSOU, Mysuru",
  "Prof. C R Karisiddappa, Former Sr. Professor, Karnatak University, Dharwad",
  "Prof. S L Sangam, Former Sr. Professor, Karnatak University, Dharwad",
  "Dr. Ravi Gaddgimath, Former University Librarian, Gulbarga University, Kalaburagi",
  "Prof. Ramesha B, Sr. Professor, Bangalore University, Bengaluru",
  "Dr. M. Krishnamoorthy, Professor & Head, DRTC, Bangalore",
  "Prof. Keshava, Sr. Professor, Tumkur University, Tumakuru",
  "Dr. Latha Suresh, Librarian, IICA, Gurugram, Haryana",
  "Dr. Shantanu Ganguly, Director (Library Operations), Ashoka University",
  "Prof. Ramesh C. Gaur, Director, National School of Drama (NSD), New Delhi",
  "Dr. Ramesh Yernagula, Director (Library & Information), MEA Library, New Delhi",
  "Dr. Mahendra Jadhav, Former Librarian, IIT Madras",
  "Sri. N. V. Sathyanarayana, Founder, Chairman & CMD, Informatics India Ltd.",
  "Dr. P. Y. Rajendrakumar, Former Director General, National Library of India, Kolkata",
  "Prof. P. G. Tadasad, Sr. Professor, KSAWU, Vijayapura",
  "Prof. N.S. Harinarayana, Sr. Professor, University of Mysore, Mysuru",
  "Dr. M. Krishnappa, President, KSCLA, Bangalore",
  "Prof. C. Krishnamurthy, Professor, Karnatak University, Dharwad",
  "Prof. Umesha Naik, Professor, Mangalore University, Mangaluru",
  "Prof. Santhosh Kumar K. T., Professor, Kuvempu University, Shivamogga",
  "Dr Suresh Jange, Librarian, Gulbarga University, Kalaburagi",
  "Prof. Shantadevi T., Professor, KSAWU, Vijayapura",
  "Dr. G. S. Biradar, Librarian, Raichur University, Raichur",
  "Prof. V. M. Bankapur (Rtd.), Kitturu Rani Channamma University, Belagavi",
  "Dr. A. Rupesh Kumar, Tumkur University, Tumakuru",
  "Prof. O. Maranna, Vijayanagara Sri Krishnadevaraya University, Ballari",
  "Dr. K. Prakash, Librarian, Karnataka State Open University, Mysuru",
  "Prof. (Smt.) Shalini Lihitkar, DLISc, RTMN University, Nagpur",
  "Dr. Sutar D. Bhagawan, Director, BBKKRC, Shivaji University, Kolhapur",
  "Dr. Shashikumar B. Patil, Shivaji University, Kolhapur",
  "Dr. Nandkishor R. Motewar, University of Mumbai, Mumbai",
  "Dr. Sandesh B. Dessai, Librarian, Goa University, Goa",
  "Dr. Prasanna Kumar, Chief Librarian, BLDE Medical College, Vijayapur",
  "Dr. Mahesh Horakeri, Principal, Good News College, Kalghatagi",
  "Dr B S Malwad, Former Librarian, PC Jabin College, Hubli",
];

const INTERNATIONAL_ADVISORY = [
  "Dr. Pushparaj Subedi, President, Nepal Library Association (NLA)",
  "Dr. Manuja Karunaratne, Principal Information Officer & Head, National Science Library & Resource Centre, Sri Lanka",
  "Dr. Ratko Knezevic, Professor, University of Bihać, Bosnia and Herzegovina",
  "Ms. Aminath Shiuna, Lead Archivist, National Archives of Maldives",
  "Dr. Labibah Zain, Associate Professor, UIN Sunan Kalijaga Yogyakarta; President, Special Library Association (SLA) Asia",
  "Dr. Joseph M. Yap, Senior Lecturer, University of the Philippines Diliman",
  "Prof. Emily Drabinski, Queens College, CUNY, USA",
  "Dr. Blesila P. Velasco, Chief, Public Libraries Division, National Library of the Philippines",
  "Dr. T.M. Kalaw, National Library of the Philippines, Manila",
  "Dr. Dilara Begum, Chairperson, Dept. of Information Studies & Librarian, East West University, Dhaka, Bangladesh",
  "Mr. R. Maheswaran, Librarian, University of Peradeniya, Sri Lanka",
  "Dr. S. Ketheeswaran, Deputy Librarian, University of Jaffna, Sri Lanka",
  "Dr. Sujin Butdisuwan, Dean, Faculty of Psychology, Shinawatra University, Thailand",
  "Dr. W.A. Weerasooriya, Senior Professor in LIS, University of Kelaniya, Sri Lanka",
  "Dr. Wathmanel Seneviratne, FSLLA Chartered Librarian, General Sir John Kotelawala Defence University, Sri Lanka",
];

function RoleList({ items }) {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      {items.map((it) => (
        <div key={it.role + it.names[0]} style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 16, borderBottom: "1px solid var(--line-dark)", paddingBottom: 12 }}>
          <div style={{ fontFamily: "var(--secondary)", fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", color: "#9a6a28" }}>
            {it.role}
          </div>
          <div>
            {it.names.map((n) => (
              <div key={n} style={{ color: "var(--text-dark)", marginBottom: 4 }}>{n}</div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function NameGrid({ items }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "6px 24px" }}>
      {items.map((n, i) => (
        <div key={i} style={{ color: "var(--text-dark)", fontSize: 14.5, padding: "4px 0", borderBottom: "1px solid var(--line-dark)" }}>
          {n}
        </div>
      ))}
    </div>
  );
}

const TABS = [
  { key: "about", label: "About Conference" },
  { key: "themes", label: "Sub-themes" },
  { key: "registration", label: "Registration" },
  { key: "committees", label: "Committees" },
];

export default function Knowcon2027() {
  const [tab, setTab] = useState("about");

  return (
    <>
      <PageHead
        crumb={<span>KNOWCON-2027</span>}
        title="KALA KNOWCON-2027"
        lead="International Conference on Libraries as Knowledge Ecosystems — 5–6 February 2027, KLE Centenary Convention Centre, JNMC Campus, Nehru Nagar, Belagavi."
      />

      <section className="section paper-bg" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="seg" style={{ flexWrap: "wrap" }}>
              {TABS.map((t) => (
                <button key={t.key} className={tab === t.key ? "is-on" : ""} onClick={() => setTab(t.key)}>
                  {t.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {tab === "about" && (
        <>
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
                  researchers, academicians, technology experts, policymakers and students to exchange ideas
                  and explore emerging trends in library and information services.
                </p>
              </Reveal>
              <Reveal>
                <div className="center mt-l">
                  <a href={REG_LINK} className="btn btn--solid" target="_blank" rel="noreferrer">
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
                <span className="eyebrow">Reels & Riddles</span>
                <h2 className="section-title">Conference competitions.</h2>
              </Reveal>
              <div className="mt-l" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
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
        </>
      )}

      {tab === "themes" && (
        <section className="section paper-bg">
          <div className="wrap">
            <Reveal>
              <span className="eyebrow">Conference sub-themes</span>
              <h2 className="section-title">Six tracks, one conversation.</h2>
            </Reveal>
            <div className="mt-l" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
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
      )}

      {tab === "registration" && (
        <>
          <section className="section" style={{ background: "var(--ink)" }}>
            <div className="wrap" style={{ maxWidth: 880 }}>
              <Reveal>
                <span className="eyebrow">Call for papers</span>
                <h2 className="section-title" style={{ color: "var(--text)" }}>
                  Share original research and practice.
                </h2>
                <p className="lead" style={{ marginTop: 18 }}>
                  Original research papers, review papers, conceptual papers, case studies, best-practice
                  papers and innovative project reports are invited from:
                </p>
              </Reveal>
              <Stagger className="mt-l" gap={0.04}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
                  {AUDIENCE.map((a) => (
                    <motion.div variants={stagItem} key={a} style={{ color: "var(--text)", fontSize: 16 }}>
                      — {a}
                    </motion.div>
                  ))}
                </div>
              </Stagger>

              <Reveal>
                <div className="notice" style={{ marginTop: 36 }}>
                  <span className="tag">Submission & guidelines</span>
                  <p style={{ marginTop: 10 }}>
                    Submit papers as an email attachment to{" "}
                    <a href="mailto:papers.knowcon@gmail.com" style={{ color: "#9a6a28" }}>
                      papers.knowcon@gmail.com
                    </a>
                    . Papers should not exceed 5,000 words (6–8 pages), with the title followed by author
                    name(s), affiliation, address, email and contact number.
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
                <span className="eyebrow">Plan your participation</span>
                <h2 className="section-title">Important dates & registration fee.</h2>
              </Reveal>
              <div className="mt-l" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 32 }}>
                <div>
                  <h3 style={{ color: "#9a6a28", fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>
                    Important dates
                  </h3>
                  {DATES.map((d) => (
                    <div key={d.label} style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "12px 0", borderBottom: "1px solid var(--line-dark)", color: "var(--text-dark)" }}>
                      <span>{d.label}</span>
                      <b>{d.value}</b>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 style={{ color: "#9a6a28", fontSize: 14, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>
                    Registration fee
                  </h3>
                  {FEES.map((f) => (
                    <div key={f.label} style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "12px 0", borderBottom: "1px solid var(--line-dark)", color: "var(--text-dark)" }}>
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

          <section className="section" style={{ background: "var(--ink)" }}>
            <div className="wrap" style={{ maxWidth: 880 }}>
              <Reveal>
                <span className="eyebrow">Payment & contact</span>
                <h2 className="section-title" style={{ color: "var(--text)" }}>
                  Bank details for registration.
                </h2>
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
                  <a href={REG_LINK} className="btn btn--solid" target="_blank" rel="noreferrer">
                    Register for KNOWCON-2027 →
                  </a>
                </div>
              </Reveal>
            </div>
          </section>
        </>
      )}

      {tab === "committees" && (
        <>
          <section className="section paper-bg">
            <div className="wrap" style={{ maxWidth: 880 }}>
              <Reveal>
                <span className="eyebrow">Organizing committee</span>
                <h2 className="section-title">Leading KNOWCON-2027.</h2>
              </Reveal>
              <Reveal>
                <div style={{ marginTop: 24 }}>
                  <RoleList items={ORGANIZING_COMMITTEE} />
                </div>
              </Reveal>
            </div>
          </section>

          <section className="section" style={{ background: "var(--ink)" }}>
            <div className="wrap" style={{ maxWidth: 880 }}>
              <Reveal>
                <span className="eyebrow">KALA leadership</span>
                <h2 className="section-title" style={{ color: "var(--text)" }}>
                  Executive & governing council.
                </h2>
              </Reveal>
              <Reveal>
                <div className="notice" style={{ marginTop: 24 }}>
                  <span className="tag">KALA Executive Council</span>
                  <div style={{ marginTop: 14 }}>
                    <RoleList items={KALA_COUNCIL} />
                  </div>
                </div>
              </Reveal>
              <Reveal>
                <div className="notice" style={{ marginTop: 24 }}>
                  <span className="tag">Governing Council Members</span>
                  <div style={{ marginTop: 14 }}>
                    <NameGrid items={GOVERNING_COUNCIL} />
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="section paper-bg">
            <div className="wrap" style={{ maxWidth: 880 }}>
              <Reveal>
                <span className="eyebrow">Host chapter</span>
                <h2 className="section-title">KALA Belagavi District Chapter.</h2>
              </Reveal>
              <Reveal>
                <div style={{ marginTop: 24 }}>
                  <RoleList items={BELAGAVI_CHAPTER} />
                </div>
              </Reveal>
              <Reveal>
                <div className="notice" style={{ marginTop: 24 }}>
                  <span className="tag">KALA District Chapter Presidents</span>
                  <div style={{ marginTop: 14 }}>
                    <NameGrid items={DISTRICT_PRESIDENTS} />
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="section" style={{ background: "var(--ink)" }}>
            <div className="wrap">
              <Reveal>
                <span className="eyebrow">Advisory committees</span>
                <h2 className="section-title" style={{ color: "var(--text)" }}>
                  National & international advisors.
                </h2>
              </Reveal>
              <Reveal>
                <div className="notice" style={{ marginTop: 24 }}>
                  <span className="tag">National Advisory Committee</span>
                  <div style={{ marginTop: 14 }}>
                    <NameGrid items={NATIONAL_ADVISORY} />
                  </div>
                </div>
              </Reveal>
              <Reveal>
                <div className="notice" style={{ marginTop: 24 }}>
                  <span className="tag">International Advisory Committee</span>
                  <div style={{ marginTop: 14 }}>
                    <NameGrid items={INTERNATIONAL_ADVISORY} />
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </>
      )}
    </>
  );
}
