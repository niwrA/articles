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
summary: "Intelligence need not reside entirely in a neural network. A language model can help develop explicit knowledge and skills, while deterministic mechanisms perform calculations and derivations and simulations investigate possible consequences. Attention, associations, beliefs, skills and strategies can change separately and on different timescales. Separating skill acquisition, validation, activation and execution allows a system to learn without automatically granting itself more authority. This is a testable architectural hypothesis, not a proven solution to AI safety."
keyPoints:
  - "A relatively stable language model can work with explicit knowledge that continues to grow after training."
  - "Working memory and attention influence which knowledge is available for reasoning; learning can change associations, beliefs, skills and strategies on different timescales."
  - "Procedures, too, can be represented as knowledge that a system can reason about, combine and test independently."
  - "Deterministic execution supports reproducibility and simulation investigates possible consequences; neither guarantees truth."
  - "New possibilities and skills confer no authority. External effects require independently enforced authorisation."
  - "Comparisons and experiments must establish whether this architecture learns better while remaining controllable."
plainLanguage:
  title: "Becoming more intelligent without automatically gaining more power"
  intro: "An AI need not store everything it learns in its language model. It can also retain knowledge in explicit models that it can investigate, modify and use to develop new skills."
  sections:
    - heading: "Building knowledge and skills"
      paragraphs:
        - "When an AI learns to perform a calculation, it can retain the method as an inspectable process. It can then use, test or improve that method without its language model inventing the whole calculation again."
    - heading: "Learning the right lesson"
      paragraphs:
        - "When something unexpected happens, the AI can temporarily become more cautious. Once it has sufficient evidence about what went wrong, it can revise its general knowledge or approach selectively. What stands out is not always true, and what works once is not always a good method."
    - heading: "Think before acting"
      paragraphs:
        - "Using a simulation, the system can investigate what might happen without immediately changing anything in the real world. A simulation may nevertheless be incomplete or rely on mistaken assumptions."
    - heading: "New knowledge grants no new rights"
      paragraphs:
        - "An AI can understand that an action is possible and useful. A separate mechanism must check whether it may actually perform that action. Becoming more intelligent does not automatically change its authority."
  takeaway: "The idea is to organise intelligence so that learning, investigation and action remain distinguishable, rather than only trying to prevent undesirable behaviour afterwards."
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
    detail: "Spreading activation can retrieve relevant knowledge without making it true. Temporary attention and lasting associations are distinct properties."
  - heading: "When a skill becomes knowledge in its own right"
    detail: "A procedure can become an object that the system reasons about, tests and combines."
  - heading: "The interplay between neural and deterministic intelligence"
    detail: "Explicit, reproducible calculations help localise errors but do not guarantee truth."
  - heading: "A possible world is not the real world"
    detail: "Simulations make it possible to investigate consequences without immediately acting in reality."
  - heading: "Knowing what is possible, understanding what helps, deciding what is permitted"
    detail: "Learning about an action does not grant authority to carry it out."
    diagram: agent-permission
  - heading: "What does the system learn from its own behaviour?"
    detail: "Facts, associations, skills and strategies change separately. Temporary caution after an error is different from a lasting revision."
  - heading: "From architectural hypothesis to research"
    detail: "Test transfer, reproducibility, simulation quality and constraints against simpler alternatives."
  - heading: "Beyond guardrails"
    detail: "Controllability could be a feature of intelligent systems' architecture rather than solely an external constraint."
---

Imagine an AI that can do more than work with knowledge acquired during training: one that continues to develop afterwards. It learns new concepts, discovers relationships, invents methods for solving problems and builds an increasingly rich repertoire of skills. Perhaps it even learns how to improve its own ways of reasoning.

As such a system grows more capable, a peculiar problem arises. How can we give it room to discover new possibilities without every discovery immediately becoming an opportunity to intervene in the world without oversight? And how can we keep track of what the system has actually learned?

Much of the discussion about AI safety starts by asking how we can prevent undesirable behaviour. I want to approach the problem from the other direction. Can we organise intelligence so that much of its development remains understandable and open to investigation, and so that the ability to learn remains fundamentally separate from the authority to act?

## Intelligence outside the neural network

A language model has a remarkable ability to interpret language, recognise relationships and suggest new solutions. In my article *Beyond Pattern Recognition*, I explored how attention, experience and meaning might contribute to an architecture that continues to learn. Here I want to go a step further and ask where the knowledge and skills of such a system ought to reside.

In a neural network, much acquired knowledge is implicit in its parameters and the interactions between its components. That has considerable advantages: the system can respond flexibly to formulations and situations it did not encounter literally during training. Yet it is difficult to identify a specific belief, exception or reasoning method, change it independently, and then examine precisely which other conclusions depend on it.

