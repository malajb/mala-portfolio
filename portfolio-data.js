/**
 * Central Portfolio Data Configuration for Mrs. Mala J B
 * -------------------------------------------------------------------------
 * Edit this file to update biography, selected research/projects, skills,
 * publications, career timeline, qualifications, and contact details.
 * No HTML editing is required for routine content updates.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Mrs. Mala J B",
    role: "Assistant Professor · Department of Information Technology",
    institution: "Government Engineering College Barton Hill",
    location: "Thiruvananthapuram, Kerala",
    email: "mala.jb@gecbh.ac.in",
    officeAddress:
      "Department of Information Technology, Government Engineering College Barton Hill, Thiruvananthapuram, Kerala - 695035",
    headline:
      "Guiding students through clear coding, NLP, and speech intelligence.",
    valueProposition:
      "Assistant Professor in Information Technology at GEC Barton Hill with 21 years across research (CDAC), software engineering (TATA Elxsi), and university teaching—helping students connect foundational code with language and speech AI.",
    portraitImage: "assets/portrait.jpg",
  },

  selectedWork: [
    {
      id: "diarization-conformer",
      domain: "Speech & Signal Processing · SCIE & EUSIPCO",
      year: "2025–2027",
      title: "Conformer-Based Speaker Diarization Frameworks",
      venue:
        "Circuits, Systems, and Signal Processing (SCIE, IF 2–2.5) & 33rd European Signal Processing Conference (EUSIPCO)",
      problem:
        "Determining 'who spoke when' in multi-speaker audio remains sensitive to clustering errors and boundary inaccuracies across diverse acoustic conditions.",
      approach:
        "Explored both supervised and self-supervised Conformer architectures paired with hybrid clustering and centroid distance metric-driven post-processing.",
      contribution:
        "Authored and investigated Conformer-based diarization pipelines and post-processing refinement strategies tailored for lower error rates.",
      outcome:
        "Published in Circuits, Systems, and Signal Processing (SCIE) and accepted/presented at EUSIPCO while serving at GEC Barton Hill.",
      visualLabel: "Placeholder diagram — replace with system architecture figure from paper",
      visualNodes: ["Raw Audio", "Conformer Encoder", "Hybrid / Centroid Post-Processing", "Speaker Segments"],
    },
    {
      id: "electra-sentiment",
      domain: "Natural Language Processing · Transformer Models",
      year: "2022–2023",
      title: "ELECTRA-Based Language Model for Sentiment Analysis",
      venue:
        "International Conference on Intelligent Systems for Communication, IoT and Security (ICISCoIS)",
      problem:
        "Standard sentiment classifiers often miss subtle contextual cues in natural text or require heavy compute during pre-training.",
      approach:
        "Evaluated the efficacy of ELECTRA (Efficiently Learning an Encoder that Classifies Token Replacements Accurately) for sentiment classification tasks.",
      contribution:
        "Designed the experimental study evaluating ELECTRA representations on sentiment analysis and analyzed classification behavior.",
      outcome:
        "Published at ICISCoIS (2022–2023), forming a practical NLP reference for student language-modeling projects.",
      visualLabel: "Placeholder diagram — replace with model evaluation chart or screenshot",
      visualNodes: ["Input Text", "Tokenization", "ELECTRA Encoder", "Sentiment Output"],
    },
    {
      id: "music-mood-attention",
      domain: "Multimodal AI · Attention Architecture",
      year: "2023–2024",
      title: "Automatic Music Mood Classification via Multi-Modal Attention",
      venue: "Engineering Applications of Artificial Intelligence (SCIE, IF > 2.5)",
      problem:
        "Single-modality features rarely capture emotional nuance in music, where acoustic structure and complementary modalities interact.",
      approach:
        "Applied a multi-modal attention framework to weigh complementary cues jointly when classifying musical mood.",
      contribution:
        "Contributed to the multi-modal attention modeling and experimental evaluation reported in the SCIE journal article.",
      outcome:
        "Published in Engineering Applications of Artificial Intelligence (SCIE, Impact Factor > 2.5).",
      visualLabel: "Placeholder diagram — replace with attention-map visualization",
      visualNodes: ["Audio Cues", "Complementary Modalities", "Attention Fusion", "Mood Class"],
    },
    {
      id: "xvector-bilstm",
      domain: "Speech Processing · Sequence Modeling",
      year: "2024–2025",
      title: "X-Vector Speaker Diarization with Bi-LSTM & Interim Voting",
      venue: "International Conference on Text, Speech, and Dialogue (TSD)",
      problem:
        "Frame-level speaker predictions can flicker across transitions when post-processing ignores sequential context.",
      approach:
        "Combined X-vector speaker embeddings with Bidirectional LSTM modeling and interim voting-driven post-processing.",
      contribution:
        "Investigated sequence-aware post-processing to stabilize diarization decisions over continuous speech streams.",
      outcome:
        "Published at the International Conference on Text, Speech, and Dialogue (2024–2025).",
      visualLabel: "Placeholder diagram — replace with Bi-LSTM & voting pipeline figure",
      visualNodes: ["X-Vector Embeddings", "Bi-LSTM Sequence", "Interim Voting", "Refined Labels"],
    },
  ],

  about: {
    heading: "Teaching rooted in research rigor, industry discipline, and curiosity.",
    intro:
      "My path into education spans three worlds: early systems research as a Junior Research Fellow at CDAC Trivandrum, production software development and testing leadership at TATA Elxsi, and over a decade of engineering instruction—now as a permanent Assistant Professor in IT at GEC Barton Hill.",
    workingStyle:
      "In the classroom, I favor clarity over jargon. Before writing complex code or neural pipelines, students trace inputs, transformations, and failure cases on paper so every line of code has a clear reason to exist.",
    currentlyExploring:
      "Currently investigating self-supervised speech representation, Conformer diarization post-processing, and practical student mentorship through the Institution Innovation Council (IIC) and Cyber Security Cell at GEC Barton Hill.",
  },

  skillGroups: [
    {
      category: "Coding & Software Engineering",
      summary: "Structured programming, modular design, and testing practices shaped by industry project leadership.",
      items: [
        "Python for Data & Text Processing",
        "Algorithmic Problem Decomposition",
        "Software Systems Design",
        "Development & Systematic Testing",
        "Debugging & Code Review",
      ],
    },
    {
      category: "Natural Language Processing",
      summary: "From classical text preprocessing to transformer-based representation and sentiment analysis.",
      items: [
        "Text Tokenization & Normalization",
        "Stop-Word & N-Gram Pipelines",
        "ELECTRA Language Models",
        "Sentiment Analysis",
        "Sequence Modeling (Bi-LSTM)",
      ],
    },
    {
      category: "Speech & Multimodal AI",
      summary: "Active research across speaker diarization, representation learning, and attention fusion.",
      items: [
        "Speaker Diarization",
        "Conformer Architectures",
        "X-Vector Embeddings",
        "Hybrid & Centroid Clustering",
        "Multi-Modal Attention Frameworks",
      ],
    },
    {
      category: "Academic Leadership & Mentorship",
      summary: "Supporting undergraduate and postgraduate learners beyond coursework.",
      items: [
        "B.Tech & M.Tech Project Guidance",
        "Research Paper Mentoring",
        "Institution Innovation Council (IIC)",
        "Cyber Security Cell Coordination",
        "Outcome-Oriented Lab Instruction",
      ],
    },
  ],

  codingLessons: {
    logic: {
      tabId: "tab-logic",
      label: "Module A · Foundations",
      title: "Break every problem into three honest questions",
      desc: "Students often hesitate when facing a blank editor. We always start by writing down: What enters the program? What transforms in the middle? What should come out?",
      points: [
        "Draft plain-English steps before choosing syntax",
        "Verify behavior on one small input first",
        "Name variables after domain concepts, not single letters",
      ],
      file: "lesson_01_clarity.py",
      code: `# Input: a student study sentence
# Process: split and count words clearly
# Output: word count summary

note = "Clear code starts with clear thinking"
words = note.split()
print(f"Words explored: {len(words)}")`,
      tipPrefix: "Teaching Note:",
      tipBody: "If you can explain each line aloud in plain English, your logic is ready to scale.",
    },
    text: {
      tabId: "tab-text",
      label: "Module B · Preparing Language",
      title: "Normalize text carefully before feeding a language model",
      desc: "Whether building a lightweight NLP pipeline or fine-tuning ELECTRA, consistent tokenization and cleaning prevent subtle downstream bugs.",
      points: [
        "Lowercase consistently when case isn't informative",
        "Separate punctuation instead of dropping words by accident",
        "Inspect intermediate token lists on sample sentences",
      ],
      file: "lesson_02_text_prep.py",
      code: `STOP_WORDS = {"the", "a", "is", "to", "in", "of"}

def extract_concepts(text):
    cleaned = text.lower().strip(".,!?")
    return [w for w in cleaned.split() if w not in STOP_WORDS]

print(extract_concepts("The clarity of NLP in class!"))`,
      tipPrefix: "Teaching Note:",
      tipBody: "Always inspect raw tokens before modeling—most NLP surprises live in preprocessing.",
    },
    debug: {
      tabId: "tab-debug",
      label: "Module C · Engineering & Testing",
      title: "Treat error traces and edge cases as design feedback",
      desc: "Years of leading development and testing at TATA Elxsi reinforced one habit for students: test boundary cases (empty lists, missing inputs) early.",
      points: [
        "Read the exact line and exception message first",
        "Guard against empty or unexpected inputs explicitly",
        "Change one assumption at a time and re-test",
      ],
      file: "lesson_03_edge_cases.py",
      code: `def average_score(scores):
    if not scores:
        return 0.0  # Explicit guard for empty input
    return sum(scores) / len(scores)

print(average_score([88, 92, 95]))`,
      tipPrefix: "Teaching Note:",
      tipBody: "Defensive edge-case checks turn fragile homework scripts into reliable engineering.",
    },
  },

  publications: [
    {
      title:
        "Improving Error Rate of Supervised Speaker Diarization Using Conformer and Centroid Distance Metric Driven Post-Processing",
      venue: "Circuits, Systems, and Signal Processing",
      categoryLabel: "SCIE Journal · Impact Factor 2–2.5",
      filterTags: ["journal", "speech"],
      year: "2026–2027",
      affiliationNote: "GEC Barton Hill",
    },
    {
      title:
        "Enhanced Self-Supervised Speaker Diarization Framework With Conformer And Hybrid Clustering",
      venue: "33rd European Signal Processing Conference (EUSIPCO)",
      categoryLabel: "International Conference",
      filterTags: ["conference", "speech"],
      year: "2025–2026",
      affiliationNote: "GEC Barton Hill",
    },
    {
      title:
        "X-vector-based Speaker Diarization Using Bi-LSTM and Interim Voting-driven Post-processing",
      venue: "International Conference on Text, Speech, and Dialogue",
      categoryLabel: "International Conference",
      filterTags: ["conference", "speech"],
      year: "2024–2025",
      affiliationNote: "Prior to current college",
    },
    {
      title:
        "Automatic Music Mood Classification Using Multi-Modal Attention Framework",
      venue: "Engineering Applications of Artificial Intelligence",
      categoryLabel: "SCIE Journal · Impact Factor > 2.5",
      filterTags: ["journal", "nlp-audio"],
      year: "2023–2024",
      affiliationNote: "Prior to current college",
    },
    {
      title: "Efficacy of ELECTRA-based Language Model in Sentiment Analysis",
      venue:
        "International Conference on Intelligent Systems for Communication, IoT and Security (ICISCoIS)",
      categoryLabel: "International Conference",
      filterTags: ["conference", "nlp-audio"],
      year: "2022–2023",
      affiliationNote: "Prior to current college",
    },
  ],

  experience: [
    {
      period: "Jul 2025 – Present",
      role: "Assistant Professor · Dept. of Information Technology",
      organization: "Government Engineering College Barton Hill, Thiruvananthapuram (Permanent)",
      current: true,
    },
    {
      period: "Jul 2009 – Feb 2013",
      role: "Assistant Professor · Teaching",
      organization: "TKM Institute of Technology, Kollam",
      current: false,
    },
    {
      period: "Feb 2007 – Jun 2009",
      role: "Senior Engineer · Project Lead (Development / Testing)",
      organization: "TATA Elxsi Ltd, Technopark Campus, Trivandrum",
      current: false,
    },
    {
      period: "Nov 2005 – Feb 2007",
      role: "Junior Research Fellow (JRF) · Research",
      organization: "Center for Development of Advanced Computing (CDAC), Trivandrum",
      current: false,
    },
  ],

  education: [
    {
      year: "2018",
      degree: "M.Tech. (Engg / Sciences) — Computer Science and Engineering",
      institution: "NIT Tiruchirappalli",
      highlight: true,
    },
    {
      year: "2009",
      degree: "MS (Engg / Sciences) — Software Systems",
      institution: "BITS, Pilani",
      highlight: false,
    },
    {
      year: "2005",
      degree: "B.Tech — Information Technology",
      institution: "Cochin University of Science and Technology (CUSAT)",
      highlight: false,
    },
  ],

  responsibilities: [
    {
      period: "2026–2027 · Current Charge",
      role: "Vice President — Institution Innovation Council (IIC)",
      institution: "GEC Barton Hill",
    },
    {
      period: "2026–2027 · Current Charge",
      role: "In-Charge — Cyber Security Cell",
      institution: "GEC Barton Hill",
    },
  ],
};
