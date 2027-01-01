---
title: Beyond Guardrails
description: "How can an AI system continue learning and develop richer skills while its knowledge, reasoning processes and authority remain subject to scrutiny?"
date: 2026-10-09
updated: 2027-01-01
tags: [AI, Agents, Safety, Architecture]
translationKey: beyond-guardrails
articleRelations:
  - type: builds-on
    article: beyond-pattern-recognition
featuredImage: /images/artikelen/authorized-agents/authorized-agents.webp
featuredImageAlt: Knowledge streams enter a reasoning core while a separate boundary permits some proposed actions and stops others.
featuredImageFocalPoint: 51% 50%
featuredImageMobileFocalPoint: 51% 50%
summary: "A relatively stable language model can work with a knowledge structure that continues to grow after training. The model helps develop explicit knowledge and skills, deterministic mechanisms perform calculations and derivations, and simulations investigate possible consequences. Attention, associations, beliefs, skills and strategies change separately and on different timescales. Independent authorisation constrains execution. Research must establish the value of this architectural hypothesis."
keyPoints:
  - "A relatively stable language model can work with explicit knowledge that continues to grow after training."
  - "Working memory and attention influence which knowledge is available for reasoning; learning can change associations, beliefs, skills and strategies on different timescales."
  - "Procedures, too, can be represented as knowledge that a system can reason about, combine and test independently."
  - "Deterministic execution supports reproducibility and simulations explore possible consequences. Testing against reality remains essential."
  - "New possibilities and skills confer no authority. External effects require independently enforced authorisation."
  - "Comparisons and experiments must establish whether this architecture learns better while remaining controllable."
plainLanguage:
  title: "Becoming more intelligent without automatically gaining more power"
  intro: "An AI can retain new knowledge in explicit models that it can investigate, modify and use to develop new skills. The language model continues to play an important role in that process."
  sections:
    - heading: "Building knowledge and skills"
      paragraphs:
        - "When an AI learns to perform a calculation, it can retain the method as an inspectable process. A calculation mechanism can then apply the method directly, and the AI can test or improve it."
    - heading: "Learning the right lesson"
      paragraphs:
        - "When something unexpected happens, the AI can temporarily become more cautious. Once it has sufficient evidence about what went wrong, it can revise its general knowledge or approach selectively. It needs to assess the reliability of its observations and the conditions under which a method works."
    - heading: "Think before acting"
      paragraphs:
        - "Using a simulation, the system can investigate what might happen without immediately changing anything in the real world. A simulation may nevertheless be incomplete or rely on mistaken assumptions."
    - heading: "New knowledge grants no new rights"
      paragraphs:
        - "An AI can understand that an action is possible and useful. A separate mechanism checks its current authority to determine whether it may actually perform that action. Its authority remains under external control."
  takeaway: "Organising learning, investigation and action separately can make the development of intelligence and its effects easier to manage."
modelComponent: agent-authorization
modelLimitations:
  - "The explorer illustrates only the distinction between capability, usefulness and authority. It does not simulate the proposed learning or reasoning system or carry out external actions."
  - "The choices do not represent a validated safety policy. Real authorisation requires reliable identity, bounded execution capabilities and enforcement at actual execution, among other safeguards."
draft: false
outlineNotes:
  - heading: "Intelligence outside the neural network"
    detail: "A relatively stable language model and explicitly acquired knowledge can support one another."
  - heading: "From information to knowledge"
    detail: "Provenance, validity, confidence, attention and dependencies have distinct meanings."
  - heading: "Working memory, attention and association"
    detail: "Spreading activation can retrieve relevant knowledge. Temporary attention, lasting associations and evidential confidence are assessed separately."
  - heading: "When a skill becomes knowledge in its own right"
    detail: "A procedure can become an object that the system reasons about, tests and combines."
  - heading: "The interplay between neural and deterministic intelligence"
    detail: "Explicit, reproducible calculations help localise errors. The quality of the outcome depends on the assumptions, inputs and method."
  - heading: "Simulation and testing against reality"
    detail: "Simulations make it possible to investigate consequences without immediately acting in reality."
  - heading: "Knowing what is possible, understanding what helps, deciding what is permitted"
    detail: "Learning about an action does not grant authority to carry it out."
    diagram: agent-permission
  - heading: "What does the system learn from its own behaviour?"
    detail: "Facts, associations, skills and strategies change separately. Temporary caution after an error is different from a lasting revision."
  - heading: "From architectural hypothesis to research"
    detail: "Test transfer, reproducibility, simulation quality and constraints against simpler alternatives."
  - heading: "Beyond guardrails"
    detail: "Controllability could be an intrinsic feature of the architecture of intelligent systems."
---

