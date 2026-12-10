export type ProjectLinks = {
  live: string | null;
  github: string | null;
  video: string | null;
  apiDocs: string | null;
  architecture: string | null;
  localRun: string | null;
};

export type CaseStudySection = { label: string; content: string };

export type ProjectVisual = {
  kind: 'architecture' | 'pipeline' | 'tools' | 'metrics';
  variant?: 'architecture' | 'rag' | 'blog';
  image: string | null;
  label?: string;
  meta?: string;
  footer?: string;
  nodes?: string[];
};

export type ProjectMetric = { label: string; value: string };
export type ProjectScreenshot = { src: string; alt: string; label: string };

export type Project = {
  slug: string;
  title: string;
  category: 'Agentic AI' | 'Generative AI' | 'Machine Learning';
  eyebrow: string;
  summary: string;
  problem: string | null;
  solution: string | null;
  architecture: string[];
  stack: string[];
  features: string[];
  outcome: string | null;
  executionNote: string | null;
  links: ProjectLinks;
  featured: boolean;
  requiresLocalSetup: boolean;
  caseStudy: CaseStudySection[];
  visual: ProjectVisual;
  metrics: ProjectMetric[];
  screenshots?: ProjectScreenshot[];
};

const emptyLinks = (): ProjectLinks => ({
  live: null,
  github: null,
  video: null,
  apiDocs: null,
  architecture: null,
  localRun: null
});

export const primaryAliasMap: Record<string, string> = {
  'rag-chatbot': 'enterprise-rag-knowledge-assistant'
};