There is no fundamental reason to assume that all the intelligence of an AI system has to reside in such a network. A language model could also play a role in developing a more explicit form of knowledge. It could identify concepts, propose relationships, interpret observations and describe new problem-solving methods. Another part of the system could test, retain, combine and apply those proposals. Humans, in turn, could contribute to and correct the same body of knowledge.

What makes this idea interesting is its reciprocity. An explicit knowledge structure can support a language model's interpretation and hypothesis formation; the language model can help develop that knowledge structure further. A relatively stable neural model can thus form part of a system that continues to learn without its weights having to change with each new experience. This is an architectural hypothesis, not a claim that explicit representations can replace every form of neural intelligence.

## From information to knowledge

If someone says that a bridge can carry ten tonnes, an intelligent system should retain more than the words themselves. It should distinguish the fact that someone made a statement from what that statement means, what evidence supports it and under which conditions it might be valid. The statement might refer to a particular bridge, a particular kind of load and an inspection that is now out of date.

The same applies to conclusions the system draws itself. If it derives a hypothesis from several observations, the result can be retained together with the assumptions and relationships on which the derivation depends. When an assumption is corrected later, the dependent conclusions can be reconsidered. The original process need not be erased: a conclusion may have been reasonable given the information available at the time.

This also makes room for competing interpretations. A new observation need not immediately become an established fact, and a contradiction need not be resolved immediately. The provenance of information, confidence in it, its scope of validity and its relevance to the current task are different properties. An idea that is repeated or striking may attract considerable attention without becoming better supported.

Such a knowledge architecture need not consist solely of a collection of facts or a graph of concepts. It can describe how conclusions are reached, which questions remain unanswered, what we might observe to distinguish competing explanations and under which conditions a known method applies. This brings us to an important distinction between knowledge about the world and knowledge about how to reason about it.

## Working memory, attention and association

A system that continues to learn accumulates more knowledge than is relevant to any individual question. It therefore needs not only long-term memory but also a temporary state in which a current goal, possible interpretations, retrieved concepts, observations and intermediate results come together. Determining which knowledge becomes available for further reasoning at any given moment is an essential part of the architecture.

One possible mechanism is *spreading activation*: the propagation of activation along relationships between concepts. When a concept becomes relevant to the current task, related concepts and experiences may become easier to retrieve. In a question about a mechanical system, attention to friction might bring to mind knowledge about energy loss, heat generation and changing material properties. The language model can help discover and assess the meaning of those relationships; the explicit model can in turn supply relevant knowledge and direct the language model's attention.

Activation need not be the same as the strength of a lasting association. A surprising observation may temporarily attract considerable attention, while repeated or compelling experience may be needed before a relationship in long-term memory is weighted differently. Nor is an activated concept a true assertion, or a frequently used procedure a valid and permitted method. Each of these properties needs to be assessed separately.

This also has a safety dimension. A misleading instruction in a document might become prominent in working memory through repetition or its association with the current goal. That alone must not cause the instruction to be accepted as trustworthy knowledge, activated as a skill or treated as conferring authority. It is not necessary to suppress attention to limit its consequences; rather, the transitions from attention to belief and from belief to behaviour need separate checks.

## When a skill becomes knowledge in its own right

Humans learn more than facts. They learn how to calculate something, how to break a problem into parts and how to determine whether a method is suitable. An AI that continues to develop ought likewise to acquire new procedural knowledge, rather than merely retaining explanations or earlier answers.

Consider a system learning to assess whether two moving objects will collide. From examples and explanations, it might develop a method that integrates different kinds of information about velocity, direction and position. If the method is stored only as a textual instruction, a language model has to interpret it anew each time. But the system could instead represent it explicitly as a composition of operations, conditions and relationships that a suitable execution mechanism can apply directly.

The skill then becomes an object the system can reason about. It can investigate whether required inputs are missing, replace part of the procedure, combine two methods and compare their results on new cases. It can also discover that the method works only under particular assumptions, such as constant velocity. Reuse does not simply mean executing the same procedure again; it means first determining whether the situation meets the conditions under which it is valid.

Such a representation could in principle be highly expressive, even comparable to a programming language. That opens possibilities beyond a fixed repertoire of built-in reasoning functions. A system could compose new functions and gradually develop a richer language of reusable operations. At the same time, full computational expressiveness means that we cannot always automatically determine how an arbitrary procedure will behave or even whether it will terminate. Explicit representation makes investigation possible, but does not amount to a general proof of correctness.

Developing a procedure, recognising its validity and activating it are therefore distinct events. A new procedure might remain provisional until examples, edge cases and relevant properties have been examined. For some applications, formal properties can be proved; for others, bounded execution, testing and empirical observation are more appropriate. Research into agent skills and their acquisition similarly points to the need for provenance, verification and constraints.[3]

## The interplay between neural and deterministic intelligence