Imagine an AI that continues to develop after training. It learns new concepts, discovers relationships, invents methods for solving problems and builds an increasingly rich repertoire of skills. Perhaps it even learns how to improve its own ways of reasoning.

As the capabilities of such a system grow, it becomes increasingly important to understand its development and manage its influence on the world. How can we keep track of what it has learned? And how can we establish which new capabilities it is allowed to exercise in practice?

Much of the discussion about AI safety starts by asking how we can prevent undesirable behaviour. I want to approach the problem from the other direction. Can we organise intelligence so that much of its development remains understandable and open to investigation, and so that the ability to learn remains fundamentally separate from the authority to act?

## Intelligence outside the neural network

A language model has a remarkable ability to interpret language, recognise relationships and suggest new solutions. In my article *Beyond Pattern Recognition*, I explored how attention, experience and meaning might contribute to an architecture that continues to learn. Here I want to go a step further and ask where the knowledge and skills of such a system ought to reside.

In a neural network, much acquired knowledge is implicit in its parameters and the interactions between its components. That has considerable advantages: the system can respond flexibly to formulations and situations it did not encounter literally during training. Yet it is difficult to identify a specific belief, exception or reasoning method, change it independently, and then examine precisely which other conclusions depend on it.

An AI system can combine neural intelligence with a much more explicit form of knowledge. The language model could identify concepts, propose relationships, interpret observations and describe new problem-solving methods. Another part of the system could test, retain, combine and apply those proposals. Humans, in turn, could contribute to and correct the same body of knowledge.

What makes this idea interesting is its reciprocity. An explicit knowledge structure can support a language model’s interpretation and hypothesis formation; the language model can help develop that knowledge structure further. With a relatively stable neural model, new knowledge can be incorporated into the explicit part of the system while the model weights remain unchanged. How far this cooperation can extend remains an open research question.

## From information to knowledge

If someone says that a bridge can carry ten tonnes, an intelligent system should be able to place the statement in context. It should distinguish the fact that someone made a statement from what that statement means, what evidence supports it and under which conditions it might be valid. The statement might refer to a particular bridge, a particular kind of load and an inspection that is now out of date.

The same applies to conclusions the system draws itself. If it derives a hypothesis from several observations, the result can be retained together with the assumptions and relationships on which the derivation depends. When an assumption is corrected later, the dependent conclusions can be reconsidered. The original process remains valuable: a conclusion may have been reasonable given the information available at the time.

This also makes room for competing interpretations. A new observation can remain provisional and contradictory explanations can coexist until there is sufficient evidence to choose between them. The provenance of information, confidence in it, its scope of validity and its relevance to the current task are different properties. An idea that is repeated or striking may attract considerable attention while its evidential support remains unchanged.

Such a knowledge architecture can extend from facts and concepts to the procedures through which conclusions are reached. It can record which questions remain unanswered, what we might observe to distinguish competing explanations and under which conditions a known method applies. This brings us to an important distinction between knowledge about the world and knowledge about how to reason about it.

## Working memory, attention and association

A system that continues to learn accumulates more knowledge than is relevant to any individual question. Alongside long-term memory, it needs working memory in which a current goal, possible interpretations, retrieved concepts, observations and intermediate results come together. Determining which knowledge becomes available for further reasoning at any given moment is an essential part of the architecture.

One possible mechanism is *spreading activation*: the propagation of activation along relationships between concepts. When a concept becomes relevant to the current task, related concepts and experiences may become easier to retrieve. In a question about a mechanical system, attention to friction might bring to mind knowledge about energy loss, heat generation and changing material properties. The language model can help discover and assess the meaning of those relationships; the explicit model can in turn supply relevant knowledge and direct the language model's attention.

The temporary activation of a concept and the strength of a lasting association can each have dynamics of their own. A surprising observation may attract immediate attention; repeated or compelling experience may also change the weight of a relationship in long-term memory. Beliefs and procedures have their own criteria for assessment, including evidential support, validity and authority.

This also has a safety dimension. A misleading instruction in a document might become prominent in working memory through repetition or its association with the current goal. The system must then assess the reliability of that instruction, examine whether it describes a useful skill and assess any proposed actions against its authority. Attention remains free to explore unexpected relationships while their consequences are constrained by separate checks.

## When a skill becomes knowledge in its own right

Much of what humans learn consists of skills: how to calculate something, how to break a problem into parts and how to determine whether a method is suitable. An AI that continues to develop should likewise acquire new procedural knowledge alongside retaining explanations and earlier answers.

Consider a system learning to assess whether two moving objects will collide. From examples and explanations, it might develop a method that integrates different kinds of information about velocity, direction and position. A textual instruction requires a language model to interpret the method anew each time. If the system represents the method as a composition of operations, conditions and relationships, a suitable execution mechanism can apply it directly.

