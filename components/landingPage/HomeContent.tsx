// Homepage body content (below the hero). Server component: all copy is
// rendered as static HTML.

const CONTACT_URL = "https://clickmastersartificialintelligencecompany.com/contact";
const EMAIL = "hello@clickmastersartificialintelligencecompany.com";

type Service = {
  title: string;
  href: string;
  intro: string;
  listIntro: string;
  items: string[];
  outro: string;
};

const SERVICES: Service[] = [
  {
    title: "Custom AI Software Development",
    href: "https://clickmastersartificialintelligencecompany.com/custom-ai-development",
    intro:
      "We build AI-powered software around your business requirements instead of forcing your processes into a standard product. Each solution is planned around its users, data, features, and technical environment.",
    listIntro: "Our custom AI development work can include:",
    items: [
      "Business-specific AI applications and platforms",
      "Intelligent tools for internal teams and customers",
      "AI-powered search, analysis, and decision-support features",
      "Custom workflows that use AI to process information",
      "Integration with existing business applications and services",
    ],
    outro: "The result is software designed for the way your organization works.",
  },
  {
    title: "Generative AI and LLM Application Development",
    href: "https://clickmastersartificialintelligencecompany.com/generative-ai-development",
    intro:
      "Generative AI applications use large language models (LLMs) to understand prompts, work with information, and generate responses or content. We develop applications that connect these capabilities to real business tasks.",
    listIntro: "Our work can include:",
    items: [
      "Custom LLM-powered applications",
      "AI assistants and conversational interfaces",
      "Document analysis and information extraction",
      "Generative AI features for web and mobile products",
      "Integration with suitable foundation models",
    ],
    outro:
      "We consider the intended use, available data, response quality, and integration requirements when planning an LLM application.",
  },
  {
    title: "Retrieval-Augmented Generation (RAG) Development",
    href: "https://clickmastersartificialintelligencecompany.com/rag-development-services",
    intro:
      "RAG systems connect large language models to selected information sources. They retrieve relevant information before generating a response, helping an application answer questions using business documents and knowledge.",
    listIntro: "A custom RAG solution can include:",
    items: [
      "Document and knowledge-base processing",
      "Data preparation and information retrieval",
      "Semantic search and vector-based retrieval",
      "LLM integration for grounded responses",
      "Access to relevant business information through an AI interface",
    ],
    outro:
      "RAG can be useful for internal knowledge assistants, document search, and customer-facing information systems. Its reliability depends on source quality, retrieval performance, and proper testing.",
  },
  {
    title: "AI Agent Development",
    href: "https://clickmastersartificialintelligencecompany.com/ai-agent-development-company",
    intro:
      "AI agents can use AI models and connected tools to carry out defined tasks. We develop agent-based systems for workflows that require more than a single question-and-answer interaction.",
    listIntro: "Our AI agent development work can include:",
    items: [
      "Custom AI agents for specific business tasks",
      "Workflow-based task execution",
      "Connections to APIs and business applications",
      "Multi-step processes involving different tools",
      "Human review where decisions or actions need approval",
    ],
    outro:
      "The scope of an agent should reflect the risk of the task. Sensitive or high-impact actions may require human approval and clear operating limits.",
  },
  {
    title: "Machine Learning Development",
    href: "https://clickmastersartificialintelligencecompany.com/machine-learning-model-development",
    intro:
      "Machine learning systems identify patterns in data and use them to make predictions or classifications. We develop custom ML solutions for businesses with a defined use case and suitable data.",
    listIntro: "Our work can include:",
    items: [
      "Custom machine learning models",
      "Predictive analytics and forecasting",
      "Classification and pattern recognition",
      "Data analysis and model development",
      "Model testing and performance evaluation",
    ],
    outro:
      "The model and approach depend on the problem, data quality, and expected result. Not every business problem requires machine learning.",
  },
  {
    title: "Computer Vision Development",
    href: "https://clickmastersartificialintelligencecompany.com/computer-vision-development",
    intro:
      "Computer vision enables software to analyze images and video. We develop computer vision applications for use cases where visual information needs to be detected, classified, or interpreted.",
    listIntro: "Capabilities can include:",
    items: [
      "Image recognition and classification",
      "Visual data analysis",
      "Object and pattern detection",
      "Image and video processing",
      "Computer vision features within custom applications",
    ],
    outro:
      "The right approach depends on the available visual data, required accuracy, and operating environment.",
  },
  {
    title: "AI Chatbot and Conversational AI Development",
    href: "https://clickmastersartificialintelligencecompany.com/ai-chatbot-development",
    intro:
      "AI chatbots allow customers or employees to interact with software through natural language. We build conversational applications around the information, tasks, and support needs of your business.",
    listIntro: "A chatbot project can include:",
    items: [
      "AI-powered customer support assistants",
      "Internal knowledge and employee assistants",
      "LLM-based conversational interfaces",
      "Connections to approved information sources",
      "Integration with relevant business systems",
    ],
    outro:
      "We plan chatbot behavior around the questions it should handle, the information it can access, and the situations that require a human response.",
  },
  {
    title: "AI Integration and Workflow Automation",
    href: "https://clickmastersartificialintelligencecompany.com/ai-automation-services",
    intro:
      "AI creates more value when it works with the systems and processes a business already uses. We develop integrations and automation features that connect AI capabilities to existing software.",
    listIntro: "This work can include:",
    items: [
      "API-based integrations",
      "Connections to business applications and data sources",
      "AI-assisted workflow automation",
      "Automated information processing",
      "Integration of AI features into web and mobile applications",
    ],
    outro:
      "The aim is to reduce unnecessary manual work while keeping business processes understandable and manageable.",
  },
];