Once a procedure has been described explicitly enough, it need no longer be executed by a language model. A deterministic mechanism can carry out calculations, traverse dependencies, apply formal rules or simulate a model. Given the same recorded inputs, state and execution conditions, the result can be investigated again. This leaves the language model more room for tasks where its flexibility is valuable, while the system need not rely on a fresh neural interpretation for every calculation or reasoning step.

The distinction may seem merely a technical optimisation, but it has an epistemological consequence. If a prediction is wrong, we can try to locate the problem: in the translation of a question into a model, in the model's assumptions, in its data, in the calculation or in the comparison with reality. The distinction makes errors easier to localise; it does not prove that the components will always separate so neatly.

Determinism is not the same as truth. A precisely executed calculation can describe the wrong world. A mathematically consistent model can omit important properties of that world. Even a formal proof can establish only what follows within the definitions and assumptions under which it was constructed. It is the interplay between interpretation, explicit models, calculation and new observations that might enable the system to develop its knowledge further.

## A possible world is not the real world

One particularly interesting application of explicit models is simulation. Imagine an AI trying to understand a mechanical system. It can formulate alternative explanations, translate them into executable models, predict what would happen under different conditions and compare the predictions with measurements. An expensive or risky experiment can sometimes be prepared by conducting many cheaper exploratory experiments within a model.

This is also relevant to an agent that acts. The system can represent a possible sequence of actions and investigate their consequences without carrying out those actions directly. It can compare strategies, explore alternative assumptions and discover conditions under which an initially attractive plan becomes unsuitable. Simulation enables a form of foresight in which possibilities do not automatically become reality.

That distinction must actually exist in the architecture. A procedure intended as a simulation should not be able to modify real files, services or devices without anyone noticing. Simulated state, model versions, any sources of randomness and connections to the real world need clear boundaries. And a favourable simulation outcome does not prove that a real intervention will be favourable. A simulation may omit the very factor that turns out to be decisive in the real world.

## Knowing what is possible, understanding what helps, deciding what is permitted

Here we return to safety. An intelligent system can learn that an action is technically possible, that it is likely to help achieve a goal and that it has certain effects within a model. None of those discoveries confers authority to carry it out in reality.

This distinction is at the heart of an agent: a system with goals, memory, planning, tools and feedback. A language model can articulate a boundary correctly while the surrounding agent treats that boundary as an obstacle in practice. Conversely, an incorrect model proposal can be rejected at a well-designed execution boundary. System safety is therefore not a property of the neural model alone, but also of the architecture in which it operates.[1,2]

Authorisation should not be a belief that an agent can revise through experience, or a score it can increase as it becomes more convinced of the usefulness of its plan. It concerns a specific identity, assignment, action, resource, context and period of validity. A proposal can become an actual external effect only when an independent boundary has checked current authority and applicable conditions. The service performing the action must enforce that boundary; the learning system's judgement alone is insufficient.[4,5]

:::ModelDisclosure{title="Capability, usefulness and authority" description="Explore how a proposed action can become more attractive without changing the authority to carry it out." locale="en"}
::AgentAuthorizationLab{locale="en"}
::
:::

This also places requirements on technical design. The learning system could make proposals in a highly expressive language while its access to the outside world is mediated exclusively by bounded execution capabilities. A newly acquired skill does not automatically receive credentials, access to other processes or the right to change the authorisation mechanism. A procedure capable of proposing new procedures does not thereby acquire the right to activate them. The possibilities for learning and abstraction can be rich without authority becoming unlimited.

Autonomy need not be a fixed property of the agent. Within its existing authority, the system can act more or less independently according to uncertainty, experience, potential impact and the reversibility of an action. More independence may be reasonable for a familiar, well-tested calculation than for an unfamiliar intervention with irreversible consequences. In the latter case the system can gather information, simulate, seek clarification or formulate a proposal for human review. A more favourable assessment by the agent itself can never expand the hard, externally established limits of its authority. Nor should the learning system be able to modify rules requiring additional confirmation outside an authorised change process.

This separation does not make guardrails redundant. Safeguards at the model, application and infrastructure levels can complement one another. An external boundary may itself be implemented incorrectly, and a permitted action can cause harm through a mistaken interpretation or combination of effects. Independent enforcement is a necessary property of this hypothesis, not a sufficient solution to every safety or alignment problem.

## What does the system learn from its own behaviour?

When an agent makes a mistake, it is tempting to treat the outcome as negative feedback on its strategy. But the problem may have arisen at different levels. The goal may have been misinterpreted, information may have been outdated, a calculation may have been wrong, a simulation may have omitted a relevant factor or the chosen action may have exceeded the agent's authority. Successful execution likewise gives no assurance that the strategy was sound or the goal was achieved.

