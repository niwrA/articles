---
title: Beyond Guardrails
description: "What changes when an AI agent learns? An exploration of interpretation, evidence, planning and authority in a system meant to improve through experience."
date: 2026-10-09
updated: 2026-12-30
tags: [AI, Agents, Safety, Architecture]
translationKey: beyond-guardrails
articleRelations:
  - type: builds-on
    article: beyond-pattern-recognition
featuredImage: /images/artikelen/authorized-agents/authorized-agents.webp
featuredImageAlt: Knowledge streams enter a reasoning core while a separate boundary permits some proposed actions and stops others.
featuredImageFocalPoint: 51% 50%
featuredImageMobileFocalPoint: 51% 50%
summary: "An agent can execute a plan flawlessly and still answer the wrong question. If it learns from that outcome, the error can carry into later tasks. This essay explores an architecture in which interpretations, knowledge, plans, permissions and checks on outcomes each have a status of their own. That makes it possible to show which part of the system has improved, and which has not."
keyPoints:
  - "Interpreting an assignment is a step in its own right. Retain the original request, the meaning the agent assigned to it and what remains uncertain."
  - "Keep new knowledge connected to its source, validity and scope. A correction can affect earlier conclusions without overwriting the whole history."
  - "A reusable skill, an available implementation and permission to carry out an action are three separate things."
  - "Test separately whether a plan could run, whether the intended outcome was achieved and whether what the agent learned also works on a new case."
plainLanguage:
  title: "When has an agent really learned something?"
  intro: "An agent can do a neat calculation starting from the wrong assumption. If you correct it, you want it to carry the right lesson into its next task."
  sections:
    - heading: "The same words can mean different things"
      paragraphs:
        - "When you ask whether there is enough capacity to finish something, you might mean spare hours or the availability of someone with the right expertise. The agent should be able to show which meaning it chose."
    - heading: "A correction can change an answer"
      paragraphs:
        - "If an estimate changes, an earlier result can go out of date. An agent that keeps track of which estimate it used can work out the result again without forgetting everything else."
    - heading: "A proposal is one step in the process"
      paragraphs:
        - "The agent can recommend a change. There are still two questions: whether it is allowed to make it, and whether the intended change actually happened."
  takeaway: "The better you can see what the agent understood, did and checked, the better you can judge what it should learn from the experience."
modelComponent: agent-authorization
modelLimitations:
  - "The explorer illustrates the distinction between preference and authority. It does not simulate learning, planning or verification, or carry out actions."
  - "The choices do not represent a validated safety policy. Real authorisation requires reliable identity and checks at execution, among other safeguards."
draft: false
outlineNotes:
  - heading: "An assignment takes on meaning in a situation"
    detail: "A well-formed description of a request can still capture the wrong interpretation. What would let the agent tell the difference?"
  - heading: "What do you retain when you learn?"
    detail: "If an estimate changes, which conclusions need revisiting? You can only answer that if you kept track of what depended on it."
  - heading: "Describing a skill and being able to use it"
    detail: "A procedure can be known and useful while a required implementation is missing or the action falls outside the assignment."
    diagram: agent-permission
  - heading: "A successful step does not make a successful task"
    detail: "A system message may confirm receipt of a request. What would tell you whether the intended outcome was achieved?"
  - heading: "What lesson belongs to the outcome?"
    detail: "A refusal may tell you something about permission, the situation or a mistaken interpretation. Account for the cause before generalising."
  - heading: "How would you show that the agent had improved?"
    detail: "Use new cases with independently specified expectations. Look at where the agent recalls, transfers, asks or correctly stops."
---

An AI agent is asked whether a planned release is still feasible. It retrieves estimates for the remaining work, adds up the hours and compares them with the time available. Every calculation is correct. Its answer can still be wrong. The question might be about a particular specialist’s availability, while the agent added up the whole team’s hours. Or perhaps the user wanted an assessment and the agent concluded that it could change the schedule. A step executed flawlessly tells us little until we know what question that step was meant to help answer.

With a learning agent, that problem has a second layer. If the agent keeps the approach because the calculation worked, it may carry the wrong interpretation into another task. If it discards the approach because the user rejects the answer, it may lose a useful method. What did the system learn, and at what level should it have learned something? That seems more fundamental to me than where to put another safeguard. It is about how an agent separates what it understood, what it believed, what it did and what was accomplished.

## An assignment takes on meaning in a situation

Between a sentence in a conversation and a step a system can execute lies an interpretation. When asked ‘is the release still feasible?’, the agent has to work out which release, which date matters and what *feasible* means here. Some answers follow clearly from the conversation. Others are assumptions that only become visible when the agent spells out what it plans to establish. If two readings allow the same safe first step, it can often take that step. If choosing between them changes the answer or its consequences, it can give a conditional answer or ask for clarification.

An explicit representation of the assignment is itself something you need to be able to correct. It can be well formed and refer to the wrong release. A reasoning module can then build consistently on that mistake. It helps to connect the original wording, the interpretation chosen and the reasons some alternatives remain open. If the agent cannot connect a meaning to the situation, there is an identifiable gap in understanding even if the language model can keep writing fluently.

That applies to the scope of the assignment too. Knowing what would have to change to make a release feasible does not mean the user asked for the change. A different strategy can serve the same goal; a new goal calls for a different decision. The agent’s tools and environment also shape what it can do, as practical accounts from Anthropic and OpenAI illustrate.[1,2]

## What do you retain when you learn?

