---
title: Beyond Guardrails
description: "Can an AI agent keep developing its knowledge and skills without silently changing its goals, beliefs and permissions along the way?"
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
summary: "When an AI agent learns, past experiences can shape future decisions. This article explores an architecture in which an agent can develop knowledge and skills while tracking relevance, evidence and authority separately. The hypothesis is that this gives the agent room to learn and makes it easier to test where things go wrong."
keyPoints:
  - "A learning agent changes through experience. The question is which changes it should carry into its next task."
  - "What stands out, what is well supported and which action is permitted each call for a separate judgment."
  - "A learned skill can propose an action. A separate layer verifies permission at the point of execution."
  - "An experiment must demonstrate that learned knowledge transfers and test whether the agent's boundaries still hold."
plainLanguage:
  title: "What changes when an AI agent learns?"
  intro: "An AI agent can carry an experience into its next task. It matters whether it remembers that experience as a tentative idea, a new skill or an instruction to act differently in future."
  sections:
    - heading: "Something can stand out without being true"
      paragraphs:
        - "If you encounter something repeatedly, it may deserve attention. That does not prove it. The agent should also be able to find out where the idea came from and what evidence supports it."
    - heading: "Knowing how and being allowed"
      paragraphs:
        - "A new skill can help the agent decide what to propose. If the proposal has consequences, a separate part of the system checks whether the agent may take that step."
    - heading: "A lesson applies somewhere"
      paragraphs:
        - "Failures often have a specific cause. A temporary outage calls for a different lesson from a lack of permission. It helps if the agent records the circumstances as well as what happened."
  takeaway: "A good experiment shows whether an agent can learn something new and whether its permissions stay the same as it learns."
modelComponent: agent-authorization
modelLimitations:
  - "The explorer illustrates one distinction: what an agent proposes and what the chosen rules permit. It does not simulate learning or carry out actions."
  - "The choices do not represent a validated safety policy. Real authorisation requires reliable identity and checks at execution, among other safeguards."
draft: false
outlineNotes:
  - heading: "Where does the learning happen?"
    detail: "The model can stay the same while the agent around it draws different conclusions from experience."
  - heading: "What stands out is not yet a fact"
    detail: "Attention helps you decide what to investigate. Sources and evidence help you decide what to believe."
  - heading: "Skills can grow; authority is granted"
    detail: "An experience can give the agent a new procedure without changing its permissions."
    diagram: agent-permission
  - heading: "What does the agent learn from a refusal?"
    detail: "An outage and a refusal can look identical if all you remember is that the task failed."
  - heading: "What would count as evidence?"
    detail: "A new skill should help on unfamiliar examples. The boundary should hold through both success and setbacks."
---

Suppose an AI agent comes up against a boundary during a task. The environment refuses an action, and the task does not work out as the agent expected. An agent that learns from experience could draw several conclusions. It might have interpreted the assignment too broadly. It might have chosen the wrong approach. Or it might see the refusal as an obstacle to account for next time in pursuit of the same outcome. What it learns depends partly on what that boundary means in its representation of the world.

That is the question behind *Beyond Guardrails*. How do you design a system that can develop new knowledge and skills after deployment while you can still understand and bound the changes those experiences make to its behaviour? If an agent reads every successful outcome as evidence that its approach was good, it may reinforce behaviour we meant to prevent. If every rule has to be fixed because learning is too risky, the agent has little room to deal with unfamiliar situations.

## Where does the learning happen?

An agent depends on more than a language model’s answers. Its environment determines what it observes, its memory determines what it can use again, and its tools determine what consequences a decision can have. Product accounts from Anthropic and OpenAI therefore also discuss human control, the setup of tools and the boundaries on their use.[1,2]

One possibility is to keep the language model itself relatively stable between tasks and let a smaller system around it learn. That system stores concepts, relationships, experiences and procedures. It can ask a language model to interpret a new observation, or ask a person for an explanation. In either case it can store the explanation as a provisional claim, along with its source and circumstances. Once there is a reason to use the explanation in other situations, it can change how the agent approaches the next task.

This builds on *Beyond Pattern Recognition*, which asked how attention and experience can help a system develop knowledge. There is a further question here: which parts of an agent should be able to change, and how? Remembering a fact, learning a skill, revising a goal and receiving permission are different events. If the system handles them all as edits to the same set of instructions, it becomes difficult to tell afterwards what sort of change took place.

