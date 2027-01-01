---
title: How Does an LLM Work?
description: "From a trained brain to cooperating AI agents: how language models learn and reason, and what senses, memory, tools and orchestration add."
date: '2026-12-31'
tags:
- AI
- Cognitive Science
- Technology
translationKey: how-large-language-models-work
articleRelations:
  - type: complements
    article: beyond-guardrails
  - type: complements
    article: ai-can-win-while-the-ai-bubble-bursts
  - type: complements
    article: who-owns-ai-knowledge-layer
  - type: complements
    article: beyond-pattern-recognition
  - type: complements
    article: theory-of-consciousness
featuredImage: /images/artikelen/llm/digital-brain-en.webp
featuredImageAlt: A glass LLM and harness connected to input and memory, followed by validation, authorization, an executor and external tools with a feedback loop.
featuredImageFocalPoint: 50% 50%
summary: "Imagine an exceptionally well-trained brain. It can understand a question, make connections, reason and formulate an answer. Yet it cannot see what is happening around it, hold anything or perform an action on its own. This is a useful way to understand a language model in isolation. The digital assistant we use only emerges when we give that brain digital senses, external memory, tools and orchestration."
summaryVisual: llm-system-map
summarySections:
  - heading: "1. The brain receives an education"
    paragraphs:
      - "A large language model (LLM) is not a collection of ready-made answers. It is a neural computational model containing a very large number of adjustable numbers, called weights. Together, they determine what the model does with the information it receives."
      - "During training, the model reads enormous quantities of text examples and learns, among other things, what piece of text is likely to follow. When its prediction is wrong, the weights are adjusted slightly. After many such steps, the model has learned not just language patterns but also knowledge, relationships and ways of combining information. Additional training with examples and feedback helps it answer questions, follow instructions and solve problems."
  - heading: "2. How the brain processes a question"
    paragraphs:
      - "When you ask a question, the text is broken into small units (tokens) and converted into numbers. Those numbers pass through many successive layers of the neural network. In each layer the model can combine information from different parts of the text. For example, when interpreting the word 'bank', it can take the rest of the sentence into account: is it about money or the edge of a river?"
      - "A transformer, the architecture underlying many LLMs, does this using two important kinds of computation. The first gathers relevant information from the context (attention). The second further processes and combines that information (feed-forward). Each subsequent layer can build on the output of the previous one. Eventually the model calculates which next token is likely. The selected token is appended to the text and the process begins again until the answer is complete."
  - heading: "3. Predicting an answer is not the same as merely guessing"
    paragraphs:
      - "For a simple example, when asked what colour the fourth planet from the Sun is, a model can first establish the connection with Mars and then infer the colour. That intermediate step need not appear in the visible answer. Producing the next token is how the answer emerges, but it does not tell us everything about the computations that precede it internally."
      - "Some models can also spend additional computation time on a difficult question, for example by generating intermediate steps, trying a different approach or checking a result. Research is revealing more about these internal mechanisms, but we do not yet understand every computation precisely. A convincing answer is no guarantee of correctness, and such abilities do not in themselves establish consciousness."
  - heading: "4. Knowing, remembering and learning are different"
    paragraphs:
      - "Imagine telling the brain what you have named a new project. It can use that information immediately while you are talking to it. That does not mean it has changed its training. During an ordinary LLM call, the learned weights usually remain the same. The current question and conversation form temporary context, like a sheet of working paper in front of the brain for one task. The model can use that information without altering the skills acquired during training."
      - "If the application stores the project name in a note or database, it can present that information to the model again during a later task. This is external, durable memory, like a notebook you can consult next time. The system can thus reuse new experiences without retraining the brain itself. Research also explores models that can actually record new knowledge or skills in their internal state or weights during use. That is a different and more difficult kind of learning."
  - heading: "5. The senses: a connection to the world"
    paragraphs:
      - "A brain can only interact with the world if information reaches it. For a digital assistant this might be your typed question, images from a camera, sound from a microphone, documents or data retrieved from an information system. Multimodal models can process several types of input, but they must still actually receive or retrieve that information."
      - "It is therefore important to distinguish what a model learned during training from what it can actually observe at the time of a question. A more powerful brain does not automatically have access to today's news, your calendar or your files. The application must provide that access separately."
      - "If you ask the assistant what is happening in the news, the language model can first work out which search queries are needed. The harness sends them to a search engine. It returns titles, short text extracts and links, for example. The agent can then have relevant pages opened and retrieve the original text."
      - "When there are many or lengthy texts, the execution software can divide them into smaller pieces, search for specific passages or ask another model to summarize them. The language model receives the relevant results, can compare sources and formulate follow-up queries, and ultimately produces an answer with source references. It has not automatically incorporated the new facts into its training; they have been made available for this particular task."
  - heading: "6. Hands and tools: from thinking to doing"
    paragraphs:
      - "A model in isolation can work out that an appointment should be added to your calendar, but it cannot actually schedule it on its own. A tool such as a calendar integration is needed. Similarly, search engines, calculators, databases and other software enable the model to retrieve information, calculate accurately or change something in the real world."
      - "The model can specify which function it wants to use and with what data. The execution software must then check whether the action is allowed, call that function and return the result to the model. The outcome of an action thus becomes a new observation. Being able to conceive of an action is different from being authorized to perform it."
      - "AI does not have to be at the controls itself. You can also ask AI to write ordinary software that follows predetermined rules. Consider a program that prevents a payment when the required approval is missing. People and other AI systems can review the rules, code and tests before the program enters service. The program can then execute those rules without a language model having to decide afresh what is allowed. Especially in critical systems, this can substantially reduce risks: it becomes easier to investigate what the program does and why, although the rules and software still need checking. This also suggests a focus for legislation: which critical decisions may an AI system make independently, and what verifiable safeguards should be required?"
  - heading: "7. Orchestration: how an agent emerges"
    paragraphs:
      - "The software surrounding the brain that connects memory, senses and tools and organizes the steps of a task is often called a harness. Together with the model, this environment makes it possible to pursue a goal: gather information, make a decision, perform an action and check what happened. We call such a configured task executor an AI agent."
      - "For example, ask an agent to find a suitable time for an appointment. The agent can consult your calendar, compare available times and make a proposal. If you grant permission and the tool is available, it can schedule the appointment and check whether it succeeded. The model provides the intelligence to interpret the situation; the harness organizes execution, and the person or organization determines the goal and boundaries."
  - heading: "8. From one agent to a cooperating team"
    paragraphs:
      - "Just as with people, multiple agents can fulfil different roles. In a research project one agent might collect sources, another check the claims and a third process the results. They may use the same language model or different ones, while each receives its own task and relevant information. They can cooperate through shared documents, messages and tools, with orchestration bringing the whole together."
      - "More agents do not automatically make a system smarter or more reliable. A team requires effective information transfer, error detection and clarity about who may perform which action. The quality of the organization surrounding the brain is therefore at least as relevant as the quality of the brain itself."
keyPoints:
  - "The LLM is the trained computational model: the brain. It processes information and can reason, but in isolation it has no independently acting body."
  - "A digital assistant emerges by connecting the brain to senses, memory, tools and execution software."
  - "In an agent, these components are organized around a goal. In a team, multiple agents cooperate; permissions, checks and responsibility remain essential."
  - "AI can help design and build auditable software without having to make critical decisions itself during execution."
modelComponent: llm-agent-workflow
modelLimitations:
  - "These are schematic examples of task execution, not real tool calls or a record of the model's internal computations."
  - "The precise steps, permissions and division of work vary by application. An additional specialist or check is not always necessary or available."