const WHY: { title: string; body: string }[] = [
  {
    title: "Solutions Based on Your Business Requirements",
    body: "We begin by assessing the business problem, available data, existing systems, and desired outcomes. This helps define whether AI is suitable for the task and what the solution needs to include before development begins.",
  },
  {
    title: "Product Design and Engineering Together",
    body: "ClickMasters brings engineers, designers, and product thinkers together. Product requirements, user journeys, interfaces, and technical architecture are considered as part of the same development process.",
  },
  {
    title: "Clear Project Scope and Milestones",
    body: "We use fixed-price milestone contracts for scoped projects. Deliverables and project expectations are agreed upon as part of the engagement, giving you a clearer view of what the project includes and how the work is organized.",
  },
  {
    title: "Transparent Starting Price",
    body: "Starting prices are published openly. The final estimate depends on the solution, data, integrations, features, and project scope.",
  },
  {
    title: "Clear Intellectual Property Arrangements",
    body: "Ownership of custom-developed deliverables is addressed in the project agreement. The agreement can define the transfer of intellectual property for the work created specifically for your project. Third-party models, APIs, libraries, and open-source components remain subject to their own licenses.",
  },
  {
    title: "A Focus on Practical Delivery",
    body: "An AI demonstration is not the same as a working business system. We test functionality and evaluate AI features against suitable test cases, while considering the integrations and deployment requirements of the intended application.",
  },
];

const PROCESS: { title: string; body: string }[] = [
  {
    title: "Discovery",
    body: "We discuss your business goals, users, current challenges, and desired outcomes. This helps identify the problem the AI solution needs to address.",
  },
  {
    title: "Research",
    body: "We review the requirements, available information, existing systems and relevant constraints. This helps identify technical considerations and possible risks.",
  },
  {
    title: "Strategy",
    body: "We define the project priorities, key features, and success measures. We also establish a practical development roadmap.",
  },
  {
    title: "Architecture",
    body: "We plan the system structure, data flow, infrastructure, and required integrations. The architecture is based on the project scope and technical needs.",
  },
  {
    title: "UX/UI Design",
    body: "We plan user journeys and design the interfaces people will use to interact with the product. The goal is to make the application clear and usable.",
  },
  {
    title: "Development",
    body: "Our engineers build the agreed features, AI components, and software integrations. Development follows the approved scope and project milestones.",
  },
  {
    title: "Quality Assurance",
    body: "We test the application to check its functionality, usability, and performance against the agreed requirements. AI features also need evaluation against suitable test cases.",
  },
  {
    title: "Security Testing",
    body: "We review relevant security requirements, access controls, and potential vulnerabilities as part of the project testing process.",
  },
  {
    title: "Launch",
    body: "We prepare the application for deployment and check that the required components are working in the intended environment.",
  },
  {
    title: "Scale and Support",
    body: "After launch, the product may need maintenance, improvements, and further development. Ongoing support and future work can be discussed and defined according to your requirements.",
  },
];

