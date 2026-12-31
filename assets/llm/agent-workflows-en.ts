import type { WorkflowExample, WorkflowRole, WorkflowStep } from './agent-workflows'

export const workflowRolesEn = {
  person: { label: 'Person', analogy: 'Goal and permission', color: '#a06a33' },
  harness: { label: 'Harness', analogy: 'Orchestration / execution software', color: '#366c67' },
  model: { label: 'Brain', analogy: 'Language model (LLM)', color: '#475a9b' },
  tool: { label: 'Tool', analogy: 'Digital senses and hands', color: '#92702d' },
  memory: { label: 'Memory', analogy: 'Files and external storage', color: '#526b45' },
  specialist: { label: 'Specialist', analogy: 'Another model or agent', color: '#795b91' }
} as const

const s = (from: WorkflowRole, to: WorkflowRole, title: string, detail: string, input: string, output: string): WorkflowStep => ({ from, to, title, detail, input, output })
const intake = (prompt: string) => s('person', 'harness', 'The assignment arrives', 'The person decides what is to be done. The application receives the request and creates a task; the language model has not executed anything yet.', prompt, 'A new task, with a goal and available context.')
const context = (tools: string) => s('harness', 'model', 'The harness presents the task to the brain', 'The harness adds relevant context, instructions and a description of authorized tools to the model call.', tools, 'A model prompt: goal, context, possible tool calls and boundaries.')
const reply = (result: string) => s('harness', 'person', 'The result reaches the user', 'The harness delivers the answer, available evidence or file. Successful execution is not inferred solely from what the model says.', result, 'The user can inspect the result and respond if necessary.')
const noTool = (missing: string, consequence: string) => s('harness', 'model', 'A required capability is missing', 'The execution software establishes that the requested tool is unavailable or not permitted. The action is not performed.', missing, consequence)