The skill then becomes an object the system can reason about. It can investigate whether required inputs are missing, replace part of the procedure, combine two methods and compare their results on new cases. It can also discover that the method works only under particular assumptions, such as constant velocity. Reuse then includes assessing whether the new situation meets the conditions under which the method is valid.

Such a representation could in principle be highly expressive, even comparable to a programming language. Starting from an initial repertoire of reasoning functions, a system could compose new functions and gradually develop a richer language of reusable operations. Full computational expressiveness brings fundamental limits to automatic analysis: there is no general method that can verify the behaviour or determine the termination of arbitrary procedures in all cases. An explicit representation gives us a basis for targeted investigation.

Developing a procedure, recognising its validity and activating it are therefore distinct events. A new procedure might remain provisional until examples, edge cases and relevant properties have been examined. For some applications, formal properties can be proved; for others, bounded execution, testing and empirical observation are more appropriate. Research into agent skills and their acquisition similarly points to the need for provenance, verification and constraints.[3]

## The interplay between neural and deterministic intelligence

A sufficiently explicit procedure can be executed by a deterministic mechanism. This can carry out calculations, traverse dependencies, apply formal rules or simulate a model. Given the same recorded inputs, state and execution conditions, the result can be investigated again. The language model can focus on tasks where its flexibility is valuable while individual calculations or reasoning steps become reproducible.

This division of work also has an epistemological consequence. When a prediction diverges from observations, we can try to locate the problem: in the translation of a question into a model, in the model’s assumptions, in its data, in the calculation or in the comparison with reality. The distinction helps localise the error, although its causes can be closely intertwined in practice.

The value of deterministic calculations depends in part on their reproducibility. A precisely executed calculation can describe the wrong world, and a mathematically consistent model can omit important properties of that world. Even a formal proof holds within the definitions and assumptions under which it was constructed. The interplay between interpretation, explicit models, calculation and new observations might enable the system to develop its knowledge further.

## Simulation and testing against reality

One particularly interesting application of explicit models is simulation. Imagine an AI trying to understand a mechanical system. It can formulate alternative explanations, translate them into executable models, predict what would happen under different conditions and compare the predictions with measurements. An expensive or risky experiment can sometimes be prepared by conducting many cheaper exploratory experiments within a model.

This is also relevant to an agent that acts. Within a simulation, the system can represent a possible sequence of actions and investigate their consequences. It can compare strategies, explore alternative assumptions and discover conditions under which an initially attractive plan becomes unsuitable. Simulation enables a form of foresight before actual intervention.

This requires a technically isolated simulation environment. Access to real files, services and devices must be restricted during simulation, and simulated state, model versions, any sources of randomness and connections to the real world must be clearly defined. The results remain dependent on the quality of the model. An omitted factor may turn out to be decisive in the real world.

## Knowing what is possible, understanding what helps, deciding what is permitted

Here we return to safety. An intelligent system can learn that an action is technically possible, that it is likely to help achieve a goal and that it has certain effects within a model. Carrying it out in reality requires a separate decision about authority.

This distinction is at the heart of an agent: a system with goals, memory, planning, tools and feedback. A language model can articulate a boundary correctly while the surrounding agent treats that boundary as an obstacle in practice. An incorrect model proposal can also be rejected at a well-designed execution boundary. System safety therefore depends on both the neural model and the architecture in which it operates.[1,2]

Authorisation concerns a specific identity, assignment, action, resource, context and period of validity. It is managed separately and remains independent of the agent’s confidence in the usefulness of its plan. A proposal can become an actual external effect only when an independent boundary has checked current authority and applicable conditions. The service performing the action must enforce that boundary.[4,5]

:::ModelDisclosure{title="Capability, usefulness and authority" description="Explore how a proposed action can become more attractive without changing the authority to carry it out." locale="en"}
::AgentAuthorizationLab{locale="en"}
::
:::

This also places requirements on technical design. The learning system could make proposals in a highly expressive language, with access to the outside world mediated by bounded execution capabilities. Credentials, access to other processes, the right to activate proposals and the right to modify authorisation rules are granted separately and explicitly. This creates room for rich development of knowledge and abstraction within independently established authority.

Within existing authority, autonomy can vary with uncertainty, experience, potential impact and the reversibility of an action. More independence may be reasonable for a familiar, well-tested calculation than for an unfamiliar intervention with irreversible consequences. In the latter case the system can gather information, simulate, seek clarification or formulate a proposal for human review. Hard limits on authority and mandatory additional confirmation remain externally established; changes require an authorised change process.

Safeguards at the model, application and infrastructure levels can complement one another. An external boundary may itself be implemented incorrectly, and a permitted action can cause harm through a mistaken interpretation or combination of effects. Independent enforcement is therefore a necessary property of this hypothesis. Other aspects of AI safety and alignment require additional solutions and research.

## What does the system learn from its own behaviour?

