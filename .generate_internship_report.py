import os
import re
import textwrap


OUTPUT = os.path.join(os.path.dirname(__file__), "AI_Farmer_Assistant_Internship_Report.pdf")
PAGE_W, PAGE_H = 648, 792
MARGIN = 72


def para(text, subheading=None):
    return {"text": text, "subheading": subheading}


PAGES = [
    {"kind": "cover"},
    {"kind": "title"},
    {"kind": "certificate"},
    {"kind": "declaration"},
    {"kind": "company_certificate"},
    {"kind": "acknowledgement"},
    {"kind": "contents"},
    {"kind": "figures"},
    {"kind": "abstract"},
    {"heading": "CHAPTER 1 - INTRODUCTION", "sub": "1.1 Project overview", "body": [
        "AI Farmer Assistant is a web application intended to make selected agricultural information easier to access. It brings crop guidance, a question-and-answer interface, weather summaries, possible disease symptom matches, scheme listings and market-price records into one farmer-oriented interface.",
        "The repository implements a React and TypeScript single-page application and a Python FastAPI service. The browser communicates with JSON and multipart endpoints. Agricultural content is supplied by local JSON files, while selected services can call external providers. The design is an educational MVP, not a certified agronomy or diagnostic system.",
        "The project emphasizes accessible interaction: English and Telugu modes, phonetic Telugu typing assistance, speech-oriented controls and simple profile presets. The central goal is to reduce friction in finding starting-point information while making uncertainty and the need for local expert confirmation explicit."
    ]},
    {"heading": "CHAPTER 1 - INTRODUCTION", "sub": "1.2 Agricultural context", "body": [
        "Farm decisions depend on multiple conditions that change over time: crop stage, soil, water availability, weather, local pest pressure, input access and the market. Information may be distributed across extension offices, public portals, local traders and printed guidance. A digital assistant can organize access, but it cannot replace field inspection or local expertise.",
        "A mobile-friendly web interface is a practical delivery choice because it can be opened in a browser without installing a specialized native application. This project provides navigable pages for common tasks and exposes a backend API so that the interface and service logic remain separate.",
        "The first release focuses on a limited set of crops and data-backed workflows. Its geographic context is India, with example defaults centered on Warangal, Telangana. These defaults are demonstration configuration and should be changed or verified for an individual farmer."
    ]},
    {"heading": "CHAPTER 1 - INTRODUCTION", "sub": "1.3 Problem statement", "body": [
        "Farmers may have difficulty locating understandable, timely and language-accessible information in one place. A conventional information portal can also assume literacy, typing confidence, continuous connectivity and familiarity with technical terms.",
        "The project addresses this access problem by combining a bilingual chat interface with structured pages for crop recommendations, weather, market prices, welfare schemes and farmer profiles. It also offers a microphone workflow and a Telugu phonetic keyboard as alternative interaction aids.",
        "The technical problem is to connect these features through a maintainable client-server design, return consistent response shapes, use locally available agricultural data where possible, and avoid presenting uncertain advice as a guaranteed diagnosis or instruction."
    ]},
    {"heading": "CHAPTER 1 - INTRODUCTION", "sub": "1.4 Objectives", "body": [
        "The primary objective is to develop a usable agricultural information assistant with a clear separation between the React user interface, FastAPI endpoints, service modules and reference data.",
        "Specific objectives are: provide English and Telugu chat flows; retrieve relevant crop knowledge and attribute retrieved sources; rank crops using soil, season and water inputs; display weather summaries and farming advisories; return possible disease symptom matches with safety warnings; search scheme and mandi data; and support profile-based personalization.",
        "Further objectives are to enable responsive navigation, phonetic Telugu input, basic speech interactions, API-level tests and environment-based configuration for optional external services. Success is assessed through feature behavior and endpoint tests included in the repository, not through claims of increased yield or clinical-grade model accuracy."
    ]},
    {"heading": "CHAPTER 1 - INTRODUCTION", "sub": "1.5 Scope and boundaries", "body": [
        "The implemented scope includes a web dashboard, chat page, crop recommendation page, weather page, disease page, schemes page, market page and profile page. The backend exposes corresponding versioned endpoints and a local agricultural retrieval pipeline.",
        "The project does not establish a validated machine-learning model for leaf-image diagnosis, a production speech recognition service, a persistent multi-user profile system, or a guaranteed live market feed. Some provider paths are optional and require correctly configured external credentials; demonstration fallbacks are present.",
        "The application is informational. Farmers should verify chemical, disease, eligibility, price and weather decisions with current official sources and local agricultural professionals. The work does not claim to provide financial, legal or emergency advice."
    ]},
    {"heading": "CHAPTER 1 - INTRODUCTION", "sub": "1.6 Development methodology", "body": [
        "Development follows a feature-oriented, iterative approach. User-facing capabilities are organized into individual pages and API service functions. Backend routes delegate to focused services for recommendation, weather, disease, schemes, market information and profiles.",
        "The repository structure supports incremental work: define request and response schemas, implement a service, expose a route, connect the frontend client and validate the interaction through tests. JSON datasets allow core agricultural content to be explored without a remote database dependency.",
        "The methodology favors a working vertical slice over an isolated model. Each feature is considered across input, processing, response, user presentation and safety limitations. Testing in this report refers to test coverage present in the repository; actual execution results are reported only after running the suite."
    ]},
    {"heading": "CHAPTER 2 - BACKGROUND AND REQUIREMENTS", "sub": "2.1 Digital agriculture context", "body": [
        "Digital agriculture applications can make reference information searchable, contextual and easier to distribute. A conversational interface is useful when a user has a specific question, while structured forms are better for comparisons such as soil and season matching. A combined interface avoids forcing every task into a chat format.",
        "Weather can influence irrigation, spraying and field operations. Market information can help users compare reported mandi prices. Scheme information can point users toward official program details. These features depend on data freshness and provenance, so interfaces should show locations, dates, source labels and demo status wherever available.",
        "This application uses a pragmatic mixture of local structured data and optional external services. It is not a sensor network, farm-management system or evidence that the suggested practices are suitable for every district."
    ]},
    {"heading": "CHAPTER 2 - BACKGROUND AND REQUIREMENTS", "sub": "2.2 Intended users and accessibility", "body": [
        "The intended users are farmers and agricultural learners who need quick access to basic crop information. The design particularly considers users who prefer Telugu, users who are more comfortable speaking than typing, and users who benefit from preset regional profile examples.",
        "The interface exposes English and Telugu language controls, browser speech playback, a microphone recording flow and an on-screen keyboard. The global keyboard includes a phonetic word map and Telugu characters. Transliteration is dictionary-based, so it handles listed terms rather than acting as a general transliteration engine.",
        "Accessibility remains a continuing requirement: readable contrast, large touch targets, responsive layouts, clear error messages, keyboard navigation and support for low-bandwidth or intermittent connectivity should be tested with actual users and devices."
    ]},
    {"heading": "CHAPTER 2 - BACKGROUND AND REQUIREMENTS", "sub": "2.3 Existing approach and proposed system", "body": [
        "A user seeking multiple types of information may need to switch between separate websites, ask a local expert, or search in a language that is not comfortable. This project proposes a unified interface with dedicated feature pages and an AI-style chat entry point.",
        "The proposed system combines curated crop JSON, token-overlap retrieval, configurable language-model generation, an Open-Meteo forecast request, optional data.gov.in market retrieval, local scheme and market reference files, and rule-based crop scoring.",
        "The benefit is integration and discoverability, not an assurance that every dataset is current or every generated answer is correct. Clear attribution and explicit fallback indicators are important for responsible use."
    ]},
    {"heading": "CHAPTER 2 - BACKGROUND AND REQUIREMENTS", "sub": "2.4 Functional requirements", "body": [
        "FR-1: the system shall accept agricultural questions and return a response in the selected language. FR-2: the chat service shall retrieve relevant local knowledge chunks and include source metadata when matches exist. FR-3: users shall obtain ranked crop suggestions from soil, season and water inputs.",
        "FR-4: users shall request a forecast for a location and receive current metrics, a short forecast and farming advice. FR-5: users shall submit an image file and receive a possible symptom match and warning. FR-6: users shall search scheme and market records. FR-7: users shall view and update the current farmer profile.",
        "FR-8: the UI shall provide route-based access to each feature and language/typing helpers. FR-9: the API shall reject invalid or empty inputs where route validation exists. FR-10: optional integrations shall degrade to documented reference or demonstration behavior when credentials or network access are unavailable."
    ]},
    {"heading": "CHAPTER 2 - BACKGROUND AND REQUIREMENTS", "sub": "2.5 Non-functional requirements", "body": [
        "Usability: common features should be discoverable and their outputs readable on desktop and mobile. Maintainability: API routes, domain schemas, services and UI pages should remain separated. Reliability: failures in optional network services should not make all local-reference features unavailable.",
        "Performance: routine local lookups should return promptly, and external calls should use bounded timeouts. Compatibility: the frontend is built with React, TypeScript, Vite and browser APIs; the backend uses Python, FastAPI and Pydantic.",
        "Safety and transparency: recommendations are informational, diagnostic labels are possible matches, and high-risk interventions require qualified local advice. Privacy: profile and uploaded content handling should be minimized and documented before any production deployment."
    ]},
    {"heading": "CHAPTER 2 - BACKGROUND AND REQUIREMENTS", "sub": "2.6 Use-case summary", "body": [
        "Use case A - Ask a question: a farmer selects a language, enters a question, optionally supplies context, and reads an answer with any available source snippets. Safety checks run before generation.",
        "Use case B - Compare crops: the user enters soil type, season and water availability. The engine scores each crop in the local crop dataset, sorts the results and returns reasons, water requirements and precautions.",
        "Use case C - Check conditions: the user requests weather, searches mandi prices or scheme records, or submits a leaf image for a preliminary response. Use case D - Personalize: the user updates location, land, crops and language in the profile. For every use case, the user remains responsible for confirming high-impact decisions with current local advice."
    ]},
    {"heading": "CHAPTER 3 - SYSTEM DESIGN", "sub": "3.1 Overall architecture", "body": [
        "The system has three main layers. The presentation layer is a React single-page application with route components and a shared Axios API client. The application layer is a FastAPI service with versioned routers, Pydantic schemas and domain-specific service modules. The data/integration layer contains JSON reference files, a local in-memory retrieval store, SQLite-compatible ORM configuration and optional external APIs.",
        "A typical request starts in a page component, passes through the API client to an endpoint under /api/v1, is validated against a schema, and is handled by a service. The response is serialized as JSON and rendered by the page.",
        "The backend initializes database tables at startup and loads agriculture data into the retrieval store. This deployment pattern is suitable for a small prototype; production scale would require explicit persistence, background processing, monitoring and multi-user design."
    ]},
    {"heading": "CHAPTER 3 - SYSTEM DESIGN", "sub": "3.2 Component diagram", "diagram": "architecture", "body": [
        "The diagram summarizes the runtime responsibilities. External integrations are conditional: weather requests use Open-Meteo, market requests can use data.gov.in when a key is configured, and the language-model provider can be switched through environment settings.",
        "Local JSON remains important to the prototype. It seeds agricultural retrieval and provides reference market and scheme data. The interface should distinguish reference data from verified live data rather than treating every response as equally current.",
        "The browser does not directly access the local agricultural files; it calls the API. This boundary centralizes service behavior and allows validation and safety checks to be applied consistently."
    ]},
    {"heading": "CHAPTER 3 - SYSTEM DESIGN", "sub": "3.3 Chat request sequence", "diagram": "sequence", "body": [
        "A chat request is validated for non-empty text. The endpoint applies a safety query check, chooses English or Telugu prompt rules, constructs a farmer context, retrieves up to two relevant knowledge chunks, and calls the selected language-model provider.",
        "The response is passed through a safety refinement step and returned with language, source list, session identifier and a demo indicator. A local mock provider is the default configuration; an OpenAI-compatible provider is present as an optional configured path.",
        "This sequence has limitations: a small keyword-overlap retrieval method is not a vector embedding model, and answer quality depends on the prompt, available context and provider. Returned sources describe retrieved records; they do not prove that the generated answer is correct."
    ]},
    {"heading": "CHAPTER 3 - SYSTEM DESIGN", "sub": "3.4 Technology stack", "body": [
        "Frontend: React 18, TypeScript, React Router, Axios, Vite, Tailwind CSS and Lucide icons. The client organizes features as pages and shares layout components, a language context and API service.",
        "Backend: Python, FastAPI, Pydantic and SQLAlchemy with an aiosqlite connection option. HTTP requests use httpx. The project includes pytest tests and JSON datasets for crops, schemes and market prices.",
        "Deployment support includes Dockerfiles, Docker Compose, Render and Vercel/Netlify configuration files, a frontend serving script and a startup shell script. These files provide deployment pathways, but each target still needs environment-specific configuration and operational validation."
    ]},
    {"heading": "CHAPTER 3 - SYSTEM DESIGN", "sub": "3.5 Frontend design", "body": [
        "The root application wraps the router in a language provider and renders a shared navigation bar, content area, global Telugu keyboard and footer. React Router maps the dashboard and seven feature pages to distinct routes.",
        "The API client chooses its backend base URL from a Vite environment variable or hostname-based defaults. Feature functions encapsulate request paths and payload construction. This reduces repeated transport code and gives page components typed response interfaces.",
        "The language context stores the English/Telugu preference for UI behavior. Transliteration runs through a maintained mapping of agricultural and common words. The keyboard and speech controls are progressive interaction enhancements; a user must still be able to complete tasks through ordinary text and touch input."
    ]},
    {"heading": "CHAPTER 3 - SYSTEM DESIGN", "sub": "3.6 Backend design", "body": [
        "The FastAPI application registers routers for health, chat, weather, crop recommendation, disease, schemes, market, profile, RAG ingestion, voice and Firecrawl functions. API versioning is provided by a configurable /api/v1 prefix.",
        "Pydantic models define request and response structures. Services encapsulate business logic so the routes remain concise. CORS is configured from application settings. The startup hook creates ORM tables and attempts to load the crop knowledge file into the retrieval store.",
        "The backend mixes asynchronous endpoints and synchronous local computation. External HTTP calls use asynchronous clients and timeouts. A production deployment should review startup failures, CORS allowlists, secret configuration, rate limiting, upload limits and observability."
    ]},
    {"heading": "CHAPTER 3 - SYSTEM DESIGN", "sub": "3.7 API catalogue", "body": [
        "GET /health and GET /api/v1/health provide service status. POST /api/v1/chat accepts a message, language and optional farmer context. POST /api/v1/crops/recommend accepts soil, season, water availability and related inputs.",
        "GET /api/v1/weather accepts latitude, longitude and location. POST /api/v1/disease/analyze accepts an uploaded image. GET /api/v1/schemes supports search and category filters. GET /api/v1/market/prices supports crop and state filters.",
        "GET and POST /api/v1/profile retrieve and update the current profile. POST /api/v1/rag/ingest loads the local agriculture file. Voice endpoints accept speech audio or text forms. Firecrawl routes expose crawl/search operations and require careful authorization and key management in deployment."
    ]},
    {"heading": "CHAPTER 3 - SYSTEM DESIGN", "sub": "3.8 Data design", "body": [
        "Crop data is stored as structured JSON, with fields for crop identity, local-language name, suitable soil and season, water requirement, sowing and harvest periods, fertilizer and irrigation guidance, common diseases, pests and precautions.",
        "Scheme records and market reference prices are also loaded from JSON files. The backend defines ORM entities for farmer profiles, chat sessions and messages, crops, diseases, government schemes, market prices and agricultural documents. Table creation is handled at startup.",
        "In the present MVP, profile service state is held in memory and the local retrieval index is held in memory. An ORM schema therefore does not imply that every feature currently persists records to the database. A future design should clarify ownership, retention and migration strategy."
    ]},
    {"heading": "CHAPTER 4 - IMPLEMENTATION", "sub": "4.1 Knowledge ingestion", "body": [
        "At application startup, the RAG service reads the crop data file and turns each crop into three text records: overview/soil/sowing; fertilizer/irrigation; and diseases/pests/precautions. Each chunk carries an identifier, title, crop ID, source label and content.",
        "The local vector store tokenizes title and content into lowercase word tokens and appends the documents to an in-memory collection. The process is lightweight and deterministic, and avoids requiring a hosted vector database for a prototype.",
        "Data quality depends on the source JSON. Before ingestion, records should be reviewed for completeness, units, regional applicability, language accuracy and provenance. The application should show update dates and the origin of expert guidance in a future release."
    ]},
    {"heading": "CHAPTER 4 - IMPLEMENTATION", "sub": "4.2 Retrieval method", "body": [
        "The local search method tokenizes a query, calculates token overlap normalized by the square root of query and document token counts, and adds a title/crop-ID match boost. Records with a score above a small threshold are sorted, and the top records are returned.",
        "The chat service requests two records. When records are found, it constructs context blocks and source objects with title, source, short snippet and crop ID. When none are found, it supplies an explicit no-additional-documents message.",
        "This lexical method is transparent and inexpensive but does not understand synonyms, spelling variation or semantic similarity robustly. It also has limited Telugu support. Better future retrieval can add reviewed bilingual terms, embeddings and an offline evaluation set."
    ]},
    {"heading": "CHAPTER 4 - IMPLEMENTATION", "sub": "4.3 Language-model provider", "body": [
        "The provider abstraction exposes an asynchronous response-generation method. The default mock implementation returns predefined English or Telugu responses based on broad topic keywords, making the interface usable without an external model credential.",
        "An OpenAI chat-completions provider is implemented as an optional alternative selected through settings. The prompt templates instruct the assistant to use simple language, prefer retrieved context, avoid fabricated facts and unsafe chemical doses, and recommend local expert consultation for higher-risk matters.",
        "Mock answers are not dynamically grounded in the retrieved documents, so the presence of a source panel should not be mistaken for proof that each answer used a source. Before production use, provider behavior, failures, prompt injection, output safety, cost and data-handling terms need review."
    ]},
    {"heading": "CHAPTER 4 - IMPLEMENTATION", "sub": "4.4 Safety and response validation", "body": [
        "The chat route calls a safety validator before model generation and returns a warning for restricted chemical terms. Generated content then passes through a response validation/refinement component. The prompt also limits pesticide dose advice and calls for extension-officer confirmation.",
        "Disease responses include an advisory that an image-based symptom match is preliminary and should be checked by a nearby Agriculture Extension Officer. Scheme, market and weather information should likewise be interpreted in their timestamp and source context.",
        "Safety logic is not a substitute for expert review. It can miss harmful phrasing, over-block harmless requests or fail to account for crop-specific rules. Any public deployment needs a reviewed policy, test cases in both languages and a clear feedback/escalation path."
    ]},
    {"heading": "CHAPTER 4 - IMPLEMENTATION", "sub": "4.5 Weather service", "body": [
        "The weather service requests current conditions and daily forecast data from the Open-Meteo forecast endpoint using latitude, longitude and automatic timezone selection. It maps selected weather codes to readable descriptions and returns up to five forecast entries.",
        "The service generates a short advisory using precipitation probability, temperature and humidity thresholds. For example, high rain probability prompts advice to delay chemical spraying and top-dressing and to check drainage. These are general rules, not crop- and district-validated agronomic models.",
        "When a request fails, the code returns a fixed baseline forecast. That fallback should be presented prominently as non-live information; users should check the response's data-status field and current local forecasts before acting."
    ]},
    {"heading": "CHAPTER 4 - IMPLEMENTATION", "sub": "4.6 Crop recommendation engine", "body": [
        "The crop engine loads the local crop dataset and evaluates each item against a soil type, season and water-availability choice. It starts each score at 50 points, adds 25 for a soil match, 15 for a season match and up to 10 for a matching water requirement, then caps the result at 100.",
        "The result includes crop names in English and Telugu, score, explanatory reasons, water requirements, suitable seasons and precautions. Recommendations are sorted by descending score. The current dataset includes paddy, cotton, maize, groundnut, tomato, chilli, sugarcane and pulses.",
        "A score is a transparent rule-based ranking, not a probability of success or yield estimate. The engine does not incorporate soil-test measurements, local weather history, pest prevalence, input costs or market forecasts."
    ]},
    {"heading": "CHAPTER 4 - IMPLEMENTATION", "sub": "4.7 Disease symptom service", "body": [
        "The disease endpoint validates that an uploaded file has an image content type and is non-empty, then passes its filename, type and bytes to the disease service. The present service selects a canned response based primarily on filename text such as tomato or cotton; other names fall through to a paddy response.",
        "The response contains a possible disease name, confidence-like number, symptoms, management notes and English/Telugu safety warning. These returned values are predefined response fields; they are not computed by an image classifier, and the confidence values are not measured model probabilities.",
        "This is a critical limitation for any real use. The UI and report must not describe it as validated computer vision. A future implementation needs real image decoding, an evaluated model, diverse field data, calibration, privacy controls and a reliable abstain/escalation mechanism."
    ]},
    {"heading": "CHAPTER 4 - IMPLEMENTATION", "sub": "4.8 Schemes and market information", "body": [
        "The schemes service loads a JSON list and filters entries by case-insensitive category and by search terms across scheme name, Telugu name, description and eligibility. It supports a simple browse-and-search workflow.",
        "The market service loads local reference records. If a data.gov.in API key is configured, it requests mandi commodity records and caches successful data for 15 minutes. If the key is absent or a remote request fails, it serves local reference prices and caches the fallback briefly.",
        "Prices are time-sensitive and the local records may not represent current rates. Users need an obvious date, unit, market and live/reference indicator. Scheme eligibility and application processes should always be verified through official government portals."
    ]},
    {"heading": "CHAPTER 4 - IMPLEMENTATION", "sub": "4.9 Voice and language support", "body": [
        "The frontend records audio using the browser MediaRecorder interface and sends an audio file plus language field to the speech-to-text route. The current backend voice service returns a fixed sample sentence for English or Telugu rather than performing acoustic transcription.",
        "The text-to-speech endpoint returns response text and a null audio URL, indicating that playback is expected to use the browser Web Speech API. Browser speech support and Telugu voice availability vary by device and operating system.",
        "The language selector supports English and Telugu presentation. The global keyboard provides a hand-authored mapping for a selected set of phonetic words and an on-screen character layout. These aids improve access for covered cases but do not constitute full speech or language processing."
    ]},
    {"heading": "CHAPTER 4 - IMPLEMENTATION", "sub": "4.10 Profiles and personalization", "body": [
        "The profile service initializes one in-memory farmer profile with a sample name, Warangal location, Telangana state, land-size value, soil and crop fields. The profile endpoints retrieve and replace this profile.",
        "Chat requests can include farmer context. If it is absent, the chat endpoint uses the current default profile and inserts soil, location, district and major crops into the prompt. Preset regional farmer cards in the frontend lower the effort of trying the application.",
        "The in-memory singleton is neither a secure account system nor durable multi-user storage. The sample profile should be replaced before public use. Production work should add authentication, per-user authorization, consent, validation, durable storage and a documented deletion policy."
    ]},
    {"heading": "CHAPTER 4 - IMPLEMENTATION", "sub": "4.11 User interface and navigation", "body": [
        "The application has routes for the dashboard, chat, crop recommendations, weather, disease analysis, schemes, market prices and profile. A shared navigation bar and footer provide a consistent frame. The global language keyboard remains available throughout the application.",
        "Page-level workflows match the type of information requested: structured crop filters, location parameters for weather, file upload for disease symptom matching, search fields for records, and editable profile fields. This separation makes the pages easier to explain and test independently.",
        "The dashboard acts as the entry point, while the feature navigation provides direct access. Responsive behavior and actual usability should be verified on narrow mobile screens, with screen readers, and under slow or interrupted network conditions."
    ]},
    {"heading": "CHAPTER 5 - INTEGRATION AND OPERATIONS", "sub": "5.1 Frontend-backend communication", "body": [
        "The shared Axios client forms the API base URL from VITE_API_URL when supplied, otherwise from hostname-specific defaults. Each API function serializes JSON or multipart form data and returns the response body for page-level rendering.",
        "JSON requests include a content-type header. Audio and image flows use multipart form submissions. Weather uses query parameters, while schemes and market pages pass optional filters. These patterns follow the request types expected by the FastAPI routers.",
        "Operational deployments should set an explicit API URL, enforce a narrow CORS origin list, verify TLS, configure timeouts and show understandable network errors. Do not rely on an implicit localhost assumption when frontend and backend are deployed separately."
    ]},
    {"heading": "CHAPTER 5 - INTEGRATION AND OPERATIONS", "sub": "5.2 Persistence and runtime state", "body": [
        "SQLAlchemy domain models and an async SQLite URL provide a relational persistence foundation, and the application creates their tables on startup. However, the current profile implementation stores a single profile in process memory, and the retrieval index also lives in memory.",
        "This distinction matters during restarts and when deploying multiple backend workers: process-local updates may disappear or differ between workers. A durable deployment should move profile state and conversation records to a database with explicit repositories and migrations.",
        "The data lifecycle should state what is stored, for how long, who can access it, whether uploaded images are retained, and how users can correct or delete their information."
    ]},
    {"heading": "CHAPTER 5 - INTEGRATION AND OPERATIONS", "sub": "5.3 Configuration and secrets", "body": [
        "Settings expose configurable project name, API prefix, database URL, language-model provider and model, data.gov.in key, and other integration settings. The settings model reads environment variables and an optional .env file.",
        "Secrets must be supplied through a protected deployment secret store and never committed to source control or included in report screenshots. A production review should replace development defaults, validate configuration at startup, rotate credentials and restrict access by environment.",
        "Optional services should fail with visible, informative status. The interface should avoid presenting a successful response as live when it came from a fixed fallback. Health checks should distinguish process availability from external provider readiness."
    ]},
    {"heading": "CHAPTER 5 - INTEGRATION AND OPERATIONS", "sub": "5.4 Privacy and security considerations", "body": [
        "Potential personal data includes a farmer's name, location, land size, crop choices, questions and any uploaded leaf images. The project should collect only information needed for a feature and explain how it is used.",
        "Security controls to review before deployment include API authentication, authorization, upload size and type validation, rate limiting, CORS, TLS, database access control, dependency updates, secret handling, log redaction and protection against malicious content in retrieved data.",
        "The current code is an academic MVP and does not establish a complete privacy or security program. No real farmer data should be used in a public demo without appropriate consent, retention rules and access protections."
    ]},
    {"heading": "CHAPTER 6 - TESTING AND EVALUATION", "sub": "6.1 Testing strategy", "body": [
        "The backend test suite uses FastAPI TestClient and pytest to exercise HTTP contracts. Test files cover chat, crop recommendations, disease analysis, health, weather and schemes/market/profile behavior.",
        "The tests check status codes, required response fields, language propagation, presence of recommendation results, advisory text, and profile update behavior. These are useful contract checks for a prototype.",
        "They do not measure agronomic correctness, diagnostic accuracy, translation quality, live-data freshness, accessibility or performance. Those require separate domain-reviewed datasets, expert evaluation, device testing and monitoring."
    ]},
    {"heading": "CHAPTER 6 - TESTING AND EVALUATION", "sub": "6.2 API test coverage", "body": [
        "Chat tests submit English, Telugu and mixed-language sample questions and verify successful responses with an answer and expected language. Crop tests provide a soil-season-water combination and verify that recommendations include crop names, scores and reasons.",
        "Disease tests upload a named image fixture and assert that the response includes a crop, possible disease and official advisory. Weather tests check the presence of temperature, humidity, farming advice and a demo-data field.",
        "Scheme and market tests check that list endpoints return records. Profile tests retrieve the profile, update its name, and verify that the service returns the modified value. Health tests validate the service's response endpoint."
    ]},
    {"heading": "CHAPTER 6 - TESTING AND EVALUATION", "sub": "6.3 Representative test cases", "body": [
        "TC-01 Chat English: POST a non-empty English question; expected outcome is HTTP 200, an answer field and English language code. TC-02 Chat Telugu: send Telugu text with Telugu selected; expected outcome is a valid response in Telugu mode.",
        "TC-03 Crop ranking: submit red soil, kharif season and medium water; expected outcome is a non-empty ordered recommendation list with score and explanation. TC-04 Disease upload: submit a JPEG-named test fixture; expected outcome is a possible diagnosis and cautionary warning.",
        "TC-05 Market and schemes: request unfiltered lists; expected outcome is a JSON list with expected record fields. TC-06 Profile: update a field; expected outcome is the updated representation. These tests are behavioral checks, not proof of real-world correctness."
    ]},
    {"heading": "CHAPTER 6 - TESTING AND EVALUATION", "sub": "6.4 Limitations of automated tests", "body": [
        "The disease test uses fake image bytes and a filename that influences the result. It therefore verifies endpoint wiring and response shape, not image processing. Weather tests can depend on live network behavior or the fallback path and do not verify forecast accuracy.",
        "The market tests check data availability but do not validate whether each quoted price is current, correctly sourced or in the expected unit. Chat tests do not score factuality or safety across a broad prompt set.",
        "Improved tests should mock external HTTP providers, explicitly test fallback status, verify image content validation, cover invalid inputs and safety edge cases, run bilingual evaluation prompts, and use reviewed expected results for every supported crop."
    ]},
    {"heading": "CHAPTER 6 - TESTING AND EVALUATION", "sub": "6.5 Acceptance criteria and evaluation", "body": [
        "Prototype acceptance is defined by a successful frontend build, successful backend startup, accessible feature routes, well-formed API responses for representative requests, and a passing targeted test suite.",
        "Safety acceptance additionally requires clear warnings for possible disease matches, no unsupported guarantee of diagnosis, and visible distinction between live and reference information. Accessibility acceptance requires manual checks with keyboard-only operation and mobile-sized viewports.",
        "The project does not define or measure agronomic outcome metrics such as yield, disease recall or income improvement. A responsible field evaluation would require farmer consent, expert supervision, pre-registered metrics and a clear process for correcting harmful or outdated content."
    ]},
    {"heading": "CHAPTER 7 - DEPLOYMENT AND USER GUIDE", "sub": "7.1 Local setup", "body": [
        "The README describes a Python virtual environment, installation from backend/requirements.txt, frontend package installation and build, and startup through the repository's start_app.sh script. The frontend is served on a development port and the backend exposes FastAPI documentation.",
        "A typical local workflow is to install backend dependencies, install frontend dependencies using the chosen Node package manager, set any required environment values, start the services and open the frontend URL. The backend API documentation is useful for inspecting request and response schemas.",
        "Exact commands and hostnames can vary by operating system. Follow the repository's README and deployment configuration, and do not expose development servers or test credentials to a public network."
    ]},
    {"heading": "CHAPTER 7 - DEPLOYMENT AND USER GUIDE", "sub": "7.2 Using chat and recommendations", "body": [
        "To ask a question, open the chat page, choose English or Telugu, enter a clear crop-related question and submit. Review the answer, source panel if shown, and any safety note. For high-impact chemical or disease decisions, verify with an Agriculture Extension Officer or Krishi Vigyan Kendra.",
        "To compare crops, open the crop recommendation page and select soil type, season and available water. Read the score together with its reasons, water need, season and precaution fields. The score is a rule-based fit indicator and is not a yield guarantee.",
        "For better contextual answers, keep profile location and crop information accurate. Do not enter sensitive personal information that the service does not need."
    ]},
    {"heading": "CHAPTER 7 - DEPLOYMENT AND USER GUIDE", "sub": "7.3 Using weather, disease and records", "body": [
        "Weather: set the desired coordinates/location and inspect the forecast time and rain probability before planning field activity. Treat any fallback forecast as a reference example rather than a current observation.",
        "Disease: upload a supported image file and read the output as a possible symptom match only. In this MVP the selected response is not derived from pixel-level image inference. Do not use the result alone to select pesticides or destroy a crop.",
        "Schemes and market: search by name, category, crop or state as supported by each page. Check scheme rules on official portals and confirm mandi rates, arrival dates and units with the listed market or current government data."
    ]},
    {"heading": "CHAPTER 8 - LIMITATIONS AND FUTURE WORK", "sub": "8.1 Known limitations", "body": [
        "The system has limited crop coverage and relies on curated JSON whose provenance and freshness need continuous review. The local retrieval method is lexical rather than embedding-based, and the default language model is a deterministic mock response generator.",
        "Disease handling is filename-based canned matching, not an image classifier. Speech-to-text is a stub that returns fixed example text. Text-to-speech relies on browser playback. Profiles and retrieval documents are held in process memory, and local market data may be stale.",
        "The crop score uses only three inputs and fixed weights. Telugu translation and phonetic typing are partial. The app is an MVP and needs security, accessibility, domain validation, monitoring and operational hardening before serving real users."
    ]},
    {"heading": "CHAPTER 8 - LIMITATIONS AND FUTURE WORK", "sub": "8.2 Future enhancements", "body": [
        "Near-term enhancements include replacing demonstration speech handlers with a documented speech provider, introducing real image inference only after dataset review and expert evaluation, and displaying clear live/reference timestamps for all external data.",
        "Retrieval can be improved with bilingual normalization, synonym dictionaries, embeddings, curated source metadata and an offline evaluation benchmark. Crop recommendations can incorporate validated local agronomic rules and allow experts to review the weighting.",
        "Operational improvements include authenticated farmer accounts, durable database storage, schema migrations, privacy controls, accessibility testing, stronger API validation, robust error handling, observability and rate limits. Field trials should be conducted with agricultural specialists and participating farmers."
    ]},
    {"heading": "CHAPTER 8 - LIMITATIONS AND FUTURE WORK", "sub": "8.3 Validation, governance and responsible rollout", "body": [
        "Before expanding the system to real users, establish an agricultural content review process with qualified experts. Each guidance record should identify its source, region, review date and responsible reviewer. Time-sensitive data should display its timestamp and whether it is live, cached or a local reference.",
        "For disease-image capability, define the intended crops and operating conditions, collect consented and representative data, separate training and evaluation sets by farm or region, report class-level performance, assess calibration and measure performance across device cameras and lighting. The service must be able to abstain when evidence is weak.",
        "For chat and translation, create a bilingual test set reviewed by agricultural practitioners and Telugu speakers. Evaluate factuality, unsupported claims, unsafe dosage suggestions, source relevance and comprehension. Maintain a user-reporting path and a process to remove or correct misleading material.",
        "A limited, supervised pilot should measure usability and failure modes rather than promise yield gains. Expand only after privacy, security, accessibility, operational support and escalation procedures are approved by the host organization and academic mentors."
    ]},
    {"heading": "CONCLUSIONS", "sub": "Project summary and recommendations", "body": [
        "AI Farmer Assistant demonstrates an integrated web application for agricultural information access. Its implementation connects a bilingual interface to a FastAPI backend and offers chat, crop ranking, weather, possible disease responses, scheme and market browsing, profiles and speech-oriented controls.",
        "The work provides a practical foundation for further development, but its trustworthiness depends on truthful feature labeling. The current disease and voice handlers are demonstrations, the language-model default is a mock provider, and data may be reference rather than live. These distinctions must remain visible to users.",
        "The recommended next step is expert-led validation of agricultural content, followed by replacement of stubs, a reviewed data provenance process, privacy and security controls, durable multi-user storage and usability testing with Telugu-speaking farmers. The application should remain an aid to, not a replacement for, local extension services."
    ]},
    {"heading": "ASSIGNMENT(S) GIVEN BY MENTOR", "sub": "To be completed by the student and mentor", "body": [
        "This page is intentionally left as a fill-in record because no mentor assignment log was included in the project repository. Add only assignments actually given during the internship.",
        "Assignment 1: [Describe the assignment, date assigned, expected output and completion status.]",
        "Assignment 2: [Describe the assignment, date assigned, expected output and completion status.]",
        "Mentor remarks: [To be completed by mentor.]   Student signature: ____________________   Date: __________",
        "Additional assignments may be attached as signed pages. Do not claim completion or approval without the mentor's confirmation."
    ]},
    {"heading": "UPSKILLING CERTIFICATES", "sub": "Attach verified certificates, if any", "body": [
        "No certificates were provided with the repository or report request. Insert only certificates actually earned and approved for inclusion.",
        "Certificate 1: [Course / issuing organization / completion date / credential ID, if applicable.]",
        "Certificate 2: [Course / issuing organization / completion date / credential ID, if applicable.]",
        "Place copies of verified certificates after this page or in an appendix. Remove unused placeholders before final institutional submission."
    ]},
    {"heading": "BIBLIOGRAPHY AND REFERENCES", "sub": "Project and technical references", "body": [
        "1. AI Farmer Assistant project source repository: README.md; backend/app/; backend/tests/; data/agriculture/crops_data.json; data/market/prices.json; data/schemes/schemes.json. Local project materials, version supplied for this report.",
        "2. FastAPI documentation, https://fastapi.tiangolo.com/ - API framework concepts and request handling.",
        "3. React documentation, https://react.dev/ - component-based frontend concepts.",
        "4. TypeScript documentation, https://www.typescriptlang.org/docs/ - static typing for frontend code.",
        "5. Open-Meteo API documentation, https://open-meteo.com/en/docs - weather endpoint reference used by the weather service.",
        "6. data.gov.in, https://data.gov.in/ - public data portal referenced by optional mandi-price integration.",
        "7. Government of India scheme portals linked by the application. Verify current eligibility and application details on the relevant official portal.",
        "Agricultural guidance in the local dataset should be checked against current state agriculture department, ICAR/KVK and other officially approved publications before field use."
    ]},
    {"heading": "APPENDIX A - API QUICK REFERENCE AND FINAL REVIEW", "sub": "Selected endpoints, glossary and submission checklist", "body": [
        "GET /health - service liveness. GET /api/v1/health - versioned health response. POST /api/v1/chat - JSON body containing message, language and optional farmer context.",
        "POST /api/v1/crops/recommend - soil_type, season, water_availability and optional location/acres fields. GET /api/v1/weather - latitude, longitude and location query fields. POST /api/v1/disease/analyze - multipart image file.",
        "GET /api/v1/schemes - optional search/category. GET /api/v1/market/prices - optional crop/state. GET /api/v1/profile and POST /api/v1/profile - profile read/update. POST /api/v1/voice/stt and POST /api/v1/voice/tts - demonstration speech endpoints.",
        "The FastAPI OpenAPI page at /docs exposes generated schemas in a running local environment. Refer to the current backend route and schema source for exact required fields.",
        "AI - Artificial Intelligence. API - Application Programming Interface. CORS - Cross-Origin Resource Sharing. DB - Database. FR - Functional Requirement. ICAR - Indian Council of Agricultural Research. KVK - Krishi Vigyan Kendra. MVP - Minimum Viable Product. NPK - Nitrogen, Phosphorus and Potassium. RAG - Retrieval-Augmented Generation. STT - Speech-to-Text. TTS - Text-to-Speech.",
        "Before submission: replace student name, enrollment number, branch, academic year, host organization and mentor names; obtain actual company completion certificate and signatures; verify assignments and certificates; spell-check; confirm pagination and print proof; have the physical copy reviewed by the mentor.",
    ]},
]


