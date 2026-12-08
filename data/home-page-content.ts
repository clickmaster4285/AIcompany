// Homepage copy. Text is supplied by the client and must be used verbatim.

export const HOME_SEO = {
  title: "AI Development Company | Custom AI Solutions | ClickMasters",
  description:
    "ClickMasters builds custom AI software, LLM applications, RAG systems, and AI agents for businesses across the United States. Projects start at $20,000.",
};

export const HOME_CTA = {
  label: "Discuss Your AI Project",
  href: "/contact",
};

export const HOME_HERO = {
  heading: "AI Development Company for Custom Business Solutions",
  paragraphs: [
    "ClickMasters is an AI development company that designs and builds custom AI software for businesses across the United States. We develop AI applications, intelligent agents, machine learning systems, and generative AI solutions that fit your business needs.",
    "Whether you want to automate a complex workflow, build an AI-powered product, improve customer support, or make better use of business data, we help turn your idea into working software.",
    "Our approach brings product strategy, design, and engineering together. We focus on the problem your business needs to solve, the data and systems involved, and the requirements for a solution that can work in practice.",
  ],
  tagline: "Custom AI software that fits your business.",
  price: "Custom AI development projects start at $20,000.",
};

export const HOME_ABOUT = {
  heading: "About ClickMasters AI Company",
  paragraphs: [
    "ClickMasters is an AI software development company that brings engineers, designers, and product thinkers together to build AI products and digital systems. We work with businesses that need more than a standard AI tool: they need software designed around their processes, users, and technical requirements.",
    "Our work covers custom AI applications, generative AI, large language model solutions, AI agents, machine learning, and software development. We consider the complete product, including its user experience, data, integrations, and deployment requirements.",
    "We believe an AI project should begin with a clear business problem, not simply a choice of model or technology. This helps establish what needs to be built, how it should work, and what the finished system needs to deliver.",
  ],
};

export type HomeService = {
  n: string;
  title: string;
  href: string;
  intro: string;
  listIntro: string;
  items: string[];
  outro: string;
};