*Beyond Pattern Recognition* looked at attention and experience as the raw material of knowledge. For an agent I would add a distinction: an observation can be kept in several forms. ‘The user mentioned twelve remaining hours’ is an observation about the conversation. ‘The work will take twelve hours’ is a claim about the work. ‘The release fits the schedule’ is a conclusion that also depends on capacity, sequence and deadline. Those sentences can sit close together, yet correcting each one has a different effect.

Suppose an estimate is later revised from twelve to eighteen hours. The earlier answer need not have been wrong at the time; it may have held under the assumption then available. The agent needs to find which conclusion depended on the old estimate and revise it where necessary. Two sources that disagree should be able to coexist until there is reason to choose one account. A source tells you where a claim came from even when the claim turns out to be wrong.

Attention helps determine what matters at the moment. A new estimate may bring related agreements and previous calculations into working memory. How readily or frequently a memory comes to mind says little about its reliability. A provisional idea can help the search for explanations without being treated as established. Learning becomes more interesting when those distinctions remain in memory, even when a conversation is resumed later.

## Describing a skill and being able to use it

Remembering a definition is one kind of learning; being able to apply an operation to new inputs is another. From an example, an agent might learn how an estimate, a deadline and available capacity fit into a calculation. A reusable procedure also specifies the inputs it needs and when its result is valid. Adding up hours is simple. Recognising that two tasks require the same person at the same time, or must happen in sequence, changes what the sum means. New cases are where the limits of the original lesson become apparent.

A plan describes which results are needed and which steps depend on one another. That does not establish that the system can execute every step. The agent may know which data it needs while no suitable source is available. It may find two functions that accept technically similar inputs but do different things. And even when a suitable function exists, a particular action can still fall outside the assignment. A useful description of a skill therefore includes its meaning, prerequisites and possible effects. The ability to describe it, the availability of something that can carry it out and the authority to use it in this case remain separate.[3–5]

This leaves room to learn without letting the agent give itself more rights. A proposal can be recorded, checked or rejected before it changes anything in the world. The service that carries out an external action must check the current authority for that action. That establishes what is permitted; it still does not establish whether the agent chose the right means. For that you have to return to the goal and the judgment that preceded the proposal.

:::ModelDisclosure{title="Proposal and authority" description="A small thought experiment: when the agent’s preference changes, does its permission change too?" locale="en"}
::AgentAuthorizationLab{locale="en"}
::
:::

## A successful step does not make a successful task

A calculation that produces a number, a request that a service accepts and a state you can observe afterwards are different results. The agent may have taken all the available steps while part of the goal remains unverified. To recognise the difference, the intended result needs a description of its own before execution. What observation would answer the user’s original question? What would merely confirm that something went right along the way?

Take the release schedule. Having enough hours according to an estimate can meet one condition. Whether the specialist is available on the right days requires different evidence. Without it, the agent can still say that capacity looks sufficient under a stated assumption. The answer is informative precisely because the limit is visible. The same separation holds when the system simulates its own plan: what the model predicts depends on the assumptions in the simulation. The prediction does not confirm an outcome in the real environment.

## What lesson belongs to the outcome?

For an agent that learns from outcomes, it matters where a discrepancy arose. A mistaken interpretation calls for a different response from an incomplete source, an unavailable implementation, expired permission or a procedure that does not apply. A refusal without further context is therefore thin evidence for learning. So is success. Even when the result turns out well, that does not tell us that each step was necessary or that the same approach will work elsewhere.

A record of interpretations, sources consulted, plans, steps taken and checks makes those questions possible to investigate. It contains the events and assumptions the system recorded. It is neither a complete account of how a language model arrived at a suggestion nor independent evidence that the suggestion was sound. Its value lies in what someone can do with it: find the source of an assumption, see which conclusion depended on it and find out what changes when it is corrected. Monitoring can help detect unusual behaviour; interpreting that behaviour is a separate step.[6]

## How would you show that the agent had improved?

I would start by distinguishing recall, application and transfer. Finding an old answer shows that memory works. Using the same procedure with different inputs shows something about reuse. We see more of what the agent has learned when it can recognise which procedure fits an unfamiliar request, combine it with another procedure and reject a case where it does not apply. The test cases and expected outcomes should be specified independently and kept out of the teaching material. If a language model helped build the initial knowledge, a bounded experiment can also test what the agent retains without that help.

Such an experiment has to allow for contradiction. Introduce a correction later, resume the task with its saved context and see what the agent derives again. Give it a case with a deliberately missing source, implementation or permission. Can it identify what is missing, complete useful work within its scope and report a partial result as partial? Compare it with a system that has simpler memory and fixed procedures. Then we can judge whether a richer architecture adds enough to justify its complexity.

This does not prove that the agent will act safely in every unfamiliar situation. The aim is narrower and still fundamental. When a system behaves differently over time, we want to know whether it has understood the task better, learned something new, found a better way of working or started treating a boundary differently. Each of those changes needs its own evidence. That lets us approach learning as something to develop and investigate, rather than only something whose consequences have to be contained afterwards.

## References

1. Anthropic (2026). [Trustworthy agents in practice](https://www.anthropic.com/research/trustworthy-agents).
2. OpenAI (2025). [ChatGPT agent System Card](https://openai.com/index/chatgpt-agent-system-card/).
3. Shen et al. (2026). [Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward](https://arxiv.org/abs/2602.12430).
4. NIST NCCoE (2026). [Accelerating the Adoption of Software and Artificial Intelligence Agent Identity and Authorization](https://csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd). Concept paper.
5. South et al. (2025). [Authenticated Delegation and Authorized AI Agents](https://arxiv.org/abs/2501.09674).
6. OpenAI (2026). [How we monitor internal coding agents for misalignment](https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/).