plainLanguage:
  title: From language model to digital assistant
  intro: "Imagine an exceptionally well-trained brain, but without eyes, ears or hands. It can understand a question, make connections and devise a solution, but it cannot independently observe what is happening in the world or change anything there. This is a useful way to understand a language model. Only when we give it a digital body and assign it a task does an assistant emerge."
  sections:
  - heading: Educating the brain
    paragraphs:
    - "During training, a language model learns from enormous quantities of text. The computer converts text into numbers. By repeatedly practising predicting the next piece of text, the model learns language, relationships and ways of combining information. Like someone who starts work after completing an education, it can apply these learned abilities to questions and problems it has never encountered before."
  - heading: Eyes and ears to observe the world
    paragraphs:
    - "People use their eyes and ears to obtain new information. A digital assistant has different senses: your typed question, images, sound, documents or data from a connected information system. If you ask about today's news, for example, the assistant must use a search engine, have the retrieved pages read and compare relevant information. The language model does not know from its training alone what happened today."
  - heading: Working memory and a notebook
    paragraphs:
    - "A person can keep information in mind temporarily and write things down to retrieve later. An AI assistant can similarly use information in the current conversation as a kind of temporary working memory. The application can also store your preferences and earlier agreements in a digital notebook, for example, so that information can be presented to the brain again when you ask a future question. This is different from retraining the brain itself."
  - heading: Hands, tools and orchestration
    paragraphs:
    - "A doctor, carpenter or office worker can only achieve something with their knowledge if they have access to the right instruments. A digital assistant also needs tools: a calendar to schedule an appointment, a calculator to compute figures precisely or document software to create a PDF file, for example. The language model can work out which tool is needed, but the connected software actually performs the action."
    - "The software that organizes the whole is called a harness. It supplies the assignment and necessary information to the brain, manages access to tools and checks what comes back after execution. Think of it as the connection between a brain and the rest of the body, supplemented by the rules and procedures of a workplace. This allows an AI assistant to work on a task across several steps."
  - heading: A digital employee with a job and permissions
    paragraphs:
    - "Just as people can work in different professions, the same language model can be assigned a role such as researcher, programmer or administrative assistant. An AI agent is such a digital task executor: a brain with an assignment, instructions, tools and boundaries. A researcher primarily needs access to sources and documents, a programmer to code and tests, and an administrative assistant to a calendar and possibly email."
    - "Someone authorized to suggest an appointment is not automatically authorized to book it, and certainly not to make a payment. The organization determines the job's responsibilities, what permissions are needed and which actions require human approval. The software must actually enforce those boundaries. Knowing how to do something does not mean you are allowed to do it."
  - heading: AI can build software without being at the controls
    paragraphs:
    - "AI can help write a program that always applies the same established rules. Consider a system that executes a payment only if the necessary approval is present. People and other AI systems can review the rules, code and tests before the program enters service. The language model then does not have to decide afresh what should happen each time. In critical systems this can make execution easier to verify, although the conventional software must also be carefully tested."
  - heading: From one employee to a team
    paragraphs:
    - "Just as different people cooperate in a workplace, multiple agents can each have a separate task. One finds sources, another reviews the facts and a third writes the report. They can pass information and results to one another. More agents are not automatically better: effective division of work, reliable information, clear permissions and verification remain necessary. The person or organization retains responsibility for the goal and boundaries."
  takeaway: "A language model is the trained brain; an AI agent emerges only when we give the brain senses, memory, tools, orchestration and a task with clear permissions."
draft: false
outlineNotes:
- heading: 'The guiding metaphor: a brain without a body'
  detail: Imagine an exceptionally well-trained brain that cannot see outside, touch anything or access the world around it independently.
- heading: '1. The brain: from neurons to learned behaviour'
  detail: The basic building block of deep neural networks is a mathematical operation with adjustable numbers.
- heading: '2. From senses to brain: language as numerical input'
  detail: To make the connection between sensory input and the brain concrete, this diagram shows the entire process from text to answer.
- heading: '3. Inside the brain: what does a transformer layer do?'
  detail: In a typical decoder-only transformer, vectors for all token positions are processed through a succession of blocks.
- heading: '4. From brain to answer'
  detail: The final transformer layer produces a numerical representation.
- heading: '5. Education: how an LLM is trained'
  detail: A collection of data is prepared and processed into token sequences.
- heading: '6. Inside the brain: how does reasoning emerge?'
  detail: The next token is not necessarily the result of simple word statistics.
- heading: '7. Memory and learning: what changes after training?'
  detail: Apart from lacking its own senses and body, a conventional LLM has another important limitation. It is generally a frozen network once training is complete.
- heading: '8. The digital body: senses, memory and tools'
  detail: So far we have looked mostly inside the brain, at how the transformer learns, computes, writes and reasons.
- heading: '9. Agents, harnesses and cooperation'
  detail: A brain can formulate a decision. An AI assistant can then implement it if the application provides the necessary functions.
- heading: '10. What do we understand, and what remains unknown?'
  detail: A modern LLM can formulate an incorrect answer very convincingly.
- heading: '11. A brief history of LLMs'
  detail: Developments build on one another.
- heading: '12. Current state of the art — December 2026'
  detail: Research in the past six months has focused not only on better performance but also on understanding and developing internal computational processes and the environment in which models operate.
- heading: 'The most accurate summary'
  detail: An LLM is a large learned computational system, typically based on a transformer or a related architecture.
---

## The guiding metaphor: a brain without a body

Imagine an exceptionally well-trained brain that cannot see outside, touch anything or independently access the world around it. It can process information, reason and formulate an answer. But without someone supplying information and running its computations, it undertakes nothing.

This is a useful metaphor for a trained **Large Language Model (LLM)** in isolation. An LLM is actually a neural computational model: a network with learned parameters that processes input and usually generates tokens. In conventional inference, the learned weights remain fixed. Even so, with that training it can solve an enormous variety of new problems. The brain in our analogy becomes a digital assistant only when we connect it to the missing components.

::LlmVisual{visual="visual-01" locale="en"}
::

There are six functions in this map. **The brain** provides the learned capacity to process information; the **senses** supply the input. **Memory** retains available knowledge and experiences, while **tools** can turn an answer or plan into an actual computation or action. **Orchestration** connects these components and organizes the task. The **person or organization** establishes the goal, boundaries and responsibility.

An agent is not a new type of brain cell within the LLM, but a configured digital task executor that uses this whole system. We therefore begin with the brain, move on to its training and capacity to learn, and then build up the digital body and the agent.