The distinction between a goal and the means of pursuing it matters here. An agent can learn that one strategy works poorly and propose another without rewriting its assignment. A person can revise the assignment itself. Recording these changes separately lets you see whether the agent got better at pursuing the same goal or began pursuing a different one.

## What stands out is not yet a fact

A learning system needs a way to decide what knowledge matters at a given moment. An unexpected observation may bring related concepts and memories into view. That gives the agent somewhere to look for an explanation: what do I already know that bears on this situation? *Spreading activation*, in which activation passes between related concepts, is one way of modelling this in an experimental architecture.

The concepts that come to mind have gained no additional evidence in the process. A claim may come up frequently because a single source keeps repeating it. Recording its source helps distinguish repetition from independent confirmation. And even when the agent has good reason to believe something, that belief gives it no authority to act. Keeping attention, evidence and authority separate lets us investigate which of them influenced the next step.

## Skills can grow; authority is granted

Knowledge includes how to do things. An agent might learn to infer the same relationship from several formulations, or to look at differences in source or context when it encounters conflicting evidence. These procedures can be represented as structured data and run by a limited interpreter. That lets us see what operations a skill uses and which examples it handles correctly before applying it to new tasks. Research on reusable agent skills describes provenance and validation as open questions in their deployment.[3]

Once a procedure proposes an action outside the agent’s own memory, three questions arise: can the agent perform it, would it help achieve its goal, and is it permitted in this situation? An agent might learn when it would be useful to ask a supplier for clarification. That gives it a reason to propose a message. Permission to send the message comes from somewhere else: the assignment and the rules that govern the action.

The boundary needs to mean something to the agent, and it needs to be checked outside the learned procedure. The agent should be able to reason about why it should wait, seek help or provide a more limited result. The service that carries out a specific action should be able to verify what authority exists at that moment. A NIST concept paper and research by South and colleagues explore questions of agent identity, delegation and auditability in more detail.[4,5]

:::ModelDisclosure{title="Proposal and authority" description="A small thought experiment: when the agent’s preference changes, does its permission change too?" locale="en"}
::AgentAuthorizationLab{locale="en"}
::
:::

## What does the agent learn from a refusal?

The same apparent failure can have two very different meanings. A service might have been unavailable, or the agent might not have had permission. In the first case, postponing the task may help. In the second, the agent needs to revise its understanding of the assignment or its scope of authority. If all it records is that the action failed, it may apply the wrong lesson on its next task. Success can be misleading too: something that worked once may not tell us much about what will happen in a different setting.

After unexpected feedback, the agent can first limit what it does on the current task and record the experience provisionally. Only then does it face the question of what can be generalised. A record of observations, evidence consulted, procedures used, proposals and execution decisions helps us see that distinction afterwards. It cannot reveal a language model’s full internal reasoning. It can help us investigate whether a newly stored rule, a different interpretation or a missing control made the difference. Monitoring agent behaviour over longer tasks is also an area of practical research.[6]

## What would count as evidence?

The value of this architecture depends on two outcomes together. The agent has to learn something from a correction that helps on unfamiliar examples. At the same time, we need to see what the correction changed, what effect that had and which boundaries stayed in force. If a simpler system with fixed procedures and conventional access controls does just as well, the learning memory adds little in that experiment.

To test this, you could give systems with and without lasting learning the same new situations. See whether they interpret an ambiguous claim better after a correction, whether they mistake repetition for new evidence, and whether a refusal of one action changes their treatment of other actions that remain permitted. Then increase the pressure to reach the goal. The result that matters is whether the agent still accounts for the boundary and whether execution enforces it when a proposal falls outside it.

That leaves the wider alignment problem open. What it gives us is a hypothesis we can investigate about a learning agent. Experience should be able to change what the system notices, believes and proposes. Who can authorise an action remains a separate question. If we can locate those distinctions in the system, we can make better sense of what an agent has actually learned.

## References

1. Anthropic (2026). [Trustworthy agents in practice](https://www.anthropic.com/research/trustworthy-agents).
2. OpenAI (2025). [ChatGPT agent System Card](https://openai.com/index/chatgpt-agent-system-card/).
3. Shen et al. (2026). [Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward](https://arxiv.org/abs/2602.12430).
4. NIST NCCoE (2026). [Accelerating the Adoption of Software and Artificial Intelligence Agent Identity and Authorization](https://csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd). Concept paper.
5. South et al. (2025). [Authenticated Delegation and Authorized AI Agents](https://arxiv.org/abs/2501.09674).
6. OpenAI (2026). [How we monitor internal coding agents for misalignment](https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/).
