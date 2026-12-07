/* ------------------------------------------------------------------
   SE 441 Study Hub: the library.
   Everything the dashboard shows comes from this one file.
   Add, remove or reorder entries here and refresh the page.
   See GUIDE.md for copy-paste recipes.
------------------------------------------------------------------- */
window.LIBRARY = {
  site: {
    name: "SE 441 Study Hub",
    course: "Software Engineering Professional Ethics"
  },

  categories: [
    /* ---------------------------- SLIDES ---------------------------- */
    {
      id: "slides",
      title: "Slides",
      icon: "slides",
      blurb: "Interactive decks with animations, flows and quizzes.",
      items: [
        {
          title: "Final Master Deck",
          description: "Week 8–11 and the Digital Security Act 2018: computer crime, malware, hacking, piracy, open source, censorship, data protection, privacy, identity theft, CII, investigation, and model answers to the Fall 2025 and Spring 2024 finals.",
          href: "decks/final/",
          meta: "51 slides · Bangla × English · Past finals",
          tags: ["final", "week 8", "week 9", "week 10", "week 11", "DSA 2018", "past questions", "quiz"]
        },
        {
          title: "Ethics from Zero",
          description: "Ethics, professional ethics, the four frameworks, computer ethics, laws and a worked case study. Bangla explanations, English answers.",
          href: "decks/ethics/",
          meta: "32 slides · Bangla × English",
          tags: ["frameworks", "case study", "quiz"]
        },
        {
          title: "Midterm Master Deck",
          description: "Week 1–5 complete guide: direct questions for Week 1–2, in-depth scenario analysis for Week 3–5, 8 ACM/IEEE principles, liability types, conflict resolution, and exam checklists.",
          href: "decks/mid/",
          meta: "37 slides · Bangla × English · Scenarios",
          tags: ["midterm", "scenarios", "direct questions", "frameworks", "quiz"]
        }
      ]
    },

    /* ---------------------------- VIDEOS ---------------------------- */
    {
      id: "videos",
      title: "Videos",
      icon: "play",
      blurb: "Watch right here on the page. No tab switching.",
      items: [
        {
          title: "Engineering Ethics: Replacing Intuition with Frameworks",
          description: "Why intuitive moral hunches fail in engineering decisions, and how formal ethical frameworks provide systematic answers.",
          file: "files/videos/engineering-ethics-frameworks.mp4",
          channel: "Masterclass Video",
          tags: ["frameworks", "engineering ethics", "theory"]
        },
        {
          title: "Software Ethics Masterclass",
          description: "In-depth masterclass exploring professional codes of conduct, developer responsibilities, and ethical software development.",
          file: "files/videos/software-ethics-masterclass.mp4",
          channel: "Masterclass Video",
          tags: ["masterclass", "software ethics", "codes"]
        },
        {
          title: "Open Source vs. Closed Source Software",
          description: "Week 9 extra: how open-source and proprietary software differ, in a short explainer. Pair it with the open vs proprietary slide in the Final deck.",
          youtube: "https://www.youtube.com/watch?v=2q91vTvc7YE",
          channel: "LearnFree",
          tags: ["week 9", "open source", "final"]
        },
        {
          title: "Semester Ethics Course condensed into 22mins (Part 1 of 2)",
          description: "A whole semester of ethics theory in one sitting.",
          youtube: "https://www.youtube.com/watch?v=DLCUn6h7qRo",
          channel: "Jeffrey Kaplan",
          tags: ["theory", "overview"]
        },
        {
          title: "Semester Ethics Course condensed (Part 2 of 2)",
          description: "The second half. Watch it after Part 1.",
          youtube: "https://www.youtube.com/watch?v=dpmD6NuM_r0",
          channel: "Jeffrey Kaplan",
          tags: ["theory", "overview"]
        },
        {
          title: "Kant and the Categorical Imperative (Crash Course Philosophy #35)",
          description: "Deontology in plain language: duties, rules and why the outcome is not the whole story.",
          youtube: "https://www.youtube.com/watch?v=8bIys6JoEDw",
          channel: "CrashCourse",
          tags: ["frameworks", "deontology"]
        },
        {
          title: "Utilitarianism (Crash Course Philosophy #36)",
          description: "Judging actions by their consequences, and where that way of thinking gets difficult.",
          youtube: "https://www.youtube.com/watch?v=-a739VjqdSI",
          channel: "CrashCourse",
          tags: ["frameworks", "utilitarianism"]
        },
        {
          title: "Aristotle and Virtue Theory (Crash Course Philosophy #38)",
          description: "Virtue ethics: ask what a good person would do, not only which rule or outcome wins.",
          youtube: "https://www.youtube.com/watch?v=PrvtOWEXDIQ",
          channel: "CrashCourse",
          tags: ["frameworks", "virtue ethics"]
        },
        {
          title: "Justice, Episode 1: The Moral Side of Murder",
          description: "Michael Sandel's Harvard lecture opens with the trolley problem and puts the frameworks to work.",
          youtube: "https://www.youtube.com/watch?v=kBdfcR-8hEY",
          channel: "Harvard University",
          tags: ["frameworks", "trolley problem"]
        },
        {
          title: "Introduction to Computer Ethics",
          description: "A lecture-style start to the Week 2 topic: what computer ethics covers.",
          youtube: "https://www.youtube.com/watch?v=b6r9vfeOJ2U",
          channel: "ICT Lectures",
          tags: ["computer ethics", "week 2"]
        },
        {
          title: "Ethics and Professionalism in IT",
          description: "How ethics and professional conduct show up in an IT career.",
          youtube: "https://www.youtube.com/watch?v=Ld8zLzaLC64",
          channel: "Tech Gee",
          tags: ["professional ethics", "computer ethics"]
        },
        {
          title: "Software Engineering Ethics Explained: IEEE-CS / ACM Code",
          description: "A walk through the professional code that the course expects you to cite.",
          youtube: "https://www.youtube.com/watch?v=OgZq59CVjTA",
          channel: "The Programming Professor",
          tags: ["codes", "professional ethics"]
        },
        {
          title: "Case Study: Therac-25",
          description: "A software failure with fatal consequences, and what it teaches about responsibility.",
          youtube: "https://www.youtube.com/watch?v=3eu4Lz_2zzg",
          channel: "Introduction to Medical Software",
          tags: ["case study", "safety"]
        },
        {
          title: "Facebook's Cambridge Analytica data scandal, explained",
          description: "User data used in ways people never agreed to. Compare it with Nusrat's test-data case.",
          youtube: "https://www.youtube.com/watch?v=VDR8qGmyEQg",
          channel: "The Verge",
          tags: ["case study", "privacy"]
        },
        {
          title: "Is That Fair? Bias and AI",
          description: "How automated systems can treat people unequally, and why engineers are responsible.",
          youtube: "https://www.youtube.com/watch?v=4UNFi-EFWwA",
          channel: "McCombs School of Business",
          tags: ["AI", "fairness"]
        }
      ]
    },

    /* ----------------------------- NOTES ---------------------------- */
    {
      id: "notes",
      title: "Notes",
      icon: "notes",
      blurb: "Written lesson notes. Read in the page or download.",
      items: [
        {
          title: "Week 1 · Lesson 1: Ethics, Professional Ethics and Frameworks",
          description: "Definitions, ethics vs professional ethics, deontology, utilitarianism, virtue and rights-based ethics.",
          file: "files/notes/week-1-lesson-1-intro-to-ethics.pdf",
          pages: 7,
          tags: ["week 1", "frameworks"]
        },
        {
          title: "Week 2 · Lesson 1a: Introduction to Computer Ethics",
          description: "Moor's definition, why computer ethics matters, core issues, laws and the ACM / IEEE codes.",
          file: "files/notes/week-2-lesson-1a-computer-ethics.pdf",
          pages: 3,
          tags: ["week 2", "computer ethics"]
        },
        {
          title: "Week 2 · Lesson 1b: Computer Ethics in depth",
          description: "Scope, history, relevance, and how each ethical theory applies to computing.",
          file: "files/notes/week-2-lesson-1b-computer-ethics.pdf",
          pages: 10,
          tags: ["week 2", "history"]
        },
        {
          title: "Week 2 · Lesson 2: Computer, Professional and General Ethics",
          description: "How the three kinds of ethics overlap, with scenarios on piracy, biased AI and breach cover-ups.",
          file: "files/notes/week-2-lesson-2-similarities.pdf",
          pages: 4,
          tags: ["week 2", "scenarios"]
        },
        {
          title: "Week 3 · Lesson 1: Technical & Professional Ethics, Social Implications",
          description: "Impact on society, core principles (integrity, confidentiality, fairness), and scenario analysis on healthcare privacy and biased algorithms.",
          file: "files/notes/week-3-lesson-1-social-context.pdf",
          pages: 4,
          tags: ["week 3", "social context", "principles"]
        },
        {
          title: "Week 3 · Lesson 2: Social Implications of Networked Communications",
          description: "Privacy vs surveillance, digital identity, misinformation vs disinformation, cyberbullying, work-life balance, and digital divide.",
          file: "files/notes/week-3-lesson-2-networked-communications.pdf",
          pages: 4,
          tags: ["week 3", "privacy", "surveillance"]
        },
        {
          title: "Week 4 · Lesson 1: Professional Responsibility and Liability",
          description: "5 dimensions of responsibility, 4 types of liability (contractual, tort, product, criminal), and the Therac-25 & Boeing case studies.",
          file: "files/notes/week-4-lesson-1-responsibility-and-liability.pdf",
          pages: 4,
          tags: ["week 4", "responsibility", "liability"]
        },
        {
          title: "Week 4 · Lesson 2: Workplace Conduct, Colleagues & Conflict Resolution",
          description: "Ethical conduct toward colleagues, 4-step conflict resolution protocol, and handling credit stealing and negligence.",
          file: "files/notes/week-4-lesson-2-colleagues-and-workplace.pdf",
          pages: 6,
          tags: ["week 4", "colleagues", "conflict resolution"]
        },
        {
          title: "Week 5 · Lesson 1: Components of Professional Ethics & Core Principles",
          description: "Personal, organizational and societal ethics, Volkswagen emissions scandal, AI hiring bias, and whistleblowing.",
          file: "files/notes/week-5-lesson-1-components-and-principles.pdf",
          pages: 4,
          tags: ["week 5", "components", "principles"]
        },
        {
          title: "Week 5 · Lesson 2: Code of Ethics, 8 Principles & Do's and Don'ts",
          description: "ACM/IEEE-CS Joint Code eight principles, priority of public interest, guidelines in business, and computing do's and don'ts.",
          file: "files/notes/week-5-lesson-2-code-of-ethics.pdf",
          pages: 4,
          tags: ["week 5", "code of ethics", "ACM-IEEE"]
        },
        {
          title: "Week 8 · Lesson 1: Computer Crime, Types and Prevention",
          description: "Target, tool or incidental; five characteristics; nine types of cybercrime; ethical and legal implications; technical, organisational and human prevention; WannaCry, Cambridge Analytica and the Bangladesh Bank heist.",
          file: "files/notes/week-8-lesson-1-computer-crime.pdf",
          pages: 4,
          tags: ["week 8", "computer crime", "prevention"]
        },
        {
          title: "Week 8 · Lesson 2: Piracy, Viruses, Hacking and Cybercrime in Bangladesh",
          description: "Five types of software piracy, common cyber crimes in Bangladesh (MFS fraud, NID misuse), malware types, white vs black hat, phishing, brute force, social engineering, SQL injection, XSS and DDoS.",
          file: "files/notes/week-8-lesson-2-piracy-malware-hacking.pdf",
          pages: 7,
          tags: ["week 8", "piracy", "malware", "hacking"]
        },
        {
          title: "Week 9 · Lesson 1: The Open Source Movement",
          description: "See, use, change, share; open-source web stacks, languages, databases and operating systems; challenges such as support, forking, Heartbleed and sustainability.",
          file: "files/notes/week-9-lesson-1-open-source-movement.pdf",
          pages: 7,
          tags: ["week 9", "open source"]
        },
        {
          title: "Week 9 · Lesson 2: Open-Source Applications and Internet Censorship",
          description: "Why open source matters, Linux, Firefox, VLC, WordPress; reasons and methods of internet censorship; how VPNs and Tor get around it.",
          file: "files/notes/week-9-lesson-2-open-source-and-censorship.pdf",
          pages: 5,
          tags: ["week 9", "open source", "censorship"]
        },
        {
          title: "Week 10 · Lesson 1: Censorship, Data Protection and Information Privacy",
          description: "State, platform and self-censorship; political, security and moral motivations; blocking and takedowns; personal data, six principles, privacy threats and data rights, all with scenarios.",
          file: "files/notes/week-10-lesson-1-censorship-and-data-protection.pdf",
          pages: 7,
          tags: ["week 10", "censorship", "data protection"]
        },
        {
          title: "Week 10 · Lesson 2: Censorship and the Internet; Data Protection Issues",
          description: "Technical and non-technical censorship methods including DPI, PII, seven data protection principles, privacy threats, and five discussion scenarios.",
          file: "files/notes/week-10-lesson-2-internet-censorship-and-privacy.pdf",
          pages: 4,
          tags: ["week 10", "censorship", "privacy", "scenarios"]
        },
        {
          title: "Week 11 · Lesson 1: Privacy, Identity Theft, CII, Investigation and Trial",
          description: "Four types of privacy, four types of identity theft, data protection mechanisms, Critical Information Infrastructure, and the five stages from complaint to Cyber Tribunal.",
          file: "files/notes/week-11-lesson-1-privacy-identity-cii-investigation.pdf",
          pages: 5,
          tags: ["week 11", "privacy", "identity theft", "CII"]
        },
        {
          title: "Week 11 · Lesson 2: Censorship and the Legal Landscape in Bangladesh",
          description: "BTRC blocking, DSA takedowns and self-censorship in Bangladesh; ICT Act 2006, DSA 2018, RTI Act 2009, Telecom Act 2001; GDPR vs Bangladesh; recommendations.",
          file: "files/notes/week-11-lesson-2-censorship-law-bangladesh.pdf",
          pages: 6,
          tags: ["week 11", "censorship", "bangladesh", "law"]
        },
        {
          title: "Digital Security Act 2018 · Key Sections",
          description: "Sections 8, 21, 25, 28, 29, 31, 32, 43 and more, with punishments. Some section numbers differ from the official English text; the Final deck lists the differences.",
          file: "files/notes/dsa-2018-key-sections.pdf",
          pages: 3,
          tags: ["DSA 2018", "law", "final"]
        },
        {
          title: "Digital Security Act 2018 · Sample Questions and Answers",
          description: "A scenario about an engineer who publishes a government portal's vulnerabilities: liability for access, CII, whistleblower safeguards and proportionality of arrest.",
          file: "files/notes/dsa-2018-sample-qa.pdf",
          pages: 4,
          tags: ["DSA 2018", "scenarios", "final"]
        }
      ]
    },

    /* --------------------------- SIR'S SLIDES ----------------------- */
    {
      id: "sirs",
      title: "Sir's Slides",
      icon: "present",
      blurb: "The lecturer's own slides, as presented in class.",
      items: [
        {
          title: "Week 1 · Lecture slides",
          description: "Trolley problem, the server-room dilemmas, law vs ethics, why software needs ethics, and the core frameworks.",
          file: "files/sirs-slides/week-1-lesson-1-lecture-slides.pdf",
          pages: 15,
          tags: ["week 1", "lecture"]
        }
      ]
    },

    /* ----------------------------- PRACTICE ------------------------- */
    {
      id: "practice",
      title: "Practice & Review",
      icon: "quiz",
      blurb: "Review class notes, exam patterns and syllabi.",
      items: [
        {
          title: "Midterm Review Syllabus & Exam Patterns",
          description: "Handwritten notes and breakdown from the Oct 29 review class: direct questions breakdown for Week 1-2 and scenario patterns for Week 3-5.",
          file: "files/syllabus/mid-syllabus.txt",
          meta: "Review Guide",
          tags: ["syllabus", "midterm", "patterns"]
        }
      ]
    },

    /* --------------------------- PAST QUESTIONS --------------------- */
    {
      id: "past",
      title: "Past Questions",
      icon: "paper",
      blurb: "Previous final papers. Model answers are in the Final Master Deck.",
      items: [
        {
          title: "SE441 Final Papers: Fall 2025 and Spring 2024",
          description: "Fall 2025: workplace monitoring, protest censorship, DSA ss.25, 31 and 43. Spring 2024: IP, open vs proprietary, censorship, phishing/Trojan/cyber terrorism, DSA, identity theft, Copyright Act 2023.",
          file: "files/past/final-previous-questions-fall25-spring24.pdf",
          pages: 3,
          tags: ["final", "past questions", "DSA 2018"]
        }
      ]
    },

    /* ---------------------------- EXTRA READING --------------------- */
    {
      id: "reading",
      title: "Extra Reading",
      icon: "ext",
      blurb: "Outside articles that add to the lecture notes. They open in a new tab.",
      items: [
        {
          title: "What is Cyber Crime? Types, Examples, and Prevention",
          description: "Week 8 extra: who cybercriminals are, the main types of cybercrime, real cases such as Stuxnet, Marriott and RockYou, and prevention tips.",
          href: "https://cybertalents.com/blog/what-is-cyber-crime-types-examples-and-prevention",
          meta: "CyberTalents · Article",
          tags: ["week 8", "computer crime"]
        },
        {
          title: "10 Common Types of Cyberattacks and How to Prevent Them",
          description: "Week 8 extra: malware, phishing, spoofing, backdoor Trojans, ransomware, password and IoT attacks, cryptojacking, drive-by downloads and DoS.",
          href: "https://www.coursera.org/articles/types-of-cyber-attacks",
          meta: "Coursera · Article",
          tags: ["week 8", "cyber attacks"]
        }
      ]
    }
  ]
};