export const agentWorkflowExamplesEn: WorkflowExample[] = [
  {
    id: 'appointment', label: 'Schedule an appointment', subtitle: 'Calendar and permission', prompt: 'Find a free time for an appointment and add it to my calendar after I approve.',
    insight: 'The brain chooses a suitable time; the calendar integration reads and writes the calendar. Only the authorized tool call actually creates the appointment.',
    steps: [
      intake('Find a free time for an appointment and add it to my calendar after I approve.'),
      context('Available calendar integration; read permission granted, write only after approval.'),
      s('model','harness','The brain requests availability','The model interprets the assignment and proposes a structured call. It does not invent which times are still free.','Goal, desired duration and calendar tool description.','Request: read free and busy time slots.'),
      s('harness','tool','The harness consults the calendar','The harness checks read permission and calls the calendar API.','Date range and authorized calendar.','An authorized read request.'),
      s('tool','harness','The calendar supplies observations','The calendar API retrieves actual availability. The result is external information, not an answer from the model weights.','Calendar items within the range.','Fictional example: Tuesday 14:00 and Wednesday 10:00 are free.'),
      s('harness','model','The brain compares the options','The harness adds available time slots to a new model call. The model can consider desired duration and preferences.','Available times and preferences.','A proposal: Tuesday at 14:00.'),
      s('harness','person','The harness asks for approval','A proposed time slot is not automatically an appointment. The harness organizes explicit confirmation.','Proposal from the model.','Book Tuesday at 14:00?'),
      s('person','harness','The person confirms','The user grants permission for this specific appointment. The harness records approval.','Approval of time, duration and any invitees.','Permission for the requested write action.'),
      s('harness','tool','The appointment is created','Only now does the harness call the calendar write function with validated arguments.','Approved appointment details.','Request to the calendar API to save the appointment.'),
      s('tool','harness','The calendar confirms execution','The calendar returns an event ID and status. The harness can also verify the saved time.','Write-call result.','Appointment saved; verified time and event ID.'),
      reply('Confirmation with time and calendar result.')
    ],
    alternative: { label: 'No approval', at: 7, steps: [
      s('person','harness','The user does not approve','The user does not want to book the proposed time. The harness does not permit a write call.','Rejection of the proposal.','The calendar remains unchanged.'),
      reply('The proposal was not booked. The user can choose another time.')
    ] }
  },
  {
    id: 'web', label: 'Find current information', subtitle: 'Search engine, pages and sources', prompt: 'Find out what was announced today about a topic and summarize the current information with sources.',
    insight: 'The search engine and browser make current information observable. The brain selects, compares and formulates; summarization is not the same as independent verification.',
    steps: [
      intake('Find out what was announced today about a topic and summarize the current information with sources.'),
      context('Current date, available search and web-page reading tools, request for sources.'),
      s('model','harness','The brain formulates search queries','The language model recognizes that current facts are needed. It can select search terms, consider variants and decide which sources seem relevant.','Topic, date and desired information.','One or more targeted search queries.'),
      s('harness','tool','The harness initiates a web search','The harness validates the search call. A search service examines an index; a separate search tool may also consult live data sources.','Search terms and possible date filters.','An executed search request.'),
      s('tool','harness','The search service returns results','The service returns titles, links, extracts and available date information, for example. A search extract is not necessarily the complete source.','Results from the search index.','A list of candidate sources and links.'),
      s('harness','model','The brain chooses sources to open','The harness supplies the results; the model selects relevant sources, such as an original publication and an independent source.','Titles, extracts and links.','Request to retrieve selected pages.'),
      s('harness','tool','Web pages are retrieved and read','A browser or retrieval tool opens the pages, processes available text and can select relevant passages. Some pages are inaccessible or contain outdated information.','Selected links.','Page content, location, publication date and any access errors.'),
      s('harness','specialist','An additional model can process lengthy texts','When sources are numerous or long, the harness may give parts of the text to an additional model or agent to find or summarize relevant information. This is a possible optimization, not a required step in every system.','Selected passages with source labels.','Assignment to gather relevant claims and locations.'),
      s('specialist','harness','The specialist returns findings','The specialist supplies a structured summary with original source references. The harness retains a traceable connection with the page content.','Processed text extracts.','Findings per source, including uncertainties and locations.'),
      s('harness','model','The brain compares findings','The primary model receives relevant source content, dates and any summaries. It can identify disagreements, formulate additional queries and explain uncertainty.','Source content, summaries, links and publication dates.','An answer linking sources to claims.'),
      reply('Summary with source links, dates and any outstanding uncertainties.')
    ],
    alternative: { label: 'No internet access', at: 3, steps: [
      noTool('No authorized search or web tool.','No current internet information has been retrieved.'),
      s('model','harness','The brain reports the limitation','The model can explain general background knowledge but must not pretend to have checked current news.','No current sources.','A qualified answer or request for a source.'),
      reply('Current facts could not be verified; general explanation or a request for sources.')
    ] }
  },
  {
    id: 'pdf', label: 'Create a PDF document', subtitle: 'Content, layout and rendering', prompt: 'Create a polished PDF document with an overview of our agreements.',
    insight: 'The model devises and edits the content; code or document software turns it into a real PDF file. Rendering and verification are separate actions.',
    steps: [
      intake('Create a polished PDF document with an overview of our agreements.'),
      context('Provided agreements, desired formatting, document and file functions.'),
      s('model','harness','The brain develops the content','The model creates a structure and writes the text. It can generate a document description, formatting instructions or code, but this is not yet a PDF file.','Agreements, audience and desired formatting.','A design with sections, text and formatting.'),
      s('harness','tool','Document software receives the assignment','The harness supplies content and formatting to a document library or HTML-to-PDF renderer, for example.','Document structure, fonts and page settings.','A validated rendering request.'),
      s('tool','harness','The renderer creates a PDF','The software calculates lines, page breaks and graphic elements and writes the binary file.','Render request and available assets.','A PDF file with a file path and page information.'),
      s('harness','tool','The harness inspects the result','The harness can extract PDF text and render pages as images to check for missing content, overflow or incorrect breaks.','The generated PDF file.','Page images and technical check results.'),
      s('harness','model','The brain assesses the result','The model receives the check information and potentially page images. It can propose a correction, after which the harness can render again.','Rendered pages, text and possible errors.','An assessment or request for a new version.'),
      s('harness','memory','The final version is stored','A file service stores the verified PDF and returns a reference. Storage differs from memory in the model weights.','Verified PDF file.','A stored file with a usable download reference.'),
      reply('A downloadable PDF document; any remaining limitations are disclosed.')
    ],
    alternative: { label: 'No PDF renderer', at: 3, steps: [
      noTool('No working PDF rendering function is available.','A real PDF file cannot be created.'),
      reply('The drafted text and structure are returned; no PDF was created.')
    ] }
  },
  {
    id: 'spreadsheet', label: 'Analyze data', subtitle: 'Spreadsheet and computation', prompt: 'Analyze my spreadsheet and compare totals and notable differences.',
    insight: 'Spreadsheet contents are external information. A computational tool can perform exact numerical calculations; the brain explains what the numbers mean.',
    steps: [
      intake('Analyze my spreadsheet and compare totals and notable differences.'),
      context('Supplied file and authorized spreadsheet and calculation tools.'),
      s('model','harness','The brain proposes an analysis method','The model determines which tables and quantities are needed and requests the actual data.','Question and file reference.','Request to read structure, column names, data types and relevant values.'),
      s('harness','tool','The spreadsheet is read','A spreadsheet library reads cell contents and formula results where available.','Authorized file.','Tables plus information about missing or invalid values.'),
      s('harness','model','The harness supplies structured data','The model receives an overview of the contents and can determine which comparisons make sense.','Columns, units and data quality.','A plan for totals and comparisons, with explicit assumptions.'),
      s('harness','tool','The computation tool performs the analysis','A calculation function or script calculates totals and differences. The software can make computations reproducible and verifiable.','Selected data and calculation rules.','Computed values, errors and any charts.'),
      s('harness','model','The brain interprets the results','The model writes an understandable explanation of the calculated results, checks that statements match the numbers and identifies uncertainties.','Results, units and data quality.','Conclusions with supported comparisons.'),
      reply('An analysis with calculated totals, differences and relevant limitations.')
    ],
    alternative: { label: 'File unavailable', at: 3, steps: [
      noTool('The file has not been supplied or cannot be read.','No data has been retrieved or calculated.'),
      reply('Request to supply the spreadsheet or grant access; no invented numbers.')
    ] }
  },
  {
    id: 'code', label: 'Modify software', subtitle: 'Repository, changes and tests', prompt: 'Find the cause of a software bug, modify the code and test the solution.',
    insight: 'The LLM can understand code and propose changes. The editor, compiler, test environment and version control provide executable changes and verifiable evidence.',
    steps: [
      intake('Find the cause of a software bug, modify the code and test the solution.'),
      context('Repository, assignment, restricted write and execution permissions.'),
      s('model','harness','The brain chooses an initial investigation','The model reasons about possible causes and requests relevant source files and logs. It need not already know the correct cause.','Error message and project context.','Request for relevant code and test information.'),
      s('harness','tool','The repository and logs are read','The harness uses authorized reading functions to retrieve current files, history and error messages.','File paths, search query and log references.','Actual code excerpts and test or runtime output.'),
      s('harness','model','The brain formulates a targeted change','The model uses observations to form a hypothesis and generate a patch with a test proposal.','Code, logs and project rules.','A concrete patch and test request.'),
      s('harness','tool','The editor modifies the code','The execution software checks write authority and applies the patch in a workspace or branch.','Approved patch.','Changed files and an inspectable diff.'),
      s('harness','tool','Compiler and tests check the code','The harness starts the relevant build and tests in the available environment. The test software determines the actual outcomes.','Modified code and test request.','Test results, error messages and exit status.'),
      s('harness','model','The brain evaluates the test results','The model analyzes what the tests do and do not establish. On failure it can propose another change; on success it can substantiate the solution.','Build and test results.','Summary of the change, evidence and outstanding risks.'),
      reply('Executed changes and test status; any review or publication follows separately.')
    ],
    alternative: { label: 'No write permission', at: 5, steps: [
      noTool('The repository is read-only.','The patch was not applied; no modified code was tested.'),
      reply('Findings and proposed patch, explicitly noting that execution is still required.')
    ] }
  },
  {
    id: 'image', label: 'Create an illustration', subtitle: 'Another generative model', prompt: 'Create an illustration for an article about language models.',
    insight: 'An image model can generate pixels. The language model translates the intention into an assignment, assesses the result where possible and cooperates with the rest of the system.',
    steps: [
      intake('Create an illustration for an article about language models.'),
      context('Article context, desired style and available image-generation function.'),
      s('model','harness','The brain translates the intention into an image prompt','The model can describe composition, style and relevant features and formulate an appropriate assignment.','Theme, purpose and visual requirements.','A concrete image prompt.'),
      s('harness','specialist','The harness calls an image model','The execution software sends the image prompt to a specific image-generation model with selected settings.','Image prompt and output format.','An assignment for the image-generation model.'),
      s('specialist','harness','The image model generates the image','The specialized model produces the image. This is not a direct result of the primary LLM’s text-token output.','Image prompt.','A generated image.'),
      s('harness','model','The result is returned to the brain','If visual input is available, the LLM can assess content and composition, for example. Otherwise a person or other verification function can do this.','Image, original assignment and any check information.','An assessment or request for a new version.'),
      s('harness','memory','The selected image is stored','The harness stores the image file and returns a reference.','Selected image and metadata.','A stored image for use in the article.'),
      reply('The illustration, potentially with an explanation of decisions and limitations.')
    ],
    alternative: { label: 'No image model', at: 3, steps: [
      noTool('No image-generation model is available.','No pixels have been generated.'),
      reply('A useful image description, but no claim that an image was produced.')
    ] }
  },
  {
    id: 'memory', label: 'Remember something', subtitle: 'External memory and a later session', prompt: 'Remember that I prefer a factual, scientific style for reports.',
    insight: 'The preference need not enter the model weights. With permission, the application can retain it and later present it to the same or another model.',
    steps: [
      intake('Remember that I prefer a factual, scientific style for reports.'),
      context('User preference and an available memory function.'),
      s('model','harness','The brain recognizes a lasting preference','The model interprets the request as a wish to preserve a specific preference and can formulate a structured memory request.','Explicitly stated preference.','Request to store a user preference.'),
      s('harness','memory','The harness stores the information','The application checks whether storage is authorized and writes the information to external storage. The model weights do not change.','Authorized preference and user identity.','A stored memory record.'),
      s('memory','harness','The memory system confirms storage','The memory system reports whether storage succeeded.','Storage result.','Confirmation or error message.'),
      s('person','harness','A new task begins later','In a subsequent session the user requests a report; the model call need not contain the old conversation.','A new report assignment.','A new task for which relevant preferences can be retrieved.'),
      s('harness','memory','The harness requests relevant memories','The storage or search function selects data relevant to the new task and user according to configured rules.','New task and authorized memory search.','The previously saved style preference.'),
      s('harness','model','The brain receives the preference again as context','The application supplies the preference to the model. The model can adapt its new response without having been retrained.','Report assignment and retrieved preference.','A report that takes the preference into account.'),
      reply('A report in the desired style; memory and model weights remain distinct.')
    ],
    alternative: { label: 'Memory disabled', at: 3, steps: [
      noTool('Durable memory storage is unavailable or not permitted.','The preference was not permanently stored.'),
      reply('The preference can be used during this conversation but is not guaranteed to be remembered in a later session.')
    ] }
  },
  {
    id: 'research', label: 'Research with a team', subtitle: 'Delegation and independent review', prompt: 'Investigate a complex question and have the findings reviewed by different agents.',
    insight: 'Multiple agents make separate model calls, exchange explicit results and can divide specialized work. They do not automatically share internal states.',
    steps: [
      intake('Investigate a complex question and have the findings reviewed by different agents.'),
      context('Research question, available sources, authorized specialists and quality criteria.'),
      s('model','harness','The coordinating agent divides the work','The model proposes bounded research tasks, for example finding primary sources, testing arguments and seeking counterevidence.','Research question and desired reliability.','Task descriptions with intended results.'),
      s('harness','specialist','The harness initiates specialist assignments','The harness can organize multiple separate model calls or agent loops. Each specialist receives its own instructions, context and authorized tools.','Subtasks and access constraints.','Multiple bounded assignments.'),
      s('specialist','harness','Specialists investigate and report','Specialists use their own context and any available tools to gather results. They return findings, sources and uncertainties.','Bounded research questions.','Multiple partial results with source references.'),
      s('harness','memory','Shared results are recorded','The harness can store partial results in a shared workspace so that other agents can retrieve the information.','Partial results and metadata.','A shared, traceable research state.'),
      s('harness','model','The brain integrates the results','The coordinating agent receives reports and produces a coherent synthesis. It can identify contradictions and request further research.','Partial results, source information and uncertainties.','Draft research with outstanding questions.'),
      s('harness','specialist','The harness requests a separate review','A reviewer receives a bounded review assignment and access to relevant evidence. The reviewer can be another model, a test or a person.','Draft, sources and acceptance criteria.','Review with confirmations, discrepancies and missing evidence.'),
      s('harness','model','The brain processes the review','The coordinating model uses the review to correct the synthesis and clarify remaining uncertainties.','Review and any additions.','A revised research result.'),
      reply('Integrated research with sources, checks and explicit limitations.')
    ],
    alternative: { label: 'No additional agents', at: 3, steps: [
      noTool('No additional agents are available.','Subtasks have not been independently assigned to other agents.'),
      s('model','harness','The brain chooses a more limited approach','The primary model can break the question down and, if tools are available, perform its own partial analyses. That is not independent multi-agent review.','Research question and available capabilities.','An adapted approach with less independent scrutiny.'),
      reply('Research with explicit disclosure that a second, independent agent review is missing.')
    ] }
  }
]