const CASE_STUDIES: { title: string; challenge: string; solution: string; outcome: string }[] = [
  {
    title: "Demand Forecasting for a National Retailer's Midwest Distribution Centre",
    challenge:
      "Improve inventory planning and reduce stockout risk across a retailer's Midwest distribution operation.",
    solution: "A demand forecasting model to reduce safety stock and improve inventory planning.",
    outcome:
      "A demand forecasting model reduced safety stock by 12% on $40M of Midwest inventory, releasing $4.8M in working capital. Stockout reduction saved 3% of Midwest revenue, equal to $900K on a $30M regional segment. Development cost: $65,000.",
  },
  {
    title: "Recommendation Engine for a B2B Distributor",
    challenge: "Increase cross-selling of related products to existing accounts.",
    solution: "A recommendation engine that cross-sells related SKUs.",
    outcome:
      "Average order value increased by 8% on $200M annual revenue, equal to a $16M revenue increase. Year 1 development cost: $55,000. Payback: under 1 month.",
  },
  {
    title: "Computer Vision Defect Detection for a Manufacturing Client",
    challenge:
      "A manufacturing client's existing labeled image dataset used inconsistent defect categories, limiting the quality of its computer vision defect detection model.",
    solution:
      "ClickMasters re-labeled roughly 8,000 images using a clearly defined defect taxonomy developed with the client's quality engineers. Ambiguous cases used multi-annotator consensus.",
    outcome:
      "Inter-annotator agreement improved substantially, and the model achieved meaningfully better defect detection accuracy.",
  },
  {
    title: "AI Opportunity Assessment for a Mid-Market Manufacturer",
    challenge:
      "A mid-market manufacturer needed to decide which AI use case should be prioritized, including predictive maintenance, quality inspection computer vision, and demand forecasting.",
    solution:
      "ClickMasters completed a 3-week opportunity assessment involving stakeholder interviews, a data readiness audit, and a recommendation prioritizing predictive maintenance as the first initiative.",
    outcome:
      "The 3-week AI opportunity assessment cost $9,500. This was a separate assessment engagement, not a development project. ClickMasters AI development projects start at $20,000. The assessment directly shaped a subsequent $65,000 development project.",
  },
];

type Faq = { q: string; a: string[]; list?: string[]; after?: string };

const FAQS: Faq[] = [
  {
    q: "What does an artificial intelligence development company do?",
    a: [
      "An AI development company designs, builds, and integrates software that uses artificial intelligence to solve business problems. This can include custom AI applications, chatbots, AI agents, machine learning models, RAG systems, and generative AI products.",
    ],
  },
  {
    q: "How much does custom AI development cost?",
    a: [
      "ClickMasters AI development projects start at $20,000. The total cost depends on the features, data preparation, model requirements, integrations, complexity and project scope. A defined proposal can be prepared after understanding your requirements.",
    ],
  },
  {
    q: "How long does it take to develop an AI solution?",
    a: [
      "The timeline depends on what you need to build. A focused AI feature will have different requirements from a complete AI application or enterprise platform. The expected timeline is established after reviewing the scope, data, integrations, and delivery milestones.",
    ],
  },
  {
    q: "Can you build an AI solution around our existing business processes?",
    a: [
      "Yes. As a custom AI development company, we design custom AI software around your workflows, users, and technical environment. The discovery stage helps identify which processes are suitable for AI and how the solution should fit into your existing operations.",
    ],
  },
  {
    q: "What technologies and AI models can be used?",
    a: [
      "The technologies depend on the application and its requirements. ClickMasters' published technical pages name the following options:",
    ],
    list: [
      "AI model services: OpenAI, Anthropic, Google",
      "API development: FastAPI",
      "ML and NLP models: BERT, RoBERTa",
    ],
    after: "The appropriate tools are selected according to the project requirements.",
  },
  {
    q: "Can you connect an AI application to our existing software?",
    a: [
      "Yes. AI applications can be connected to suitable business systems through APIs and other integration methods. The available options depend on your existing software, access permissions, data formats, and technical requirements.",
    ],
  },
  {
    q: "How do you protect business data in an AI project?",
    a: [
      "Data protection requirements should be identified before development. This includes understanding what information the system uses, who can access it, how it moves between systems, and which third-party services are involved. Specific security and privacy controls depend on the project and applicable requirements.",
    ],
  },
  {
    q: "Will we own the AI software developed for our business?",
    a: [
      "Intellectual property arrangements are defined in the project contract. Custom-developed deliverables can be transferred under the agreed terms. Third-party models, APIs, libraries, and open-source components remain subject to their respective licenses.",
    ],
  },
  {
    q: "Do you provide support after the AI solution launches?",
    a: [
      "Ongoing maintenance, improvements, and further development can be discussed as part of the engagement. The support scope, responsibilities, and commercial terms should be agreed upon for each project.",
    ],
  },
  {
    q: "Does ClickMasters work with businesses in the United States?",
    a: [
      "Yes. ClickMasters targets businesses across the United States. Share your project requirements so we can discuss the business problem, technical needs, and whether the work is a suitable fit.",
    ],
  },
];

const sectionClass = "relative px-6 md:px-12 py-20 md:py-28 border-t border-border/30";
const h2Class = "text-3xl md:text-5xl font-semibold tracking-tight leading-tight";
const bodyClass = "text-base md:text-lg text-muted-foreground leading-relaxed";

function CtaButton() {
  return (
    <a
      href={CONTACT_URL}
      className="inline-flex items-center rounded-full bg-primary px-7 py-3 text-sm md:text-base font-semibold text-primary-foreground transition hover:opacity-90"
    >
      Discuss Your AI Project
    </a>
  );
}