def esc(s):
    return s.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def approx_width(text, size):
    factors = {" ": 0.25, "i": 0.23, "l": 0.23, "I": 0.28, "m": 0.82, "w": 0.72,
               "M": 0.82, "W": 0.88, ".": 0.25, ",": 0.25, ":": 0.25, ";": 0.25,
               "!": 0.28, "'": 0.18, "f": 0.33, "r": 0.34, "t": 0.3}
    return sum(factors.get(c, 0.5) for c in text) * size


def wrap_words(text, size, max_width):
    words = text.split()
    lines, line = [], ""
    for word in words:
        candidate = word if not line else line + " " + word
        if line and approx_width(candidate, size) > max_width:
            lines.append(line)
            line = word
        else:
            line = candidate
    if line:
        lines.append(line)
    return lines


def text_cmd(x, y, text, font="F1", size=10, align="left"):
    width = approx_width(text, size)
    if align == "center":
        x -= width / 2
    elif align == "right":
        x -= width
    return f"BT /{font} {size} Tf 1 0 0 1 {x:.2f} {y:.2f} Tm ({esc(text)}) Tj ET\n"


def centered_block(lines, y, font="F1", size=12, gap=19):
    out = ""
    for item in lines:
        if isinstance(item, tuple):
            text, fnt, pts = item
        else:
            text, fnt, pts = item, font, size
        out += text_cmd(PAGE_W / 2, y, text, fnt, pts, "center")
        y -= gap
    return out, y