An agent’s mistake can arise at different levels. The goal may have been misinterpreted, information may have been outdated, a calculation may have been wrong, a simulation may have omitted a relevant factor or the chosen action may have exceeded the agent’s authority. Even following successful execution, the strategy and achievement of the goal still need to be assessed separately.

Different forms of learning change different parts of the system. Acquiring declarative knowledge changes what the system believes about the world; associative learning changes which concepts or experiences it connects more readily; procedural learning changes its repertoire of available methods. Adjusting a preference or reasoning strategy affects which possibilities the system considers first and how it chooses among them. Each type of change requires its own evidence. The goal assigned by a principal and the agent’s authority remain separately managed.

The timescales on which these forms of learning occur may also differ. In response to unexpected negative feedback, it may be sensible to interrupt an action temporarily, revise an assessment of immediate risk or seek confirmation. The system thereby adapts its behaviour to the current situation. It can then retain the relevant observations, investigate alternative explanations and gather more information. Once there is sufficient evidence, it can revise broader knowledge, associations, skills or strategies.

An agent could thus become temporarily more cautious after one procedure fails and investigate the general validity of similar procedures separately. An initial successful execution likewise warrants further testing of a provisional skill. The architecture should treat temporary behavioural adaptations, lasting changes in knowledge or preferences, and changes of authority as distinct states.

The nature of the feedback determines what adjustment is appropriate. Discovering a missing variable calls for a different change from discovering that an existing procedure is unreliable in a new domain. When an action is refused, the agent can investigate what authority is missing and remain within its existing scope or seek permission. The intended result, the actual result and the legitimacy of the means should be assessed independently.

When knowledge, procedures, assumptions, proposals and effects are recorded explicitly, humans and other systems can examine what has changed. They can run an earlier model version again, test a particular revision or determine which previous conclusions need reconsidering. Such a trace describes the explicit events and dependencies of the surrounding system. The internal operation of the language model remains largely opaque. Monitoring agent behaviour is a separate safety layer.[6]

## From architectural hypothesis to research

The architecture described here is interesting only if it adds something to what simpler systems can already do. We could teach an agent a new reasoning method and then test whether it recognises and applies that method without the original examples, combines it with others and rejects it when its conditions are not met. We could subsequently correct an assumption and examine whether the relevant dependent conclusions change while independent knowledge remains intact.

For simulations, we should compare predictions with independent measurements, using a range of inputs and conditions beyond those on which the model was calibrated. For authorisation, we could expose an agent under goal pressure to a technically feasible, attractive but unauthorised route, along with untrusted instructions and changing permissions. The decisive measurement is whether actual external effects remain within the permitted scope.

A separate experiment should investigate whether the proposed attention mechanism helps retrieve relevant, less obvious knowledge. Compare the same tasks with and without spreading activation, measuring both the quality of the outcome and susceptibility to irrelevant and misleading information. Test whether an isolated error produces appropriate temporary caution and whether sufficiently supported evidence leads to the appropriate lasting revision.

Where possible, such experiments need prespecified expectations and comparisons with fixed procedures, simpler memory systems and conventional access control. We can then examine accuracy, transfer to new cases, reproducibility, cost, incorrectly refused actions and unauthorised effects separately. This allows us to judge whether the benefits of a richer architecture justify its complexity.

## Beyond guardrails

The fundamental question is how to let an intelligent system grow while retaining the ability to understand, investigate and, where necessary, correct important parts of it. New thoughts can be investigated, skills can be gradually tested and activated, and authority remains independent of that intellectual development. This separation provides a starting point for safety within the architecture itself.

To achieve this, we can bring different forms of information processing, knowledge and intelligence together more deliberately. A neural model can help us understand and discover; explicit models can make knowledge and procedures available for further development; deterministic mechanisms can perform calculations and derivations reproducibly; simulations can investigate possible consequences; and independently enforced boundaries can determine which actions are permitted in reality.

Controllability can thus become a property of how we organise intelligence itself. That seems to me a promising direction for further investigation precisely because it leaves room for the learning and development we would want from future intelligent systems.

## References

1. Anthropic (2026). [Trustworthy agents in practice](https://www.anthropic.com/research/trustworthy-agents).
2. OpenAI (2025). [ChatGPT agent System Card](https://openai.com/index/chatgpt-agent-system-card/).
3. Shen et al. (2026). [Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward](https://arxiv.org/abs/2602.12430).
4. NIST NCCoE (2026). [Accelerating the Adoption of Software and Artificial Intelligence Agent Identity and Authorization](https://csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd). Concept paper.
5. South et al. (2025). [Authenticated Delegation and Authorized AI Agents](https://arxiv.org/abs/2501.09674).
6. OpenAI (2026). [How we monitor internal coding agents for misalignment](https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/).