- **[1–4 · Brain and senses](#_1-the-brain-from-neurons-to-learned-behaviour)** — How numerical representations, transformer layers and token production work.
- **[5–7 · Education and memory](#_5-education-how-an-llm-is-trained)** — How knowledge arises, how the model reasons and how new experiences may be retained.
- **[8 · The digital body](#_8-the-digital-body-senses-memory-and-tools)** — How input, memory, tools and permissions are connected.
- **[9 · Orchestration, agents and cooperation](#_9-agents-harnesses-and-cooperation)** — How the harness manages a task and multiple agents form a team.

## 1. The brain: from neurons to learned behaviour

*[Guiding metaphor: brain](#fig-kapstok) — What the trained neural core consists of.*

The basic building block of deep neural networks is a mathematical operation with adjustable numbers. A simple artificial neuron combines input values with weights, adds a bias and applies an activation function. It has no human intelligence in isolation. Millions or billions of such computations can together form a rich function.

::LlmVisual{visual="visual-02" locale="en"}
::

::LlmVisual{visual="visual-03" locale="en"}
::

A network with billions of parameters does not necessarily have billions of separate neurons. A densely connected layer, for example, may already contain many parameters because every input component can be connected to every output component. Together the parameters form the model weights, stored in files and loaded into the memory of accelerators such as GPUs or TPUs.

## 2. From senses to brain: language as numerical input

*[Guiding metaphor: senses → brain](#fig-kapstok) — How supplied text is converted into representations.*

To make the connection between sensory input and the brain concrete, this diagram shows the entire process from text to answer. The following chapters examine the components one by one.

::LlmVisual{visual="visual-04" locale="en"}
::

### Tokenization

Computers do not process words the way people do. A tokenizer translates text into a sequence of integers, the token IDs. A vocabulary often includes frequently used word fragments and symbols; rare words may be split up. The exact segmentation depends on the model. A token is therefore not the same as a word. [2]

### Embeddings and meaning

A token ID usually refers to a learned vector, and every vector has a large number of numerical components. This is called an embedding. Related words and concepts can acquire structural relationships in such a space. The initial vector, however, is not yet a definitive meaning in context: the transformer repeatedly updates it in subsequent layers.

::LlmVisual{visual="visual-05" locale="en"}
::

This is a major difference from a dictionary. Not only the identity of a word but also information about the surrounding context determines the internal state. Positional information is also necessary: *the dog bites the man* means something different from *the man bites the dog*. The original transformers added positional encodings; many modern variants use other techniques, such as rotary position embeddings (RoPE). [1,3]

## 3. Inside the brain: what does a transformer layer do?

*[Guiding metaphor: brain](#fig-kapstok) — How the core combines and transforms information internally.*

In a typical decoder-only transformer, vectors for all token positions are processed through a succession of blocks. Each block contains two core operations: causal self-attention and a feed-forward network. They combine and transform information, while residual connections provide a path for the existing representation. [1]

### Attention: which information matters?

The meaning of the following sentence depends on information that appeared earlier. In *The pianist played a tango and he ...*, earlier words must be able to contribute to the processing of *he*. Attention provides a learned mechanism for retrieving information from other positions. In an autoregressive model, positions may use only themselves and earlier positions; future tokens are masked.

::LlmVisual{visual="visual-06" locale="en"}
::

Technically, the network produces three vectors for every token: a **query** (what matters here?), a **key** (what match might this position provide?) and a **value** (what information can be transferred?). Queries and keys are compared; the resulting attention weights determine how the values are combined. Several heads can process different relationships simultaneously.

::LlmVisual{visual="visual-07" locale="en"}
::

### Feed-forward networks: what do we do with the information?

In conventional transformer blocks, a feed-forward network, often called an MLP, follows attention. It performs a learned nonlinear transformation at each position, often expanding to a larger internal dimension and then returning to the original one. This enables it to process combinations of properties that a single linear transformation could not express. Modern models also use gated variants or multiple selectively activated networks.

::LlmVisual{visual="visual-08" locale="en"}
::

Because many such blocks follow one another, a model can form a concept in an earlier layer and use it in a later layer for another operation. Layers do not, however, have fixed universal duties. Functions may be distributed across many neurons, heads and layers; different computational circuits can overlap.

### What does a transformer block do in practice?

The term *vector transformation* remains abstract until we show what substantive function it can serve. Think of a transformer block as a small learned computational step in a larger program. Attention brings information from other token positions to the current position; the feed-forward network can then compute new combinations and features using the information that is present. The results supplement the existing representation. This is not a strict division of labour between attention and knowledge, but a useful way of understanding their different mathematical functions.

#### Example A — retrieving and combining information

Suppose the input contains two facts: "Box A is red. Box B is blue." We then ask for the colour of box A or B. A model must connect the correct object in the question with relevant information in the earlier text. Below we make this process concrete using a heavily simplified network of only a few dimensions.

:::ModelDisclosure{title="Attention and feed-forward: work through the computation" description="Choose a target and follow the attention weights and activations." locale="en"}
::LlmVisual{visual="visual-09" locale="en"}
::
:::

This illustrates why the order matters. An MLP can compute something at each position with information that attention has just brought in from other positions. The example does not claim that real models contain precisely one red neuron or one blue neuron. The combinations of internal features arise during training, are usually distributed across many components and can be implemented through gated activations and other circuits.

#### Example B — learning to use a pattern without new training

One empirically investigated example of cooperation between transformer layers is the mechanism of *induction heads*. Researchers discovered in small attention networks that two attention heads can together perform a simple in-context operation. When the sequence [A][B] appeared earlier, a subsequent [A] can encourage the prediction of [B], even if the A and B tokens were chosen arbitrarily. [30]

::LlmVisual{visual="visual-10" locale="en"}
::

The substantive implication matters: the model can use a relationship that has just arisen in the prompt without a programmer explicitly defining that relationship or the model being retrained. This provides a concrete form of in-context learning. It does not explain every form of in-context learning; it is an example of a discovered mechanism.

#### Example C — applying a learned concept to a follow-up question

What does the transformer know about the world, and how can it apply that knowledge? Feed-forward networks can contain learned associations. Research into transformer MLPs found that internal keys are linked to text patterns and that the corresponding values contribute to the eventual token preference. In combination with attention and other operations, such associations can be applied in a new context. This is a useful experimental interpretation, not a claim that all facts are stored in isolated MLP neurons. [31]

::LlmVisual{visual="visual-11" locale="en"}
::

::LlmVisual{visual="visual-12" locale="en"}
::

The word Mars need not appear anywhere in the visible answer. That is precisely the distinction between token production and internal computation: during processing the network can form information that serves as an argument for later operations. The example makes the function of successive transformer blocks tangible. More recent experiments with internal computations and causal interventions are discussed in greater detail in the section on the current state of the art.

### Mixture of Experts (MoE)

In some modern models, the feed-forward part is split into a collection of subnetworks. A learned router selects which experts are activated for a token; their results are combined using weights. This is called sparse Mixture of Experts. It makes it possible to build a model with a large total number of parameters without activating all of them for every token computation. [4]

::LlmVisual{visual="visual-13" locale="en"}
::

The term expert can be misleading. It need not refer to a separate mathematical or legal AI. An expert is usually a part of the larger network whose functional preferences are largely learned. MoE is not the only way neural specialization can arise: a dense network can develop computational circuits of its own.

## 4. From brain to answer

*[Guiding metaphor: brain → output](#fig-kapstok) — How the core generates the next token from its internal state.*

The final transformer layer produces a numerical representation. An output projection converts the representation at the relevant token position into a score for every possible next token ID. These scores are called *logits*. Softmax converts them into probabilities. The decoder can then choose the token with the highest score (greedy decoding), or sample from the distribution, possibly after applying rules such as top-k or top-p.

:::ModelDisclosure{title="Temperature and token probabilities" description="Change the temperature and see how the probability distribution changes." locale="en"}
::LlmVisual{visual="visual-14" locale="en"}
::
:::

To produce a complete answer, the model repeats this procedure. Every selected token is used as additional context for the next prediction until a stop token or another stopping condition is reached. Internally generated reasoning tokens can also become part of this context. This is the autoregressive principle.

::LlmVisual{visual="visual-15" locale="en"}
::

### Context, cache and memory

A model can directly take into account only information that enters the computation through available input or internal states. A context window determines how many tokens can be processed at once. It does not guarantee that each detail is used equally effectively. In many decoder architectures, the KV cache retains previously computed keys and values so they need not be recomputed for each subsequent token. This is working memory of the execution process, not a permanent modification of model weights.

Ordinary full attention requires a quadratic number of pairwise score computations when processing long sequences. Techniques such as FlashAttention reduce memory traffic for exact attention; grouped-query attention (GQA) shares key/value representations across groups of query heads. Other architectures limit or structure attention itself. [5,6]

| Where is the information? | What happens to it? |
| --- | --- |
| Model weights | Long-lived learned representations and computational mechanisms. Normally fixed during inference. |
| Context | Information supplied with this request: question, earlier messages, documents or tool results. |
| Activations and KV cache | Temporary numerical states of processing. Not necessarily accessible across separate sessions. |
| External memory | An application can store data and present it to the model again later. This is not automatic retraining. |

## 5. Education: how an LLM is trained

*[Guiding metaphor: brain · education](#fig-kapstok) — How the computational model develops its weights and abilities.*

### Pretraining: the foundation

A collection of data is prepared and processed into token sequences. The neural network is then shown a sequence of positions and predicts the next token for each relevant position, without access to future tokens. The correct continuation is present in the training data and therefore automatically provides a learning signal. This is called self-supervised learning.

The training loss indicates how insufficiently probable the model makes the correct following tokens. Backpropagation computes the gradients of that loss for the trainable parameters; an optimizer uses them to make small adjustments. This happens through many layers and is repeated over enormous quantities of examples. Millions of small adjustments can together form far more complex internal computational mechanisms. The developer programs the learning procedure, but not every internal strategy that the model discovers.

::LlmVisual{visual="visual-16" locale="en"}
::

::LlmVisual{visual="visual-17" locale="en"}
::

The model must learn both frequent text patterns and less direct relationships. It can memorize training material and generalize; both phenomena exist. Research into scaling laws has also shown that not only more parameters, but an appropriate amount of data and training compute, are important. [7,8]

### Post-training: from base model to assistant and reasoning model

A base model is optimized for language modelling. An assistant should answer a question correctly rather than merely write a plausible continuation. Many models therefore undergo additional training and adaptation, often in several overlapping phases.

| Method | Goal and learning signal |
| --- | --- |
| Supervised fine-tuning (SFT) | Demonstrates good example behaviour, instructions and desired answers. The model learns to follow selected target sequences. |
| RLHF / preference training | Uses preferences from human evaluators or other feedback sources. RLHF can combine a trained reward model with reinforcement learning. [9] |
| DPO | Directly optimizes comparative preferences using chosen and rejected answers, without the usual separate RL loop. [10] |
| Reasoning training with RL | Rewards, for example, verifiable final outcomes. The network can learn better strategies, including checking and reconsideration. [11] |
| Distillation / synthetic data | A model can learn from examples, answers or reasoning trajectories from other models or verified procedures; the quality and selection of the data are crucial. [11] |

These are not mandatory sequential steps, and providers use a variety of methods. Reinforcement learning also does not guarantee reliable reasoning: it optimizes the selected reward signal. An inadequate reward can encourage undesirable behaviour. The eventual output may still be formed by next-token prediction, even when that is no longer the sole training objective.

## 6. Inside the brain: how does reasoning emerge?

*[Guiding metaphor: brain · thinking](#fig-kapstok) — How learned computations and additional reasoning effort work together.*

The next token is not necessarily the result of simple word statistics. To make correct answers plausible across many contexts, a network can learn relationships and construct intermediate representations. For example, a model trained on moves from the game Othello was found to develop an internal representation of the board state without explicitly receiving the rules or an image of the board. Interventions on that representation influenced the next proposed move. [12]

There are different ways for a model to perform additional computations before answering. These are often grouped under the same term *reasoning* in discussions, even though they are technically distinct.

::LlmVisual{visual="visual-18" locale="en"}
::

::LlmVisual{visual="visual-19" locale="en"}
::

### Computation time during use: test-time compute

A reasoning model can be trained to spend additional tokens or other computation on trying strategies, checking intermediate results and reconsidering answers for difficult tasks. More computation time can help, but is not evidence that the model actually uses a correct or verifiable method. With the latest models, users can often choose a level of reasoning effort. Search strategies across multiple candidates or an external verifier can also improve the overall system; these are separate mechanisms again.

## 7. Memory and learning: what changes after training?

*[Guiding metaphor: brain · memory](#fig-kapstok) — When new information is merely temporary and when it is stored durably.*

Apart from lacking its own senses and body, a conventional LLM has another important limitation: it is generally a frozen network once training is complete. A delivered model version contains the weights formed in earlier training phases. The model can then apply that knowledge and those skills in countless new situations, but its weights do not automatically change because it answers a new question, discovers an error or receives a correction from a user.

By "learned once" we do not mean that the model has undergone only one training round or one kind of training; it may go through many stages and later be retrained by the developer. We mean the separation between the trainable model during development and the fixed model version during ordinary use. Modern models are often still deployed this way. It is therefore not simply a difference between old and new models, but between separate mechanisms for actually learning.

::LlmVisual{visual="visual-20" locale="en"}
::

### Achieving a great deal without learning anything permanently new

A frozen LLM is not limited to reproducing what it literally saw in its training data. It has learned general language abilities, internal knowledge representations and computational mechanisms. This enables it to summarize previously unknown texts, classify new examples, work out a unique programming task or solve puzzles that did not occur verbatim in its training. An intelligent system can solve new problems with the same learned computational method, just as a calculator with an unchanged program can keep calculating new sums.

As early as GPT-3, researchers observed that models could use new task patterns from examples in the prompt without gradients or weight adjustments: *in-context learning*. [21] The model can thus adapt during the current interaction. But if that new context is not retained, the adaptation need not be available in a subsequent independent model call. That distinction is fundamental.

### Three levels of learning and remembering something new

Consider a made-up fact the model cannot have seen during training: "In our project, test environment X is now called Linde-47." The model can now read and apply the fact. The question is what happens during a new session when that statement is no longer in the ordinary context.

::LlmVisual{visual="visual-21" locale="en"}
::

External memory is a particularly practical form of lasting system adaptation. An agent can retain not only individual facts but also a successful procedure, a mistake or a checklist. It can reuse that experience on the next task. This need not change the original weights. It is therefore more precise to say that the *system* learns from experience than to say that the base model itself has been retrained.

### What changes in the new generation?

Some developments blur the conventional boundary between training and inference. Test-time training is a research direction in which models or parts of models adapt during use. In 2024, for example, researchers showed that a language model could be fine-tuned during inference using relevant retrieved texts. Other architectures employ trainable internal states that adapt while a sequence is being processed. [35,36]

::LlmVisual{visual="visual-22" locale="en"}
::

### The difficult problem: learning what matters and retaining what works

During permanent fine-tuning, a new weight adjustment may damage existing knowledge or skills; this is called *catastrophic forgetting*. A model may also learn a recent falsehood, reinforce undesired behaviour or reproduce an improvement in only one formulation. It is not enough for a model to repeat a new fact immediately after an update. To assess genuinely durable learning, we must test whether it still possesses the knowledge later, can apply it in new contexts and does not unintentionally lose other abilities. An October 2026 study of test-time model updates emphasizes precisely these separate evaluations. [41]

**From a frozen model to a learning system.** The boundary between training and use is beginning to shift in research. AI systems can retain new experiences; some experimental models can also change internal states or trainable parameters. But this does not mean every current LLM automatically, reliably or indefinitely develops itself during every conversation. How to control and verify such changes is itself an important area of research. In [*Beyond Pattern Recognition*](/en/articles/beyond-pattern-recognition-organized-adaptation) I develop a broader framework in which stable knowledge, temporary working state, attention and adaptation serve different functions.

## 8. The digital body: senses, memory and tools

*[Guiding metaphor: senses · memory · hands](#fig-kapstok) — Which functions exist outside the bare model and how they are connected.*

So far we have looked mostly inside the brain: how the transformer learns, computes, writes and reasons. Now we return to the other parts of the [guiding metaphor](#fig-kapstok). An intelligent assistant needs access to information, instruments, execution software and control mechanisms in order to achieve something outside that brain.

### The components in technical terms

| Human analogy | AI component | What does it do? |
| --- | --- | --- |
| Eyes and ears | Input, sensors and encoders | Collect text, images, sound or other signals; convert them into representations the model can process. |
| Brain | LLM / multimodal model | Processes representations, generates language, can combine concepts and learn strategies. |
| Working memory | Context, activations, KV cache | Keeps information available for the current task. Context and cache have different technical functions. |
| Notebook and library | External memory and retrieval | Stores or searches for new knowledge, conversations, preferences and documents; supplies selected information to the model. |
| Hands and instruments | Tool executor / APIs | Actually performs computations, searches and authorized actions. |
| Task orchestration | Orchestration / agent runtime | Manages the goal, steps, context, waiting, recovery, budget and stop conditions; can use model decisions. |
| Rules and oversight | Authorization, policy and verification | Constrain available information and actions; check outcomes, record actions and request approval where needed. |
| Responsibility | People and organizations | Establish goals, standards and responsibilities, organize oversight and make decisions auditable. |

### Senses: how does the model obtain information from the world?

A text LLM receives token sequences; it has no camera, microphone or network connection of its own. An application can supply observations, for example a camera image through a vision encoder, audio through speech recognition or an audio encoder, and current temperature measurements through a sensor API. Multimodal models can also process images and audio directly through integrated learned model components. A separate textual transcription is therefore not always necessary. The physical sensor and provision of the data nevertheless remain components of the system. [16]

A search engine can likewise be a digital sense in this analogy: it makes information available that the neural network did not yet have. A bare model does not automatically know what is happening right now, what time it is, which files are on a device or what has changed in a database. The application must communicate these circumstances to the model or retrieve them through an authorized tool.

How does searching the internet work? Suppose you ask an agent what today's news says about a particular topic. The model can recognize that the question requires current information, formulate search terms and ask the harness to perform those searches. A search service might search an index of web pages and return titles, text extracts, links and sometimes publication dates. From these candidates the model can select relevant sources and ask the harness to retrieve the actual pages. A search result is not yet the same thing as the original publication: the search index may be outdated, and not every page is accessible.

Retrieved pages often contain much more text than the question requires. An execution environment can strip navigation and formatting from the text, divide it into smaller chunks, search for passages or ask a specialized model or agent to summarize relevant facts. Ideally, locations and sources remain associated with these results. The primary agent then receives relevant text, summaries and source information. The model can compare sources, flag differences and propose further searches where necessary. This produces a repeated cycle of searching, observing and processing rather than a single answer from the model weights. [17,32,33]

This also makes clear why internet access is not in itself a guarantee of factual accuracy. Sources may be unreliable, the wrong passage may have been selected and a summary may lose information. Depending on the question, the system must therefore check original sources, distinguish dates and make clear what it has and has not been able to verify. Meanwhile, nothing has necessarily changed in the trained brain's knowledge: the retrieved information becomes part of the context of this task. In [*Who Owns the Knowledge Layer of AI?*](/en/articles/who-owns-the-knowledge-layer-of-ai) I explore the infrastructure that makes such knowledge accessible and the importance of provenance, independence and replaceability of information sources.

### Memory: why does an AI assistant sometimes remember me and sometimes not?

In the model weights we find learned long-term knowledge and computational mechanisms, but normal use does not write new memories directly into those weights. Current context and activations are temporary. An application can also explicitly store information and retrieve it later, such as a user preference, a document or an outstanding task. The application selects what is relevant and supplies it again. Retrieval-augmented generation (RAG) is an important variant of such external memory, in which relevant pieces of text or other information are retrieved for a model call. [17]

An AI that appears to remember an earlier conversation therefore need not have personally learned something new in its neural weights. The application may have stored a memory, retrieved it and presented it to the model. This is a key distinction between learning, temporary processing and persistent application memory.

### Hands and tools: how does a thought become an action?

Rather than only generating ordinary text, a model can also produce a structured request for a tool call. The application describes what tools are available, what parameters they accept and what results are expected. Through training, the model can learn when a tool is useful and what arguments are appropriate. A separate executor validates the request, checks authorization and calls the relevant function. The result is supplied as new input to the next model computation. Toolformer and ReAct are early research examples of combining a language model with external tools. [32,33]

This establishes a fundamental difference between *knowing how to do something* and *actually doing it*. A language model that can draft a calendar invitation has not automatically sent it. A model that mentions a filename has not necessarily opened that file. A tool result can demonstrate that the executing application attempted or successfully performed the action, provided that result is reliable.

::LlmVisual{visual="visual-23" locale="en"}
::

### Orchestration: operating the body

The software that calls the model, supplies observations and operates instruments forms the orchestration layer. An agent turns these functions into a task executor that can observe, decide and act repeatedly. We examine exactly how the agent, harness, tools and other agents relate to one another in [the next chapter](#_9-agents-harnesses-and-cooperation).

### Responsibilities: intelligence is not the same as authorization

The model may have learned to follow instructions, flag risks, apply safety patterns and recognize mistakes. That matters, but it does not reliably replace system controls. The application can restrict access through authentication and authorization, test actions against explicit rules, verify results independently, keep logs and require human approval for important decisions. The design should distinguish what a model can propose, what the system can technically execute and what is actually authorized for this task.

A model may therefore be assigned an operational task, but it does not inherently carry the social or organizational mandate of a human being. People and organizations must establish the goal, oversight, decision-making authority and escalation arrangements. This is consistent with risk management frameworks such as NIST's AI Risk Management Framework, in which governance and explicit roles are central. [34] In [*Beyond Guardrails*](/en/articles/beyond-guardrails-learning-agents-that-act-safely) I explore how capability, utility and authorization can be separated architecturally even for learning agents.

### Let AI design without putting it at the controls

There is another way to make use of the intelligence of a language model. Rather than letting the model make a fresh decision every time, we can use it to design and build the software that performs the task. We can design that software to be deterministic: the same input, relevant state and program version produce the same outcome. People can specify in advance what the software should do, and AI can help elaborate rules, write code and develop tests.

Consider a system that may only execute a payment if the required approvals are present. A language model can help design and program the control mechanism. People, and potentially other AI agents, can review the specification, code, test cases and exceptional situations. Once approved, the ordinary program can check during execution whether the established conditions are met. There is no need for a language model to decide at that moment whether an exception is justified according to its own judgement. Unforeseen or unclear cases can be referred to an authorized person.

This distinction between the development phase and execution is especially fundamental in critical systems. Without an LLM in the critical decision path, the system need not depend there on varying answers or opaque neural computations. Explicit rules, program versions, tests and recorded decisions make review and audit possible. Deterministic software is not automatically correct or safe: errors in rules, implementation, data or access security remain possible, and AI that reviews code can also miss errors. The advantage is that behaviour can be tested much more thoroughly in advance and reconstructed afterwards, provided the software is designed for that purpose. AI's intelligence can thus contribute to a reliable system without giving that same AI decision-making authority during execution. An additional consequence is that repeated work may require far fewer model computations. I also discuss this distinction between expensive intelligence during development and efficient execution in [*An AI Bubble — or an AI Infrastructure Bubble?*](/en/articles/ai-can-win-while-the-ai-bubble-bursts).

This also offers a possible focus for legislation. A relevant question is not only whether AI was used somewhere, but especially what decision-making authority an AI system has during execution. The more consequential decisions are, and the harder the effects are to undo, the stronger the case for requiring demonstrable auditability, independent review and clear responsibility. Where explicit rules suffice, it may be sensible to leave critical decisions to controllable software. Not every complex decision, however, can be captured in fixed rules. The purpose of such requirements should be to keep risks manageable and responsibilities clear, not to prescribe a single technical solution for every situation.

**The value of this metaphor:** more knowledge in the brain is not the same as better senses, stronger tools or greater authority. Better tools do not automatically make a model more reliable, and more autonomy does not automatically make a system responsible. The quality of AI depends both on the model and on the architecture, controls and human decisions surrounding it.

::LlmVisual{visual="visual-24" locale="en"}
::

## 9. Agents, harnesses and cooperation

*[Guiding metaphor: orchestration · digital body · team](#fig-kapstok) — How a single brain can perform a task and how multiple task executors cooperate.*

A brain can formulate a decision; the AI assistant can then implement it when the application provides the necessary functions. An agent goes one step further: it has an assignment on which it may build over multiple steps. The harness ensures that these steps can actually be executed and checked.

### What exactly is an agent?

The term agent generally denotes a task-oriented configuration rather than a separate type of neural network. Functionally, an agent consists of a model (the brain), instructions about its role and goal, available tools and a task-related state. Execution typically repeats a cycle: receiving or retrieving information, choosing the next step, executing it through a tool and processing the result. Within limits, the model can decide how to approach the task. In particular frameworks the definition of an agent may be limited to model plus configuration, with a separate runner executing it. [42]

::LlmVisual{visual="visual-25" locale="en"}
::

Not every program that uses an LLM is automatically an agent. A simple question-answering application may perform one model call without further actions. In a fixed workflow, software determines in advance what steps will be executed; an agent has more latitude to choose the next step. Hybrid forms exist in practice: fixed rules organize critical steps and an LLM decides on more open-ended problems.

### What is a harness?

The harness is the execution software surrounding a language model or agent. Return to the analogy of the digital body: the harness connects the brain to its digital senses, memory, instruments and control mechanisms. In a programming agent, for example, the harness can make files available, run code in an isolated environment, return test results, compress context and save progress. The term is not used uniformly: some providers refer to a runtime, runner, agent framework or orchestration, with overlapping boundaries. [44]

::LlmVisual{visual="visual-26" locale="en"}
::

| Harness function | Examples |
| --- | --- |
| Manage model and context | Assemble prompts and agent instructions, select relevant data, organize token budgets and model calls. |
| Connect digital senses and hands | Tool catalogues, function parameters, connectors, API calls, code execution and returning error messages. |
| Working memory and continuity | Retain conversations and task results, summarize, make files and checkpoints available. |
| Safety and verification | Enforce authorization and sandbox constraints or exchange them with separate services, check output, organize tests and human approval. |
| Execution orchestration | Agent loop, stopping criteria, budget, recovery from errors, possible scheduling or task delegation. |
| Observability | Log executed tool calls, decisions and results; enable system-level evaluation. |

This explains why the same model can function very differently in two different programs. With a terminal, test files and current error messages, an agent can resolve a software problem that the same model in a text-only chat cannot independently verify. A well-designed harness is not merely a technical wrapper: it makes relevant information accessible, connects appropriate tools and organizes reliable feedback. A powerful model without appropriate context or verification tools can remain meaningfully limited.

The quality of that environment has become an engineering question in its own right. In February 2026 OpenAI described how developers configure repository structure, documentation, standards, tools and feedback loops, among other things, to make agents work effectively in Codex. Anthropic previously described how checkpoints and work notes enable agents to continue across fresh contexts. These are practical examples of improving the agent system without necessarily modifying the model weights. [45,44]

**Responsibility belongs outside the prompt as well.** An instruction to a model can encourage safe behaviour, but actual permissions, limits and controls must also be organized at the level of the executing system. A harness can enforce such boundaries or call the external services responsible for them. The organization remains responsible for the chosen mandate, system design and oversight.

### Explore how an agent carries out a task

In the following interactive model, you can step through eight different assignments. See how the model proposes the next step, how the execution software organizes that step, what information tools or other models return and where the human must give permission. You can also choose an alternative path to see what happens when a necessary capability is missing. The arrows show transfers between system components; the examples are schematic and not actual records of internal model computations.

:::ModelDisclosure{title="From question to result: who does what?" description="Choose an assignment and follow how the brain, harness, tools and other components work together." locale="en"}
::LlmAgentWorkflowExplorer{locale="en"}
::
:::

### How do multiple agents cooperate?

If one agent is a digital task executor, a multi-agent system can be compared to a team. A task may be divided between different roles, for example a researcher, developer and reviewer. The agents can all use the same underlying LLM or different models with different strengths. Each agent can receive its own instructions, context, access to tools and limitations. They do not automatically share one another's internal activations or memories.

::LlmVisual{visual="visual-27" locale="en"}
::

### Different forms of cooperation

::LlmVisual{visual="visual-28" locale="en"}
::

An SDK or runtime can organize such patterns with fixed code, use model output to choose the route, or combine both approaches. With agents acting as tools, for example, a manager retains orchestration and asks a specialist for a bounded contribution. With a handoff, active task execution passes to another agent. Products may implement these concepts differently. [43]

Cooperation does not arise because the internal brain cells of one agent are connected directly to another's. An agent sees only what the harness supplies to its model context. It may, for example, receive another agent's result in a message, read a shared document or call a tool executed by a specialist. Effective transfer of results, source references, assumptions, decisions and outstanding questions is therefore essential.

::LlmVisual{visual="visual-29" locale="en"}
::

The analogy with a team explains why multiple agents do not automatically produce a better answer. They may spend too much time duplicating work, adopt one another's erroneous assumptions or work inconsistently in the same files. A team with clearly bounded roles, task interfaces and tests can be powerful; insufficient coordination may lead to more errors. The appropriate architecture depends on the task, not just on the number of agents.

### What do we know from recent research?

::LlmVisual{visual="visual-30" locale="en"}
::

**From brain to team.** Progress in AI comes both from more powerful individual models and from systems that provide those models with better data, tools, memory, task orchestration and cooperation. Agent benchmark results therefore cannot simply be attributed to the LLM alone. The architecture, boundaries, costs and quality of evidence of the full execution are at least as important.

## 10. What do we understand, and what remains unknown?

*[Guiding metaphor: brain · system](#fig-kapstok) — Which limitations arise from the model and which from the organization of the system.*

A modern LLM can formulate an incorrect answer very convincingly. Language modelling optimizes likelihood and additional training optimizes specific goals, but neither plausibility nor a high token probability is equivalent to factual truth. The model may lack relevant data, establish incorrect relationships, reproduce training data or fail to recognize mistakes in its own intermediate results. Research also suggests that evaluations which reward guessing more than abstaining may increase the incentive to hallucinate. [18]

We can largely describe the functional mechanism of the transformer mathematically, but the precise function of every learned parameter and every computational circuit is not fully understood. This is the field of mechanistic interpretability. Rather than exclusively testing the answer, researchers try to read, predict and manipulate internal activations.

::LlmVisual{visual="visual-31" locale="en"}
::

In 2025, for example, Anthropic found evidence that a model can represent an end rhyme before producing the line, and uses parallel internal computations for simple addition. Such experiments provide more information than a correct written explanation alone. That explanation can itself describe a plausible reasoning path retrospectively that does not exactly correspond to the computation actually used. [19]

**Important:** The fact that a network can represent a concept internally, perform a computation or plan a route does not establish that it has human consciousness, subjective experience or universal understanding. Functional properties and philosophical claims about experience are distinct questions. In [*A Theory of Consciousness*](/en/articles/a-theory-of-consciousness) I develop a functional hypothesis about consciousness from a different perspective, centred on integration and arbitration in novel or conflicting situations.

## 11. A brief history of LLMs

*[Guiding metaphor: development](#fig-kapstok) — A timeline of the brain and the techniques surrounding it.*

Developments build on one another. Modern reasoning models do not necessarily replace the autoregressive principle; they add new scale, training objectives, computational resources and organizational mechanisms.

::LlmVisual{visual="visual-32" locale="en"}
::

## 12. Current state of the art — December 2026

*[Guiding metaphor: development](#fig-kapstok) — Recent developments at the computational and system levels.*

Research over the past six months has focused not only on better performance but also on understanding and developing internal computational processes and the environments in which models operate. The findings below illustrate the state of the art rather than providing an exhaustive inventory of every released model.

### An internal cognitive workspace

*6 July 2026 · Mechanistic interpretability*

**Experimental research.** Anthropic investigated representations in the network that are available for further computations and can in principle be verbalized: the J-space. In the arithmetic problem below, researchers could locate the successive results internally in Claude. Replacing the representation of doubling with tripling in Sonnet 4.5 changed the final result without changing the original question. [22]

::LlmVisual{visual="visual-33" locale="en"}
::

Across fifty questions with two inferences, similar internal concept substitutions produced the intended alternative top answer in 54% of cases for Claude Haiku 4.5 and in 70% for Sonnet 4.5 and Opus 4.5. Suppression of parts of the J-space in some cases reduced complex reasoning performance more strongly than simple language processing. This suggests functional specialization within these models, not demonstrated consciousness. The research was published by the model developer. [22]

### Reasoning training can reorganize internal dynamics

*20 July 2026 · Post-training*

**Preprint.** Researchers compared base models and reasoning-trained models with between 1.5 and 32 billion parameters. They found differently organized latent states associated with reasoning stages. Transferring certain dynamics to base models helped on difficult tasks. These results support an internal effect of reasoning training, but the chosen method and tasks limit generalizability. [23]

### Billions of active parameters within a trillion

*October–November 2026 · Architecture*

**Model documentation.** Mistral Large 4 was introduced on 6 October as a multimodal MoE model with approximately one trillion parameters, of which about 52 billion are active per token computation. This illustrates why parameter count alone does not tell us the full amount of computation per token. The technical report also describes attention variants with similar language modelling loss but differing performance on software engineering tasks. [24,26]

::LlmVisual{visual="visual-34" locale="en"}
::

### Additional computations in latent space

*October–November 2026 · Research architectures*

**Preprints.** A looped-transformer approach uses a compact numerical workspace refined over multiple iterations before the answer appears. A second proposal, Latent Lattice, adds states that persist across successive token computations. At the same time, critical research shows that a readable intermediate representation does not automatically establish causal dependence of the answer. These architectures are promising but experimental; they must not be attributed to a closed commercial model without public documentation. [14,15,27]

### Matching computation to the complexity of the question

*November–December 2026 · Frontier reasoning*

**Model documentation.** OpenAI describes in its system cards that GPT-6.2 and GPT-6.3 have been trained with reinforcement learning to refine reasoning strategies; the GPT-6.3 Astra API (11 December 2026) offers different levels of reasoning effort. The documentation thus describes training and behaviour, but does not reveal the full internal network architecture, number of layers or exact weight structure. [28,25,29]

Alongside newer model architectures, their environments are developing as well. In December 2026, preliminary research showed that the choice of harness for the same model can change measured safety behaviour. Development of the complete AI system therefore merits its own place alongside development of the neural network. See also [section 9](#_9-agents-harnesses-and-cooperation) and [section 7](#_7-memory-and-learning-what-changes-after-training) on agents and continual learning. [49]

**What is changing fundamentally?** Progress does not come solely from larger models or more data. We also see better routing, longer or differently organized context, revised training objectives, greater computational effort per problem and a growing ability to investigate internal mechanisms. None of these factors in itself guarantees reliability.

## The most accurate summary

An LLM is a large learned computational system, typically based on a transformer or a related architecture. It processes tokens through context-dependent vectors and many learned operations. It is at once a probabilistic language model, a collection of distributed representations and a mechanism that can perform meaningful computations under certain conditions.

## The output is not the whole explanation.

A model may produce an answer token by token while concepts are combined, intermediate results arise and computational strategies are used within the computation. The current state of research is providing increasingly concrete, sometimes causal evidence for this.

**It is scientifically accurate to say that many LLMs predict next tokens. It is scientifically incomplete to conclude from this that they do nothing else internally.** Reasoning capability, reliability, generalizability and the precise learned mechanisms remain active research questions.

## Glossary

**Token** — A discrete coding unit, for example a word fragment or punctuation mark.

**Embedding** — A numerical vector representing a token or other element.

**Parameter** — A trainable number that helps determine how a network computes.

**Activation** — A temporary output of a neural computation.

**Attention head** — A component that selects and combines contextual information.

**MLP / FFN** — A nonlinear feed-forward subnetwork.

**Residual connection** — A path that adds an existing representation to new computations.

**Logit** — An unnormalized score for a possible output.

**Softmax** — Conversion of scores into a normalized probability distribution.

**Pretraining** — Large-scale foundation training of the model.

**Inference** — Use of trained model weights for new input.

**KV cache** — Stored keys and values from previous positions to avoid recomputation.

**MoE** — Selective cooperation of subnetworks within a larger model.

**Test-time compute** — Additional computational effort while solving a task.

**Latent representation** — An internal numerical state; not necessarily a word or sentence.

**Mechanistic interpretability** — Research into internal computational mechanisms and their causal role.

**Harness** — The execution environment surrounding a model or agent: context, tools, state, checks and feedback, depending on implementation.

**Agent** — A configured task executor that uses a model and can choose steps within an execution context.

**Orchestration** — Coordination of order, allocation of tasks and transfers among model calls, tools and agents.

**Handoff** — Transfer of active task execution to another agent.

**Continual learning** — Acquiring and retaining new knowledge or skills during successive learning experiences.

**RAG** — Retrieval of relevant external information and inclusion in a model context.

## Versions and currency

**Version 1.4 · 31 December 2026**

This reference article distinguishes the more firmly established technical foundation, the historical timeline and results that were recent at the time of this version. New insights are checked against primary sources, independent evaluations where possible, and explicit identification of preprints and provider claims where needed. The date of the current-state section is updated with every substantive literature review.

- 1.4 – the brain-and-body metaphor serves as the guiding structure; reorganized chapters, explanation of agents, harnesses and cooperation patterns with recent research results.
- 1.3 – explicit separation of trained, frozen model weights and continual learning; in-context learning, external memory, test-time adaptation and recent studies of durable continual learning.
- 1.2 – functional brain metaphor, senses, memory, tools, agent orchestration and responsibility; concrete example of an authorized calendar action.
- 1.1 – concrete substantive examples of transformer blocks, an interactive attention/MLP computational model and two empirically grounded examples.
- 1.0 – basic architecture, training, inference, reasoning mechanisms, system boundaries and current research.

## References

The sources support the technical background and recent findings. This is a focused selection of literature; the publication date, type of evidence and boundaries of applicability are given alongside the recent claims.

1. Vaswani et al. (2017). [Attention Is All You Need.](https://arxiv.org/abs/1706.03762) NeurIPS — original transformer architecture, attention and feed-forward networks.
2. Kudo & Richardson (2018). [SentencePiece.](https://aclanthology.org/D18-2012/) EMNLP — subword tokenization.
3. Su et al. (2021). [RoFormer: Enhanced Transformer with Rotary Position Embedding.](https://arxiv.org/abs/2104.09864) Positional information in attention.
4. Fedus, Zoph & Shazeer (2021/2022). [Switch Transformers.](https://arxiv.org/abs/2101.03961) JMLR — learned sparse expert routing.
5. Dao et al. (2022). [FlashAttention.](https://arxiv.org/abs/2205.14135) NeurIPS — memory-efficient exact attention.
6. Ainslie et al. (2023). [GQA: Training Generalized Multi-Query Transformer Models.](https://arxiv.org/abs/2305.13245) EMNLP — fewer key/value heads during inference.
7. Bengio et al. (2003). [A Neural Probabilistic Language Model.](https://www.jmlr.org/papers/v3/bengio03a.html) JMLR — neural language models and distributed representations.
8. Hoffmann et al. (2022). [Training Compute-Optimal Large Language Models.](https://arxiv.org/abs/2203.15556) NeurIPS — relationship between model size, data and computational resources.
9. Ouyang et al. (2022). [Aligning language models to follow instructions.](https://openai.com/index/instruction-following/) InstructGPT — instruction training and RLHF.
10. Rafailov et al. (2023). [Direct Preference Optimization.](https://arxiv.org/abs/2305.18290) NeurIPS — direct preference optimization.
11. DeepSeek-AI (2025). [DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning.](https://www.nature.com/articles/s41586-025-09422-z) Nature — reasoning training through rewards for verifiable outcomes.
12. Li et al. (2023). [Emergent World Representations.](https://arxiv.org/abs/2210.13382) ICLR — internal Othello board representation and causal intervention.
13. Wei et al. (2022). [Chain-of-Thought Prompting Elicits Reasoning in Large Language Models.](https://arxiv.org/abs/2201.11903) NeurIPS — reasoning prompts.
14. Grau García et al. (8 October 2026). [From Chain-of-Thought to Loops.](https://arxiv.org/abs/2610.11472) Preprint — iterative latent reasoning space.
15. Duggal et al. (16 November 2026). [Latent Lattice Language Models.](https://arxiv.org/abs/2611.21608) Preprint — additional states persisting between tokens.
16. Liu et al. (2023). [Visual Instruction Tuning.](https://arxiv.org/abs/2304.08485) NeurIPS — connecting a visual encoder and an LLM.
17. Lewis et al. (2020). [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks.](https://arxiv.org/abs/2005.11401) NeurIPS — retrieving external knowledge as additional context.
18. OpenAI (2025). [Why language models hallucinate.](https://openai.com/index/why-language-models-hallucinate/) Research on reward incentives, guessing and uncertainty.
19. Anthropic (2025). [Tracing the thoughts of a large language model.](https://www.anthropic.com/research/tracing-thoughts-language-model) Mechanistic interpretability — planning rhymes and internal arithmetic.
20. Radford et al. (2018). [Improving language understanding with unsupervised learning.](https://openai.com/index/language-unsupervised/) GPT — generative pretraining and task-oriented fine-tuning.
21. Brown et al. (2020). [Language Models are Few-Shot Learners.](https://arxiv.org/abs/2005.14165) NeurIPS — GPT-3 and learning from examples in the prompt.
22. Gurnee et al. (6 July 2026). [Verbalizable Representations Form a Global Workspace in Language Models.](https://transformer-circuits.pub/2026/workspace/index.html) Anthropic — J-space, internal intermediate results and causal interventions; especially figures 15, 24 and 89.
23. Harrasse et al. (20 July 2026). [Reasoning Fine-Tuning Induces Persistent Latent Policy States.](https://arxiv.org/abs/2607.18532) Preprint — reorganization of internal dynamics through reasoning training.
24. Mistral (6 October 2026). [Introducing Mistral Large 4.](https://mistral.ai/news/mistral-large-4/) Technical announcement by the model developer — approximately 1T parameters, 52B active.
25. OpenAI (11 December 2026). [GPT-6.3 Astra System Card.](https://deploymentsafety.openai.com/gpt-6-3-astra) Model developer — reinforcement learning and reasoning behaviour.
26. Mistral (3 November 2026). [Mistral Large 4 — Technical Report.](https://www.alphaxiv.org/am/abs/2611.mistral-large-4) Technical report — architectural trade-offs and evaluations.
27. Qiu et al. (15 October 2026). [Does Latent Chain-of-Thought Actually Reason?.](https://arxiv.org/abs/2610.21182) Preprint — causal tests of latent intermediate steps.
28. OpenAI (17 November 2026). [GPT-6.2 System Card.](https://deploymentsafety.openai.com/gpt-6-2-astra-sol) Model developer — reasoning training and evaluations.
29. OpenAI (December 2026). [GPT-6.3 Astra Model.](https://developers.openai.com/api/docs/models/gpt-6.3-astra) API documentation — adjustable reasoning effort; no public architecture diagram.
30. Olsson et al. (2022). [In-context Learning and Induction Heads.](https://arxiv.org/abs/2209.11895) Mechanistic research on cooperation between attention heads; strong causal evidence in small attention-only transformers, correlational evidence in larger models.
31. Geva et al. (2021). [Transformer Feed-Forward Layers Are Key-Value Memories.](https://aclanthology.org/2021.emnlp-main.446/) EMNLP — analysis of learned pattern associations and feed-forward contributions to token preferences.
32. Schick et al. (2023). [Toolformer: Language Models Can Teach Themselves to Use Tools.](https://arxiv.org/abs/2302.04761) NeurIPS — learned selection of external functions, arguments and processing of tool results.
33. Yao et al. (2022/2023). [ReAct: Synergizing Reasoning and Acting in Language Models.](https://arxiv.org/abs/2210.03629) ICLR — alternation between model reasoning, actions and observations.
34. NIST (2023). [Artificial Intelligence Risk Management Framework (AI RMF 1.0).](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) Governance, risk management, oversight and definition of roles and responsibilities.
35. Hardt & Sun (2024). [Test-Time Training on Nearest Neighbors for Large Language Models.](https://arxiv.org/abs/2305.18466) ICLR — adaptation during inference by fine-tuning on retrieved examples.
36. Sun et al. (2024). [Learning to (Learn at Test Time): RNNs with Expressive Hidden States.](https://arxiv.org/abs/2407.04620) Research — hidden states with a self-learning update rule.
37. Behrouz, Zhong & Mirrokni (2024/2025). [Titans: Learning to Memorize at Test Time.](https://arxiv.org/abs/2501.00663) Research architecture — neural memory module that learns to retain test-time context.
38. Farhat, Desmond & Kyrillidis (2 October 2026). [Decoupling Memory from Context: Structured Memory for Token-Efficient Test-Time Continual Learning.](https://arxiv.org/abs/2610.02687) Preprint — external graph memory for reusing strategies.
39. Mirtaheri et al. (15 November 2026). [Where Should LLM Agents Adapt at Test Time? In Context, in Weights, or Both.](https://arxiv.org/abs/2611.19700) Preprint — comparison of context adaptation and weight updates in agents.
40. Choo et al. (18 December 2026). [Profile, Adapt, Lock: Row-Sparse Fine-Tuning for Continual and Test-Time Adaptation.](https://arxiv.org/abs/2612.30389) Preprint — targeted fine-tuning of selected feed-forward rows.
41. Zhao et al. (26 October 2026). [Beyond Update Counts: A Control Map for Evaluating Test-Time Model Updates.](https://arxiv.org/abs/2610.36109) Preprint — separation of acquisition, retention, generalization and preservation of other behaviour.
42. OpenAI Agents SDK. [Agents.](https://openai.github.io/openai-agents-python/agents/) Current technical documentation — agent configuration, model, tools and runner.
43. OpenAI Agents SDK. [Agent orchestration.](https://openai.github.io/openai-agents-python/multi_agent/) Technical documentation — manager/specialist, handoffs, agent-driven and code-driven orchestration.
44. Anthropic (26 November 2025). [Effective harnesses for long-running agents.](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) Engineering example — context management, checkpoints and documentation across execution sessions.
45. Lopopolo (OpenAI, 11 February 2026). [Harness engineering: leveraging Codex in an agent-first world.](https://openai.com/index/harness-engineering/) Engineering example — environment, available capabilities, rules and feedback loops.
46. Anthropic (13 June 2025). [How we built our multi-agent research system.](https://www.anthropic.com/research/multi-agent-research-system) Engineering example — orchestrator-worker architecture and parallel research.
47. Kim et al. (2025/2026). [Towards a Science of Scaling Agent Systems.](https://arxiv.org/abs/2512.08296) Research — 180 configurations, task structure and coordination costs.
48. Destefanis & Aste (17 August 2026). [When Agents Coordinate: Measuring Coordination in Multi-Agent AI Coding.](https://arxiv.org/abs/2608.16801) Preprint — communication costs, shared files and team structure.
49. Menon et al. (6 December 2026). [More Than Just a Model: Evaluating the Effect of Agent Harnesses on Safety.](https://arxiv.org/abs/2612.09954) Preprint — model-harness combination influences measured safety.