def draw_diagram(kind):
    out = ""
    if kind == "architecture":
        boxes = [
            (82, 560, 484, 44, "FARMER / WEB BROWSER - React + TypeScript"),
            (82, 478, 484, 44, "FastAPI ROUTERS + Pydantic request / response schemas"),
            (82, 396, 230, 44, "FEATURE SERVICES"),
            (336, 396, 230, 44, "CHAT / RAG / SAFETY"),
            (82, 314, 230, 44, "LOCAL JSON + SQLITE"),
            (336, 314, 230, 44, "OPTIONAL EXTERNAL APIs"),
        ]
        for x, y, w, h, label in boxes:
            out += f"0.25 0.42 0.30 RG 1.2 w {x} {y} {w} {h} re S\n"
            out += text_cmd(x + w / 2, y + 17, label, "F2", 10, "center")
        for x1, y1, x2, y2 in [(324,560,324,522),(324,478,324,440),(197,396,197,358),
                              (451,396,451,358),(312,418,336,418)]:
            out += f"0.25 0.42 0.30 RG 1 w {x1} {y1} m {x2} {y2} l S\n"
            if x1 == x2:
                out += f"{x2-4} {y2+6} m {x2} {y2} l {x2+4} {y2+6} l S\n"
        out += text_cmd(324, 278, "Optional: Open-Meteo | data.gov.in | configured LLM provider", "F3", 9, "center")
    elif kind == "sequence":
        actors = [(130, "Browser UI"), (278, "FastAPI"), (426, "RAG / Safety"), (548, "LLM provider")]
        for x, label in actors:
            out += f"0.25 0.42 0.30 RG 1 w {x-44} 590 88 30 re S\n"
            out += text_cmd(x, 601, label, "F2", 9, "center")
            out += f"0.5 w {x} 590 m {x} 316 l S\n"
        steps = [
            (555, 130, 278, "Question + language"),
            (520, 278, 426, "Safety check / retrieve context"),
            (485, 426, 548, "Prompt + selected language"),
            (450, 548, 426, "Generated or mock response"),
            (415, 426, 278, "Validate + sources"),
            (380, 278, 130, "Answer + advisory"),
        ]
        for y, x1, x2, label in steps:
            out += f"0.6 w {x1} {y} m {x2} {y} l S\n"
            direction = 1 if x2 > x1 else -1
            out += f"{x2-direction*5} {y+4} m {x2} {y} l {x2-direction*5} {y-4} l S\n"
            out += text_cmd((x1+x2)/2, y+5, label, "F1", 8, "center")
    return out