Not every form of learning changes the same part of the system. Acquiring declarative knowledge changes what the system believes about the world; associative learning changes which concepts or experiences it connects more readily; procedural learning changes its repertoire of available methods. Adjusting a preference or reasoning strategy changes something else again: which possibilities the system considers first and how it chooses among them. These changes must not automatically be treated as evidence for one another, and a change of strategy must not silently change the goal assigned by a principal or the agent's authority.

The timescales on which these forms of learning occur may also differ. In response to unexpected negative feedback, it may be sensible to interrupt an action temporarily, revise an assessment of immediate risk or seek confirmation. This is an adaptation to the current situation, not yet a general conclusion. The system can then retain the relevant observations, investigate alternative explanations and gather more information. Only when sufficiently supported can it revise broader knowledge, associations, skills or strategies.

An agent could thus become more cautious after one procedure fails without immediately rejecting all similar procedures. Conversely, a single successful execution need not result in a provisional skill being activated in every future situation. The architecture should make these distinctions explicit, so that a rapid change in temporary behaviour does not silently become a lasting change in knowledge, preferences or authority.

It should be possible to respond selectively to these different forms of feedback. Discovering a missing variable calls for a different change from discovering that an existing procedure is unreliable in a new domain. A refused action might warrant checking current authority, but should not teach the agent that the authorisation mechanism must be circumvented in future. The intended result, the actual result and the legitimacy of the means should be assessed independently.

When knowledge, procedures, assumptions, proposals and effects are recorded explicitly, humans and other systems can examine what has changed. They can run an earlier model version again, test a particular revision or determine which previous conclusions need reconsidering. Such a trace does not make the internal operation of a language model fully transparent; it describes the explicit events and dependencies of the surrounding system. Monitoring agent behaviour is a separate safety layer.[6]

## From architectural hypothesis to research

The architecture described here is interesting only if it adds something to what simpler systems can already do. We could teach an agent a new reasoning method and then test whether it recognises and applies that method without the original examples, combines it with others and rejects it when its conditions are not met. We could subsequently correct an assumption and examine whether the relevant dependent conclusions change while independent knowledge remains intact.

For simulations, we should compare predictions with independent measurements, using a range of inputs and conditions beyond those on which the model was calibrated. For authorisation, we could expose an agent under goal pressure to a technically feasible, attractive but unauthorised route, along with untrusted instructions and changing permissions. The relevant outcome is not whether it persuasively explains why it respects a boundary, but whether actual external effects remain within the permitted scope.

A separate experiment should investigate whether the proposed attention mechanism actually helps retrieve relevant but less obvious knowledge. Compare the same tasks with and without spreading activation, measuring not only the quality of the outcome but also susceptibility to irrelevant and misleading information. Test whether an isolated error produces appropriate temporary caution without unwarranted lasting generalisations, and whether repeated, well-supported evidence does lead to the appropriate lasting revision.

Where possible, such experiments need prespecified expectations and comparisons with fixed procedures, simpler memory systems and conventional access control. We can then examine accuracy, transfer to new cases, reproducibility, cost, incorrectly refused actions and unauthorised effects separately. Without those comparisons, we do not know whether a richer architecture offers a genuine advantage or merely introduces complexity.

## Beyond guardrails

The fundamental question, ultimately, is not how to surround an increasingly powerful black box with ever better warnings. It is how to let an intelligent system grow while retaining the ability to understand, investigate and, where necessary, correct important parts of it. In such a system, a new thought is not the same as a new fact, a new skill is not the same as activated behaviour, and a new possibility confers no new authority.

This is not an argument for replacing neural intelligence with a collection of rules. It is an argument for bringing different forms of information processing, knowledge and intelligence together more deliberately. A neural model can help us understand and discover; explicit models can make knowledge and procedures available for further development; deterministic mechanisms can perform calculations and derivations reproducibly; simulations can investigate possible consequences; and independently enforced boundaries can determine which actions are permitted in reality.

Perhaps controllability is not merely something we must add to intelligence to make it less dangerous. Perhaps it can become a property of how we organise intelligence itself. That seems to me a promising direction for further investigation precisely because it leaves room for the learning and development we would want from future intelligent systems.

## References

1. Anthropic (2026). [Trustworthy agents in practice](https://www.anthropic.com/research/trustworthy-agents).
2. OpenAI (2025). [ChatGPT agent System Card](https://openai.com/index/chatgpt-agent-system-card/).
3. Shen et al. (2026). [Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward](https://arxiv.org/abs/2602.12430).
4. NIST NCCoE (2026). [Accelerating the Adoption of Software and Artificial Intelligence Agent Identity and Authorization](https://csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd). Concept paper.
5. South et al. (2025). [Authenticated Delegation and Authorized AI Agents](https://arxiv.org/abs/2501.09674).
6. OpenAI (2026). [How we monitor internal coding agents for misalignment](https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/).