export function HomeContent() {
  return (
    <>
      {/* About */}
      <section className={sectionClass}>
        <div className="max-w-5xl mx-auto">
          <h2 className={h2Class}>About ClickMasters&apos; Artificial Intelligence</h2>
          <div className={`mt-8 space-y-5 ${bodyClass}`}>
            <p>
              ClickMasters is an AI software development company that brings engineers, designers, and product thinkers together to build AI products and digital systems. We work with businesses that need more than a standard AI tool: they need software designed around their processes, users, and technical requirements.
            </p>
            <p>
              Our work covers custom AI applications, generative AI, large language model solutions, AI agents, machine learning, and software development. We consider the complete product, including its user experience, data, integrations, and deployment requirements.
            </p>
            <p>
              We believe an AI project should begin with a clear business problem, not simply a choice of model or technology. This helps establish what needs to be built, how it should work, and what the finished system needs to deliver.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className={sectionClass}>
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <h2 className={h2Class}>Our AI Development Services</h2>
            <p className={`mt-6 ${bodyClass}`}>
              We develop custom AI systems for different business needs. The right solution depends on your goals, available data, existing software, and the level of automation required.
            </p>
          </div>
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SERVICES.map((service, index) => (
              <article
                key={service.title}
                className="rounded-2xl border border-border/40 p-6 md:p-8"
              >
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
                  <span className="text-muted-foreground mr-2">{index + 1}.</span>
                  <a
                    href={service.href}
                    className="underline-offset-4 hover:underline hover:text-primary transition-colors"
                  >
                    {service.title}
                  </a>
                </h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">{service.intro}</p>
                <p className="mt-4 font-medium">{service.listIntro}</p>
                <ul className="mt-3 space-y-2 list-disc pl-5 text-muted-foreground">
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-4 text-muted-foreground leading-relaxed">{service.outro}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className={sectionClass}>
        <div className="max-w-7xl mx-auto">
          <h2 className={h2Class}>Why Choose ClickMasters?</h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border/40 p-6 md:p-8">
                <h3 className="text-lg md:text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className={sectionClass}>
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <h2 className={h2Class}>Our AI Development Process</h2>
            <p className={`mt-6 ${bodyClass}`}>
              We follow a structured process to move from an initial idea to a developed and deployed product.
            </p>
          </div>
          <ol className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {PROCESS.map((step, index) => (
              <li key={step.title} className="border-t border-border/40 pt-5">
                <h3 className="text-lg md:text-xl font-semibold tracking-tight">
                  <span className="text-muted-foreground mr-2">{index + 1}.</span>
                  {step.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Case studies */}
      <section className={sectionClass}>
        <div className="max-w-7xl mx-auto">
          <h2 className={h2Class}>Case Studies</h2>
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {CASE_STUDIES.map((study, index) => (
              <article key={study.title} className="rounded-2xl border border-border/40 p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight">
                  <span className="text-muted-foreground mr-2">{index + 1}.</span>
                  {study.title}
                </h3>
                <div className="mt-5 space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-foreground">Challenge:</strong> {study.challenge}
                  </p>
                  <p>
                    <strong className="text-foreground">Solution:</strong> {study.solution}
                  </p>
                  <p>
                    <strong className="text-foreground">Outcome:</strong> {study.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={sectionClass}>
        <div className="max-w-5xl mx-auto">
          <h2 className={h2Class}>Frequently Asked Questions</h2>
          <div className="mt-12 divide-y divide-border/40 border-y border-border/40">
            {FAQS.map((faq, index) => (
              <details key={faq.q} className="group py-5" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                  <h3 className="text-lg md:text-xl font-semibold tracking-tight">
                    <span className="text-muted-foreground mr-2">{index + 1}.</span>
                    {faq.q}
                  </h3>
                  <span
                    aria-hidden
                    className="mt-1 text-2xl leading-none text-muted-foreground transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="mt-4 space-y-3 text-muted-foreground leading-relaxed">
                  {faq.a.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {faq.list ? (
                    <ul className="list-disc pl-5 space-y-1">
                      {faq.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  {faq.after ? <p>{faq.after}</p> : null}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className={sectionClass}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={h2Class}>Let&apos;s Discuss Your AI Project</h2>
          <div className={`mt-8 space-y-5 ${bodyClass}`}>
            <p>
              Have a business problem that could benefit from AI? Tell us what you want to achieve, what systems you already use and what you need the solution to do.
            </p>
            <p>
              As an AI solutions company, ClickMasters can review your requirements and discuss a suitable development approach, project scope, and next steps.
            </p>
          </div>
          <div className="mt-10">
            <CtaButton />
          </div>
          <p className="mt-8 text-muted-foreground">
            Email:{" "}
            <a href={`mailto:${EMAIL}`} className="text-foreground underline-offset-4 hover:underline">
              {EMAIL}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