def draw_page(page, number):
    out = "q\n"
    out += "0.1 0.1 0.1 RG 0.8 w 18 18 612 756 re S\n"
    if page.get("kind") == "cover":
        lines = [
            ("A REPORT", "F1", 18),
            ("AI FARMER ASSISTANT", "F2", 17),
            ("BILINGUAL AGRICULTURAL INFORMATION WEB APPLICATION", "F2", 11),
            ("Submitted to Faculty of Science & Technology", "F3", 12),
            ("ICFAI Foundation for Higher Education, Hyderabad", "F2", 12),
            ("", "F1", 10),
            ("In Partial Fulfilment of the requirements for the award of the Degree of", "F3", 11),
            ("BACHELOR OF TECHNOLOGY", "F2", 15),
            ("IN", "F2", 12),
            ("[BRANCH NAME - TO BE COMPLETED]", "F2", 12),
            ("", "F1", 10),
            ("Submitted By", "F1", 12),
            ("[STUDENT NAME]", "F2", 13),
            ("[ENROLLMENT NUMBER]", "F2", 12),
            ("", "F1", 10),
            ("Under the Esteemed Guidance of", "F1", 11),
            ("[UNIVERSITY MENTOR NAME]", "F2", 11),
            ("&", "F2", 11),
            ("[COMPANY MENTOR / SUPERVISOR NAME]", "F2", 11),
            ("", "F1", 10),
            ("At", "F1", 11),
            ("[HOST ORGANIZATION]", "F2", 12),
            ("as part of the Internship Program - II", "F1", 11),
            ("", "F1", 10),
            ("DEPARTMENT OF [BRANCH NAME]", "F2", 11),
            ("ICFAI Tech (ICFAI Foundation for Higher Education)", "F2", 10),
            ("Hyderabad", "F1", 10),
            ("[ACADEMIC YEAR]", "F2", 11),
        ]
        _, y = centered_block(lines, 700, gap=20)
        out += text_cmd(PAGE_W/2, max(110, y-15), "Prepared from the supplied AI Farmer Assistant project repository", "F3", 9, "center")
    elif page.get("kind") == "title":
        lines = [
            ("A REPORT", "F1", 18),
            ("AI FARMER ASSISTANT", "F2", 17),
            ("BILINGUAL AGRICULTURAL INFORMATION WEB APPLICATION", "F2", 11),
            ("Submitted to Faculty of Science & Technology", "F3", 12),
            ("ICFAI Foundation for Higher Education, Hyderabad", "F2", 12),
            ("", "F1", 10),
            ("In Partial Fulfilment of the requirements for the award of the Degree of", "F3", 11),
            ("BACHELOR OF TECHNOLOGY", "F2", 15),
            ("IN [BRANCH NAME]", "F2", 12),
            ("", "F1", 10),
            ("Submitted By", "F1", 12),
            ("[STUDENT NAME] | [ENROLLMENT NUMBER]", "F2", 12),
            ("", "F1", 10),
            ("University Mentor: [NAME]    Company Mentor: [NAME]", "F2", 10),
            ("Host Organization: [NAME]", "F2", 11),
            ("Internship Program - II", "F1", 11),
            ("", "F1", 10),
            ("DEPARTMENT OF [BRANCH NAME]", "F2", 11),
            ("ICFAI Tech (ICFAI Foundation for Higher Education)", "F2", 10),
            ("Hyderabad | [ACADEMIC YEAR]", "F1", 10),
        ]
        centered_block(lines, 690, gap=23)
    elif page.get("kind") in ("certificate", "declaration", "company_certificate", "acknowledgement"):
        kind = page["kind"]
        titles = {"certificate": "CERTIFICATE", "declaration": "DECLARATION",
                  "company_certificate": "INTERNSHIP COMPLETION CERTIFICATE FROM THE COMPANY",
                  "acknowledgement": "ACKNOWLEDGEMENT"}
        out += text_cmd(PAGE_W/2, 698, "DEPARTMENT OF [BRANCH NAME]", "F2", 11, "center")
        out += text_cmd(PAGE_W/2, 660, titles[kind], "F2", 14, "center")
        if kind == "certificate":
            paragraphs = [
                'This is to certify that the report entitled "AI Farmer Assistant: Bilingual Agricultural Information Web Application" is a bonafide work carried out by',
                "[STUDENT NAME] | [ENROLLMENT NUMBER]",
                "in partial fulfilment of the requirements for the award of the degree of Bachelor of Technology in [BRANCH NAME] from ICFAI Tech (ICFAI Foundation for Higher Education), Hyderabad, under our guidance and supervision.",
                "The work presented has been reviewed for academic submission. The final statement of results and originality must be confirmed by the student and the designated mentors before signing.",
                "The report has not been submitted to another University for an award of a degree or diploma, to the best of the student's knowledge."
            ]
            yy = 610
            for p in paragraphs:
                for line in wrap_words(p, 10, 500):
                    out += text_cmd(74, yy, line, "F1", 10)
                    yy -= 18
                yy -= 15
            out += text_cmd(80, 225, "Company Mentor", "F1", 10)
            out += text_cmd(80, 205, "[NAME / COMPANY]", "F2", 10)
            out += text_cmd(410, 225, "University Mentor", "F1", 10)
            out += text_cmd(410, 205, "[NAME / ICFAI TECH]", "F2", 10)
        elif kind == "declaration":
            body = [
                'I declare that the report entitled "AI Farmer Assistant: Bilingual Agricultural Information Web Application" is a record of the project work undertaken by me in the Department of [BRANCH NAME], Faculty of Science & Technology, ICFAI Foundation for Higher Education.',
                "The report is based on the project repository and my internship work. Sources used are acknowledged in the bibliography. Any statements about implementation, testing and limitations are intended to describe the supplied code accurately.",
                "The results embodied in this report have not been submitted to another University or Institute for the award of a degree or diploma, to the best of my knowledge and belief.",
            ]
            yy = 600
            for p in body:
                for line in wrap_words(p, 10, 500):
                    out += text_cmd(74, yy, line, "F1", 10)
                    yy -= 19
                yy -= 12
            out += text_cmd(385, 250, "[STUDENT NAME]", "F2", 11)
            out += text_cmd(385, 230, "[ENROLLMENT NUMBER]", "F1", 10)
            out += text_cmd(385, 210, "Signature: ____________________", "F1", 10)
        elif kind == "company_certificate":
            out += text_cmd(PAGE_W/2, 610, "(To be issued by the company authority)", "F3", 11, "center")
            out += text_cmd(PAGE_W/2, 570, "This page must contain the authentic internship completion", "F1", 11, "center")
            out += text_cmd(PAGE_W/2, 550, "certificate on company letterhead, with authorized signature and seal.", "F1", 11, "center")
            for line, y in [("Student: [NAME / ENROLLMENT NUMBER]", 455), ("Host organization: [COMPANY NAME]", 420),
                            ("Internship period: [START DATE - END DATE]", 385), ("Authorized signatory: ____________________", 275),
                            ("Name and designation: ____________________", 245), ("Company seal: ____________________", 215)]:
                out += text_cmd(100, y, line, "F1", 10)
        elif kind == "acknowledgement":
            body = [
                "I express my sincere gratitude to the faculty and mentors who provided guidance during the Internship Program - II and the development of this project report.",
                "I thank my university mentor, [UNIVERSITY MENTOR NAME], for academic direction and review. I also thank [COMPANY MENTOR NAME] and [HOST ORGANIZATION] for the opportunity, supervision and practical feedback. These names and acknowledgements must be confirmed before final submission.",
                "I am grateful to the Faculty of Science & Technology, ICFAI Foundation for Higher Education, Hyderabad, for the learning environment and institutional support. I also acknowledge the maintainers of the frameworks and public-data services referenced in the bibliography.",
                "Finally, I thank everyone who contributed advice, testing or encouragement. All project-specific implementation statements in this report are based on the supplied repository."
            ]
            yy = 600
            for p in body:
                for line in wrap_words(p, 10, 500):
                    out += text_cmd(74, yy, line, "F1", 10)
                    yy -= 18
                yy -= 12
            out += text_cmd(370, 220, "[STUDENT NAME]", "F2", 10)
            out += text_cmd(370, 202, "[ENROLLMENT NUMBER]", "F1", 10)
    elif page.get("kind") == "contents":
        out += text_cmd(PAGE_W/2, 696, "TABLE OF CONTENTS", "F2", 14, "center")
        entries = [
            ("Title Page and Preliminary Matter", "1-9"),
            ("Chapter 1 - Introduction", "10-15"),
            ("Chapter 2 - Background and Requirements", "16-21"),
            ("Chapter 3 - System Design", "22-29"),
            ("Chapter 4 - Implementation", "30-40"),
            ("Chapter 5 - Integration and Operations", "41-44"),
            ("Chapter 6 - Testing and Evaluation", "45-49"),
            ("Chapter 7 - Deployment and User Guide", "50-52"),
            ("Chapter 8 - Limitations and Future Work", "53-55"),
            ("Conclusions", "56"),
            ("Assignments Given by Mentor", "57"),
            ("Upskilling Certificates", "58"),
            ("Bibliography and References", "59"),
            ("Appendix A - API and submission checklist", "60"),
        ]
        y = 650
        for label, page_range in entries:
            out += text_cmd(78, y, label, "F1", 10)
            out += text_cmd(565, y, page_range, "F1", 10, "right")
            y -= 35
        out += text_cmd(78, 140, "Page numbers refer to the printed page number in this PDF.", "F3", 9)
    elif page.get("kind") == "figures":
        out += text_cmd(PAGE_W/2, 696, "LIST OF FIGURES AND TABLES", "F2", 14, "center")
        items = [
            ("Figure 3.1", "High-level system component diagram", "23"),
            ("Figure 3.2", "Chat request and response sequence", "24"),
            ("Table 3.1", "Technology stack summary", "25"),
            ("Table 3.2", "Selected API endpoint catalogue", "28"),
            ("Table 6.1", "Representative API test cases", "47"),
            ("Table A.1", "API quick reference", "60"),
        ]
        y = 640
        for ref, label, pg in items:
            out += text_cmd(78, y, ref, "F2", 10)
            out += text_cmd(175, y, label, "F1", 10)
            out += text_cmd(565, y, pg, "F1", 10, "right")
            y -= 37
        out += text_cmd(78, 390, "No project screenshots or institutional logos are included because none were supplied.", "F3", 9)
    elif page.get("kind") == "abstract":
        out += text_cmd(PAGE_W/2, 698, "ABSTRACT", "F2", 14, "center")
        abstract = (
            "AI Farmer Assistant is a bilingual web application that organizes selected agricultural information for farmers. "
            "The project combines a React and TypeScript frontend with a Python FastAPI backend. Its features include an agricultural question-and-answer interface, local crop knowledge retrieval, rule-based crop recommendations, weather summaries, possible disease symptom responses, government scheme search, mandi price records, farmer profiles and English/Telugu interaction aids. "
            "Agricultural crop records are stored in JSON and split into overview, irrigation/fertilizer, and disease/pest knowledge chunks. A lightweight local token-overlap search retrieves relevant records for the chat flow. The crop engine ranks dataset crops using soil, season and water availability. Weather requests can use Open-Meteo, and mandi prices can use data.gov.in when configured; local reference data is available as fallback. "
            "The implementation is an MVP. The default language-model provider is a mock response generator, disease results are selected through filename-based rules rather than image inference, speech-to-text returns sample text, and profile/retrieval state is process-local. Therefore responses are not certified agronomic diagnoses or guarantees. The system emphasizes preliminary guidance and consultation with local agricultural experts. "
            "The report documents requirements, architecture, implementation, testing, deployment considerations and limitations, and proposes expert validation, real speech/image providers, stronger bilingual retrieval, durable storage and privacy safeguards as future work."
        )
        y = 640
        for line in wrap_words(abstract, 10, 500):
            out += text_cmd(74, y, line, "F1", 10)
            y -= 18
        out += text_cmd(74, y-20, "Keywords: agricultural information, bilingual interface, FastAPI, React, RAG, crop recommendation, Telugu.", "F2", 10)
    else:
        out += text_cmd(PAGE_W/2, 700, page["heading"], "F2", 13, "center")
        out += f"0 0 0 RG 0.7 w 108 694 m 540 694 l S\n"
        out += text_cmd(74, 666, page["sub"], "F2", 11)
        y = 642
        if page.get("diagram"):
            out += draw_diagram(page["diagram"])
            y = 260 if page["diagram"] == "architecture" else 292
        for paragraph in page.get("body", []):
            if paragraph.startswith("Assignment ") or paragraph.startswith("Certificate ") or paragraph.startswith("Mentor remarks:"):
                font = "F2"
            else:
                font = "F1"
            lines = wrap_words(paragraph, 9.5, 500)
            for line_index, line in enumerate(lines):
                out += text_cmd(74, y, line, font, 9.5)
                y -= 17
            y -= 10
        if y < 46:
            raise ValueError(f"Page {number} content exceeds page bounds by {46-y:.1f} points: {page.get('sub')}")

    out += text_cmd(572, 38, str(number), "F1", 9, "right")
    out += "Q\n"
    return out