export const projects: Project[] = [
  {
    slug: 'ai-coding-agent',
    title: 'AI Coding Agent',
    category: 'Agentic AI',
    eyebrow: 'Agentic workflow',
    summary:
      'An end-to-end agentic coding assistant that plans tasks, inspects workspaces, calls MCP tools, and coordinates local execution through a remote FastAPI backend.',
    problem:
      'Complex coding tasks need more than a conversational interface. An assistant must understand the workspace, choose tools, obtain approval for sensitive actions, and verify the result.',
    solution:
      'The system combines a Streamlit interface, FastAPI backend, task queue, LangGraph orchestration, MCP capabilities, and a local agent. Remote services coordinate the workflow while the local agent provides controlled access to the user’s computer and workspace.',
    architecture: [
      'User',
      'Streamlit UI',
      'FastAPI backend',
      'Task queue / state',
      'Local agent',
      'LangGraph',
      'MCP',
      'User workspace'
    ],
    stack: ['Python', 'Streamlit', 'FastAPI', 'LangGraph', 'LangChain', 'MCP', 'Render', 'Multi-provider LLM fallback'],
    features: [
      'Natural-language coding tasks',
      'Task planning',
      'Workspace inspection',
      'File reading, creation, and editing',
      'Allow-listed command execution',
      'Dynamic MCP tool discovery',
      'Human-in-the-loop approval',
      'Verification and retry/error handling',
      'Task queue and progress tracking',
      'Chat threads and history',
      'Authentication'
    ],
    outcome: null,
    executionNote:
      'Local setup required for full execution: the Streamlit UI and FastAPI service (api.py on Render) coordinate the workflow remotely, while the local agent provides workspace and file access on the user’s computer.',
    links: { ...emptyLinks(), github: 'https://github.com/ritikmishra004/coding_agent' },
    featured: true,
    requiresLocalSetup: true,
    visual: {
      kind: 'architecture',
      variant: 'architecture',
      image: null,
      label: 'System architecture',
      meta: 'remote / local'
    },
    metrics: [],
    screenshots: [
      {
        src: '/projects/coding-agent/01-login.webp',
        alt: 'AI Coding Agent user authentication screen',
        label: 'Login'
      },
      {
        src: '/projects/coding-agent/02-local-agent-vscode.webp',
        alt: 'AI Coding Agent local execution in VS Code terminal',
        label: 'Local Agent in VS Code'
      },
      {
        src: '/projects/coding-agent/03-workspace-selection.webp',
        alt: 'AI Coding Agent workspace directory configuration',
        label: 'Workspace Selection'
      },
      {
        src: '/projects/coding-agent/04-agent-progress.webp',
        alt: 'AI Coding Agent task progress and execution state',
        label: 'Agent Progress'
      },
      {
        src: '/projects/coding-agent/05-human-approval.webp',
        alt: 'AI Coding Agent human-in-the-loop tool execution approval dialog',
        label: 'Human Approval'
      },
      {
        src: '/projects/coding-agent/06-task-and-verification.webp',
        alt: 'AI Coding Agent task planning and verification interface',
        label: 'Task & Verification'
      },
      {
        src: '/projects/coding-agent/07-merge-sort-code.webp',
        alt: 'AI Coding Agent merge sort code generation and inspection',
        label: 'Merge Sort Code Generation'
      }
    ],
    caseStudy: [
      {
        label: 'Request lifecycle',
        content:
          'A request enters through Streamlit, is coordinated by the FastAPI backend and task state, reaches the local agent, and is orchestrated through LangGraph (graph.py) and MCP before verification and response.'
      },
      {
        label: 'Planner & orchestration',
        content:
          'Separates planning from execution and uses LangGraph state management to coordinate tool selection, verification steps, retries, and multi-provider LLM fallback.'
      },
      {
        label: 'MCP & safety boundary',
        content:
          'Supports dynamic MCP tool discovery alongside human-in-the-loop approval, command allow-lists, and workspace/path protection on the user’s local environment.'
      },
      {
        label: 'Deployment & local setup',
        content:
          'The Streamlit interface and FastAPI backend are deployed remotely on Render, while complete workspace coding execution depends on running the local agent on the user’s machine.'
      }
    ]
  },
  {
    slug: 'enterprise-rag-knowledge-assistant',
    title: 'RAG Knowledge Base Assistant',
    category: 'Generative AI',
    eyebrow: 'Retrieval + generation',
    summary:
      'A document-grounded RAG assistant that ingests business files, builds FAISS vector indexes, retrieves relevant context, and streams grounded answers.',
    problem:
      'Users need a practical way to ask context-aware questions over uploaded documents without sending entire document collections into every model request.',
    solution:
      'The application loads supported documents, splits them into overlapping chunks, creates normalized BGE-small-en-v1.5 embeddings on CPU, stores them in FAISS, retrieves the top four matches, and supplies the context to Gemini 2.5 Flash.',
    architecture: [
      'User',
      'Streamlit',
      'Document loader',
      'RecursiveCharacterTextSplitter',
      'BGE-small-en-v1.5 embeddings',
      'FAISS',
      'Top-4 similarity retrieval',
      'Context building',
      'Gemini 2.5 Flash',
      'Grounded answer'
    ],
    stack: ['Python', 'Streamlit', 'LangChain', 'LangGraph', 'FAISS', 'BAAI/bge-small-en-v1.5', 'Gemini 2.5 Flash'],
    features: [
      'PDF, DOCX, TXT, Markdown, and CSV ingestion',
      'Chunk size 1000 with 200-token overlap',
      'Normalized CPU embeddings (BAAI/bge-small-en-v1.5)',
      'FAISS top-4 similarity retrieval',
      'Thread-based conversational state',
      'Real-time response streaming'
    ],
    outcome: null,
    executionNote: null,
    links: {
      ...emptyLinks(),
      live: 'https://rag-knowledge-base-assistant-8pyr4gmuisqreops6p4ud3.streamlit.app/',
      github: 'https://github.com/ritikmishra004/RAG-Knowledge-Base-Assistant'
    },
    featured: true,
    requiresLocalSetup: false,
    visual: {
      kind: 'pipeline',
      variant: 'rag',
      image: null,
      label: 'Retrieval workflow',
      meta: 'verified flow',
      nodes: ['Documents', 'Chunking', 'Embeddings', 'FAISS', 'Top-4 retrieval', 'Context', 'Gemini', 'Answer']
    },
    metrics: [],
    screenshots: [
      {
        src: '/projects/enterprise-rag/overview.webp',
        alt: 'RAG Knowledge Base Assistant application overview',
        label: 'Overview'
      },
      {
        src: '/projects/enterprise-rag/knowledge-base.webp',
        alt: 'RAG Knowledge Base Assistant knowledge base screen',
        label: 'Knowledge base'
      },
      {
        src: '/projects/enterprise-rag/chat.webp',
        alt: 'RAG Knowledge Base Assistant chat screen',
        label: 'Chat'
      }
    ],
    caseStudy: [
      {
        label: 'Ingestion & chunking',
        content:
          'Supports PDF, DOCX, TXT, Markdown, and CSV documents split with RecursiveCharacterTextSplitter (chunk size 1000, overlap 200) and embedded on CPU using BAAI/bge-small-en-v1.5.'
      },
      {
        label: 'Retrieval & generation',
        content:
          'FAISS retrieves the top four similar chunks, and LangGraph orchestrates retrieve, build_context, and generate_answer stages using Gemini 2.5 Flash at temperature 0.3 with thread-based state.'
      }
    ]
  },
  {
    slug: 'ai-blog-writing-agent',
    title: 'AI Blog Writing Agent',
    category: 'Generative AI',
    eyebrow: 'Content workflow',
    summary:
      'A LangGraph-based multi-step content generation system that routes topics, performs adaptive web research, and merges parallel section drafts into Markdown.',
    problem:
      'Blog generation requires adapting research depth to the topic, organizing structured evidence, planning sections, and maintaining consistency across generated parts.',
    solution:
      'The workflow routes a topic into closed-book, hybrid, or open-book generation, gathers Tavily research as structured evidence when required, plans the article, runs parallel section workers, and reduces their output into final Markdown.',
    architecture: [
      'User topic',
      'Router',
      'Closed book / research',
      'Tavily research',
      'Evidence',
      'Blog planner',
      'Fan-out workers',
      'Reducer',
      'Final Markdown'
    ],
    stack: ['Python', 'Streamlit', 'LangGraph', 'LangChain', 'Google Gemini 2.5 Flash', 'Tavily', 'Pydantic', 'Pandas', 'Markdown'],
    features: [
      'Intelligent topic routing (closed-book, hybrid, open-book)',
      'Adaptive Tavily web research',
      'Structured Pydantic evidence & planning',
      'Parallel fan-out section generation',
      'Reducer / merge stage',
      'Interactive Markdown preview and export'
    ],
    outcome: null,
    executionNote: null,
    links: {
      ...emptyLinks(),
      live: 'https://blogwritingagent-jcamuzwwxcw7xa7pam3mal.streamlit.app/',
      github: 'https://github.com/ritikmishra004/Blog_writing_agent'
    },
    featured: true,
    requiresLocalSetup: false,
    visual: {
      kind: 'pipeline',
      variant: 'blog',
      image: null,
      label: 'Generation workflow',
      meta: 'verified flow',
      nodes: ['Topic', 'Router', 'Research', 'Evidence', 'Planner', 'Workers', 'Reducer', 'Markdown']
    },
    metrics: [],
    screenshots: [
      {
        src: '/projects/blog-writing-agent/main.webp',
        alt: 'AI Blog Writing Agent application overview',
        label: 'Main'
      },
      {
        src: '/projects/blog-writing-agent/plan.webp',
        alt: 'AI Blog Writing Agent planning screen',
        label: 'Plan'
      },
      {
        src: '/projects/blog-writing-agent/evidence.webp',
        alt: 'AI Blog Writing Agent evidence screen',
        label: 'Evidence'
      },
      {
        src: '/projects/blog-writing-agent/markdown-preview.webp',
        alt: 'AI Blog Writing Agent Markdown preview',
        label: 'Markdown preview'
      }
    ],
    caseStudy: [
      {
        label: 'Routing & research',
        content:
          'The router selects closed-book, hybrid, or open-book generation and invokes Tavily web search to gather structured evidence whenever external context is needed.'
      },
      {
        label: 'Fan-out workers & reducer',
        content:
          'Structured evidence guides the article planner, parallel workers generate individual sections concurrently, and a reducer merges them into clean, exportable Markdown.'
      }
    ]
  },
  {
    slug: 'multi-utility-ai-chatbot',
    title: 'Multi-Utility AI Chatbot',
    category: 'Generative AI',
    eyebrow: 'Tool-using assistant',
    summary:
      'A multi-tool GenAI assistant combining PDF RAG, web search, stock lookup, calculator tools, and persistent LangGraph conversation threads.',
    problem:
      'A practical assistant often needs to answer questions over uploaded PDFs, search the web, retrieve stock prices, and compute expressions within one conversation.',
    solution:
      'The Streamlit UI routes requests through LangGraph and Gemini 2.5 Flash, calling dedicated RAG, web search, stock, and calculator tools while persisting thread-based checkpoints in SQLite.',
    architecture: [
      'Streamlit UI',
      'LangGraph',
      'Gemini 2.5 Flash',
      'Tool calling',
      'PDF RAG',
      'Web search',
      'Stock lookup',
      'Calculator'
    ],
    stack: [
      'Python',
      'Streamlit',
      'LangChain',
      'LangGraph',
      'Gemini 2.5 Flash',
      'FAISS',
      'HuggingFace Sentence Transformers',
      'SQLite',
      'PyPDF',
      'DuckDuckGo Search',
      'Alpha Vantage API'
    ],
    features: [
      'Thread-wise PDF RAG & FAISS similarity search',
      'DuckDuckGo web search',
      'Alpha Vantage stock price lookup',
      'Calculator tool',
      'SQLite-backed persistent conversation checkpoints',
      'Streaming responses & visible tool execution status'
    ],
    outcome: null,
    executionNote: null,
    links: {
      ...emptyLinks(),
      live: 'https://multi-utility-ai-chatbot-8qwdzbu2jaruvv8beyabde.streamlit.app/',
      github: 'https://github.com/ritikmishra004/multi-utility-ai-chatbot'
    },
    featured: true,
    requiresLocalSetup: false,
    visual: {
      kind: 'tools',
      image: null,
      label: 'Tool calling surface',
      meta: '4 utilities',
      nodes: ['RAG', 'Search', 'Stock', 'Calculator']
    },
    metrics: [],
    caseStudy: [
      {
        label: 'Tool orchestration',
        content:
          'Exposes four tools—PDF RAG, web search, stock price lookup, and calculator—selected dynamically via LangGraph tool calling with Gemini 2.5 Flash.'
      },
      {
        label: 'Persistent state',
        content:
          'SQLite-backed checkpoints maintain thread-based chat history and thread-wise PDF indexing alongside streaming responses and live tool status indicators.'
      }
    ]
  },
  {
    slug: 'sms-spam-detection',
    title: 'SMS Spam Detection',
    category: 'Machine Learning',
    eyebrow: 'NLP / binary text classification',
    summary: 'A binary text-classification project for distinguishing SMS spam from legitimate messages.',
    problem: null,
    solution:
      'Applies text preprocessing and TF-IDF features, compares classification models and ensemble learning, and serializes the model and vectorizer for Streamlit inference.',
    architecture: ['SMS message', 'Text preprocessing', 'TF-IDF features', 'Model comparison / ensemble', 'Spam or ham prediction'],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'NLTK', 'Matplotlib', 'Seaborn', 'WordCloud', 'XGBoost'],
    features: [
      'Spam / ham classification',
      'NLTK text preprocessing',
      'TF-IDF vectorization',
      'Model comparison & ensemble learning',
      'Model and vectorizer serialization'
    ],
    outcome: null,
    executionNote: null,
    links: {
      ...emptyLinks(),
      live: 'https://sms-spam-detector-agg7blqezyjyqmyjot3est.streamlit.app/',
      github: 'https://github.com/ritikmishra004/SMS-Spam-Detector'
    },
    featured: false,
    requiresLocalSetup: false,
    caseStudy: [],
    visual: { kind: 'pipeline', image: null },
    metrics: []
  },
  {
    slug: 'customer-churn-prediction',
    title: 'Customer Churn Prediction',
    category: 'Machine Learning',
    eyebrow: 'Binary classification',
    summary: 'A binary-classification application that predicts customer churn from customer, service, contract, and billing features.',
    problem: null,
    solution:
      'Trains a classification model on the Telco Customer Churn dataset, serializes the model with Pickle, and serves real-time predictions via Streamlit.',
    architecture: [
      'Customer, service, contract, and billing inputs',
      'Classification model',
      'Serialized model',
      'Streamlit real-time prediction'
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit', 'Pickle'],
    features: [
      'Binary classification',
      'Telco Customer Churn dataset',
      'Customer, service, contract, and billing features',
      'Pickle model serialization',
      'Streamlit real-time prediction'
    ],
    outcome: null,
    executionNote: null,
    links: {
      ...emptyLinks(),
      live: 'https://customer-churn-prediction-i4wsiccfqbtkm8cxefmd5u.streamlit.app/',
      github: 'https://github.com/ritikmishra004/Customer-Churn-Prediction'
    },
    featured: false,
    requiresLocalSetup: false,
    caseStudy: [],
    visual: {
      kind: 'metrics',
      image: null,
      label: 'Model snapshot',
      meta: 'classification',
      footer: 'Scikit-learn Classifier'
    },
    metrics: []
  },
  {
    slug: 'movie-recommendation-system',
    title: 'Movie Recommendation System',
    category: 'Machine Learning',
    eyebrow: 'Content-based recommendations',
    summary: 'A content-based recommendation system that finds similar movies from metadata and fetches posters through TMDB.',
    problem: null,
    solution:
      'Combines movie metadata into tags, applies Porter stemming and CountVectorizer, ranks items with cosine similarity, and fetches posters through the TMDB API.',
    architecture: [
      'Movie metadata',
      'Tags from genres, keywords, overview, cast, and director',
      'CountVectorizer',
      'Cosine similarity',
      'Top 5 recommendations',
      'TMDB poster fetching'
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'NLTK', 'Streamlit', 'Requests', 'TMDB API'],
    features: [
      'Content-based recommendation',
      'Porter stemming & CountVectorizer',
      'Cosine similarity ranking',
      'Top 5 similar movies with TMDB posters',
      'Pickle-based processed data'
    ],
    outcome: null,
    executionNote: null,
    links: {
      ...emptyLinks(),
      live: 'https://movie-recommender-system-anentxf3gaesfdmpqnkhnh.streamlit.app/',
      github: 'https://github.com/ritikmishra004/movie-recommender-system'
    },
    featured: false,
    requiresLocalSetup: false,
    caseStudy: [],
    visual: { kind: 'pipeline', image: null },
    metrics: []
  },
  {
    slug: 'car-price-prediction',
    title: 'Car Price Prediction',
    category: 'Machine Learning',
    eyebrow: 'Machine Learning — Regression',
    summary: 'A machine learning model that predicts used-car selling prices from vehicle and ownership-related features.',
    problem: 'Used-car pricing depends on a mix of vehicle, ownership, and usage features that need consistent preprocessing before regression.',
    solution:
      'Removes duplicate records, performs EDA and feature engineering, builds a One-Hot Encoding preprocessing pipeline, applies a log transformation to the target, and trains an XGBoost Regressor.',
    architecture: [
      '4,340 original records',
      '3,577 unique records after deduplication',
      'Feature engineering',
      'One-Hot Encoding pipeline',
      'Log-transformed target',
      'XGBoost Regressor',
      'R² and MAE evaluation',
      '5-fold cross-validation'
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'Matplotlib', 'Seaborn'],
    features: [
      'Car brand / model & car age',
      'Kilometers driven & km per year',
      'Fuel type, seller type, transmission',
      'Previous owners'
    ],
    outcome: 'Test R²: 0.793 · 5-fold Cross-Validation R²: 0.777',
    executionNote: 'No live demo is currently deployed. The source repository includes the training pipeline and serialized artifact (car_price_model.pkl).',
    links: { ...emptyLinks(), github: 'https://github.com/ritikmishra004/car-price-prediction' },
    featured: false,
    requiresLocalSetup: false,
    visual: {
      kind: 'metrics',
      image: null,
      label: 'Model snapshot',
      meta: 'regression',
      footer: 'XGBoost Regressor'
    },
    metrics: [
      { label: 'Test R²', value: '0.793' },
      { label: '5-fold CV R²', value: '0.777' },
      { label: 'Unique records', value: '3,577' }
    ],
    caseStudy: [
      {
        label: 'Dataset & feature engineering',
        content:
          'Starts with 4,340 original records and 3,577 unique records after duplicate removal, adding car age, brand/model extraction, and kilometers driven per year.'
      },
      {
        label: 'Modeling & evaluation',
        content:
          'Categorical features use One-Hot Encoding in a Scikit-learn pipeline with a log-transformed target for XGBoost Regressor, evaluated via R², MAE, and 5-fold cross-validation.'
      }
    ]
  }
];

export const getProject = (slug: string) => {
  const canonicalSlug = primaryAliasMap[slug] ?? slug;
  return projects.find((project) => project.slug === canonicalSlug);
};

export const getCanonicalProjectSlug = (slug: string) => primaryAliasMap[slug] ?? slug;