export const HOME_SERVICES = {
  heading: "Our AI Development Services",
  intro:
    "We develop custom AI systems for different business needs. The right solution depends on your goals, available data, existing software, and the level of automation required.",
  services: [
    {
      n: "1",
      title: "Custom AI Software Development",
      href: "/custom-ai-development",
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
      n: "2",
      title: "Generative AI and LLM Application Development",
      href: "/generative-ai-development",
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
      n: "3",
      title: "Retrieval-Augmented Generation (RAG) Development",
      href: "/rag-development-services",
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
      n: "4",
      title: "AI Agent Development",
      href: "/ai-agent-development-company",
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
      n: "5",
      title: "Machine Learning Development",
      href: "/machine-learning-model-development",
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
      n: "6",
      title: "Computer Vision Development",
      href: "/computer-vision-development",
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
      n: "7",
      title: "AI Chatbot and Conversational AI Development",
      href: "/ai-chatbot-development",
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
      n: "8",
      title: "AI Integration and Workflow Automation",
      href: "/ai-automation-services",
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
  ] satisfies HomeService[],
};

export const HOME_WHY = {
  heading: "Why Choose ClickMasters?",
  reasons: [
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
  ],
};

export const HOME_PROCESS = {
  heading: "Our AI Development Process",
  intro:
    "We follow a structured process to move from an initial idea to a developed and deployed product.",
  steps: [
    {
      title: "Discovery",
      desc: "We discuss your business goals, users, current challenges, and desired outcomes. This helps identify the problem the AI solution needs to address.",
    },
    {
      title: "Research",
      desc: "We review the requirements, available information, existing systems and relevant constraints. This helps identify technical considerations and possible risks.",
    },
    {
      title: "Strategy",
      desc: "We define the project priorities, key features, and success measures. We also establish a practical development roadmap.",
    },
    {
      title: "Architecture",
      desc: "We plan the system structure, data flow, infrastructure, and required integrations. The architecture is based on the project scope and technical needs.",
    },
    {
      title: "UX/UI Design",
      desc: "We plan user journeys and design the interfaces people will use to interact with the product. The goal is to make the application clear and usable.",
    },
    {
      title: "Development",
      desc: "Our engineers build the agreed features, AI components, and software integrations. Development follows the approved scope and project milestones.",
    },
    {
      title: "Quality Assurance",
      desc: "We test the application to check its functionality, usability, and performance against the agreed requirements. AI features also need evaluation against suitable test cases.",
    },
    {
      title: "Security Testing",
      desc: "We review relevant security requirements, access controls, and potential vulnerabilities as part of the project testing process.",
    },
    {
      title: "Launch",
      desc: "We prepare the application for deployment and check that the required components are working in the intended environment.",
    },
    {
      title: "Scale and Support",
      desc: "After launch, the product may need maintenance, improvements, and further development. Ongoing support and future work can be discussed and defined according to your requirements.",
    },
  ],
};

export const HOME_CASE_STUDIES = {
  heading: "Case Studies",
  studies: [
    {
      n: "1",
      title: "Demand Forecasting for a National Retailer's Midwest Distribution Center",
      challenge:
        "Improve inventory planning and reduce stockout risk across a retailer's Midwest distribution operation.",
      solution:
        "A demand forecasting model to reduce safety stock and improve inventory planning.",
      outcome:
        "A demand forecasting model reduced safety stock by 12% on $40M of Midwest inventory, releasing $4.8M in working capital. Stockout reduction saved 3% of Midwest revenue, equal to $900K on a $30M regional segment. Development cost: $65,000.",
    },
    {
      n: "2",
      title: "Recommendation Engine for a B2B Distributor",
      challenge: "Increase cross-selling of related products to existing accounts.",
      solution: "A recommendation engine that cross-sells related SKUs.",
      outcome:
        "Average order value increased by 8% on $200M annual revenue, equal to a $16M revenue increase. Year 1 development cost: $55,000. Payback: under 1 month (on $200M annual revenue, Year 1).",
    },
    {
      n: "3",
      title: "Computer Vision Defect Detection for a Manufacturing Client",
      challenge:
        "A manufacturing client's existing labeled image dataset used inconsistent defect categories, limiting the quality of its computer vision defect detection model.",
      solution:
        "ClickMasters re-labeled roughly 8,000 images using a clearly defined defect taxonomy developed with the client's quality engineers. Ambiguous cases used multi-annotator consensus.",
      outcome:
        "Inter-annotator agreement improved substantially, and the model achieved meaningfully better defect detection accuracy.",
    },
    {
      n: "4",
      title: "AI Opportunity Assessment for a Mid-Market Manufacturer",
      challenge:
        "A mid-market manufacturer needed to decide which AI use case should be prioritized, including predictive maintenance, quality inspection computer vision, and demand forecasting.",
      solution:
        "ClickMasters completed a 3-week opportunity assessment involving stakeholder interviews, a data readiness audit, and a recommendation prioritizing predictive maintenance as the first initiative.",
      outcome:
        "The 3-week AI opportunity assessment cost $9,500. This was a separate assessment engagement, not a development project. ClickMasters AI development projects start at $20,000. The assessment directly shaped a subsequent $65,000 development project.",
    },
  ],
};

export type HomeFaq = {
  n: string;
  question: string;
  answer: string[];
  list?: string[];
  answerAfterList?: string;
};

export const HOME_FAQS = {
  heading: "Frequently Asked Questions",
  faqs: [
    {
      n: "1",
      question: "What does an artificial intelligence development company do?",
      answer: [
        "An AI development company designs, builds, and integrates software that uses artificial intelligence to solve business problems. This can include custom AI applications, chatbots, AI agents, machine learning models, RAG systems, and generative AI products.",
      ],
    },
    {
      n: "2",
      question: "How much does custom AI development cost?",
      answer: [
        "ClickMasters AI development projects start at $20,000. The total cost depends on the features, data preparation, model requirements, integrations, complexity and project scope. A defined proposal can be prepared after understanding your requirements.",
      ],
    },
    {
      n: "3",
      question: "How long does it take to develop an AI solution?",
      answer: [
        "The timeline depends on what you need to build. A focused AI feature will have different requirements from a complete AI application or enterprise platform. The expected timeline is established after reviewing the scope, data, integrations, and delivery milestones.",
      ],
    },
    {
      n: "4",
      question: "Can you build an AI solution around our existing business processes?",
      answer: [
        "Yes. As a custom AI development company, we design custom AI software around your workflows, users, and technical environment. The discovery stage helps identify which processes are suitable for AI and how the solution should fit into your existing operations.",
      ],
    },
    {
      n: "5",
      question: "What technologies and AI models can be used?",
      answer: [
        "The technologies depend on the application and its requirements. ClickMasters' published technical pages name the following options:",
      ],
      list: [
        "AI model services: OpenAI, Anthropic, Google",
        "API development: FastAPI",
        "ML and NLP models: BERT, RoBERTa",
      ],
      answerAfterList:
        "The appropriate tools are selected according to the project requirements.",
    },
    {
      n: "6",
      question: "Can you connect an AI application to our existing software?",
      answer: [
        "Yes. AI applications can be connected to suitable business systems through APIs and other integration methods. The available options depend on your existing software, access permissions, data formats, and technical requirements.",
      ],
    },
    {
      n: "7",
      question: "How do you protect business data in an AI project?",
      answer: [
        "Data protection requirements should be identified before development. This includes understanding what information the system uses, who can access it, how it moves between systems, and which third-party services are involved. Specific security and privacy controls depend on the project and applicable requirements.",
      ],
    },
    {
      n: "8",
      question: "Will we own the AI software developed for our business?",
      answer: [
        "Intellectual property arrangements are defined in the project contract. Custom-developed deliverables can be transferred under the agreed terms. Third-party models, APIs, libraries, and open-source components remain subject to their respective licenses.",
      ],
    },
    {
      n: "9",
      question: "Do you provide support after the AI solution launches?",
      answer: [
        "Ongoing maintenance, improvements, and further development can be discussed as part of the engagement. The support scope, responsibilities, and commercial terms should be agreed upon for each project.",
      ],
    },
    {
      n: "10",
      question: "Does ClickMasters work with businesses in the United States?",
      answer: [
        "Yes. ClickMasters targets businesses across the United States. Share your project requirements so we can discuss the business problem, technical needs, and whether the work is a suitable fit.",
      ],
    },
  ] satisfies HomeFaq[],
};

export const HOME_CONTACT = {
  heading: "Let's Discuss Your AI Project",
  paragraphs: [
    "Have a business problem that could benefit from AI? Tell us what you want to achieve, what systems you already use and what you need the solution to do.",
    "As an AI solutions company, ClickMasters can review your requirements and discuss a suitable development approach, project scope, and next steps.",
  ],
  emailLabel: "Email:",
  email: "hello@clickmastersartificialintelligencecompany.com",
};