def build_pdf():
    if len(PAGES) != 60:
        raise ValueError(f"Expected 60 page definitions, got {len(PAGES)}")
    objects = [None]

    def add_obj(data):
        objects.append(data)
        return len(objects) - 1

    catalog_id = add_obj(b"")
    pages_id = add_obj(b"")
    font_ids = {
        "F1": add_obj(b"<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>"),
        "F2": add_obj(b"<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>"),
        "F3": add_obj(b"<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic /Encoding /WinAnsiEncoding >>"),
    }
    page_ids = []
    for index, page in enumerate(PAGES, start=1):
        stream = draw_page(page, index).encode("ascii")
        content_id = add_obj(b"<< /Length " + str(len(stream)).encode() + b" >>\nstream\n" + stream + b"\nendstream")
        page_id = add_obj(
            f"<< /Type /Page /Parent {pages_id} 0 R /MediaBox [0 0 {PAGE_W} {PAGE_H}] "
            f"/Resources << /Font << /F1 {font_ids['F1']} 0 R /F2 {font_ids['F2']} 0 R /F3 {font_ids['F3']} 0 R >> >> "
            f"/Contents {content_id} 0 R >>".encode("ascii")
        )
        page_ids.append(page_id)
    kids = " ".join(f"{page_id} 0 R" for page_id in page_ids)
    objects[pages_id] = f"<< /Type /Pages /Kids [{kids}] /Count {len(page_ids)} >>".encode("ascii")
    objects[catalog_id] = f"<< /Type /Catalog /Pages {pages_id} 0 R >>".encode("ascii")

    pdf = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
    offsets = [0]
    for obj_num, data in enumerate(objects[1:], start=1):
        offsets.append(len(pdf))
        pdf.extend(f"{obj_num} 0 obj\n".encode("ascii"))
        pdf.extend(data)
        pdf.extend(b"\nendobj\n")
    xref_offset = len(pdf)
    pdf.extend(f"xref\n0 {len(objects)}\n".encode("ascii"))
    pdf.extend(b"0000000000 65535 f \n")
    for offset in offsets[1:]:
        pdf.extend(f"{offset:010d} 00000 n \n".encode("ascii"))
    pdf.extend(
        f"trailer\n<< /Size {len(objects)} /Root {catalog_id} 0 R >>\nstartxref\n{xref_offset}\n%%EOF\n".encode("ascii")
    )
    with open(OUTPUT, "wb") as file:
        file.write(pdf)


if __name__ == "__main__":
    build_pdf()
    print(f"Created: {OUTPUT}")
    print(f"Pages: {len(PAGES)}")
