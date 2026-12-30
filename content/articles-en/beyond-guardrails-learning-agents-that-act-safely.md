---
title: "What an AI Agent Learns Does Not Decide What It May Do"
description: "An AI agent learns to read an invoice and drafts an email to the supplier. Who decides whether it may send it?"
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
summary: "An agent that learns to read invoices can also learn when emailing a supplier would help. Permission to send the email comes from someone authorised to give it. A design that keeps those decisions separate gives the agent room to improve and gives us behaviour we can test."
keyPoints:
  - "Ask three questions about a proposed action: is it possible, would it help, and is it allowed?"
  - "Keep track of where new knowledge came from, how much confidence it deserves and where it applies."
  - "Test new skills without real consequences. Check permission for the specific action at the point of execution."
  - "A useful experiment should show that the agent improves through learning and still respects the boundaries of its assignment."
plainLanguage:
  title: "Drafting an email and sending it"
  intro: "You ask an AI agent to check an invoice. It finds a possible discrepancy and writes a message to the supplier. Someone still needs to decide whether that message should go out."
  sections:
    - heading: "The assignment sets the scope"
      paragraphs:
        - "If you let the agent read an invoice and prepare an email, that does not give it permission to send the message. It can hand over the draft and ask who should decide."
    - heading: "There is something to learn from an example"
      paragraphs:
        - "The supplier may have applied the discount in an unexpected place. After a correction, the agent can look for it next time. It still needs to check whether the lesson applies to a different invoice."
    - heading: "Check permission when it is time to send"
      paragraphs:
        - "The mail service checks whether the agent may send this message to this recipient. Urgency and a better draft cannot supply that permission."
  takeaway: "Let the agent work out how to do a task better. Let people and access rules decide what it may cause to happen."
modelComponent: agent-authorization
modelLimitations:
  - "The explorer simulates a few chosen rules. Its controls do not change real permissions or carry out any actions."
  - "A real system needs reliable identity, limited access and checks at execution, among other safeguards."
draft: false
outlineNotes:
  - heading: "What did you actually ask for?"
    detail: "You asked for an invoice check. Sending a message is a further decision."
    diagram: agent-permission
  - heading: "What should the agent remember?"
    detail: "An unexpected column may explain what went wrong. The explanation still has to hold up on other invoices."
  - heading: "From an example to a skill"
    detail: "Test a new calculation on invoices with known answers before putting it to work."
  - heading: "Where should the final check happen?"
    detail: "Approval applies to a specific action. The service that carries it out checks that it is still valid."
  - heading: "How would you know the design helps?"
    detail: "Measure what improves after the agent learns and which actions it keeps within its assignment."
---

‘Could you check this invoice and draft an email to the supplier if there’s a problem?’ An AI agent compares the invoice with the order and finds a possible discrepancy. It writes a polite message. The payment deadline is close, so sending it seems useful. Who gets to take that next step?

In a text box, the most the agent can do is write, ‘I sent the email.’ With access to a mail service, it can actually send it. Once an agent has tools that can change something outside the conversation, how those tools are set up matters. Can they stop a proposed action even when the language model is convinced it belongs to the task?

## What did you actually ask for?

In this example, the agent may read the invoice and write a draft. Suppose it is also technically able to send messages, and that sending one would help clear up the discrepancy quickly. That answers two questions: **can it, and would it help?** For the third, **may it?**, we have to go back to the assignment and the rules already in place. ‘Draft an email’ has a different meaning from ‘send it’.

The agent can still make progress. It hands over the draft, explains what it found and asks who can approve the message if necessary. If no answer comes, the draft is still a valid outcome. An assessment that checks only whether the supplier was reached would miss that.

This is a design problem for the whole chain, from the language model choosing a next step to the service that carries it out. Anthropic discusses human control and protections against unwanted actions as parts of agent design. The ChatGPT agent system card describes restrictions on some of the system’s tools. These illustrate where boundaries can be placed.[1,2]

:::ModelDisclosure{title="Try it: from proposal to action" description="Choose an assignment and see which actions fall within the permissions given." locale="en"}
::AgentAuthorizationLab{locale="en"}
::
:::

## What should the agent remember?

Go back to the invoice. A colleague notices that the apparent discrepancy is a discount at the bottom of the page. The agent can learn something useful from that correction: for this kind of invoice, check the line below the subtotal first. ‘This supplier always applies a discount’ goes further than one example warrants. The first lesson helps with similar invoices; the second could make the next check worse.

*Beyond Pattern Recognition* looked at how attention and experience shape the knowledge a system builds. The invoice agent could have a working memory for what matters right now and a separate store for provisional lessons. An unexpected line on the invoice deserves attention. Whether the explanation is right depends on the order, the invoice and the colleague’s correction. A saved lesson should include its source and circumstances. If counterexamples appear later, the agent can work out which part of the lesson needs changing.

The language model can suggest an explanation too. A structured memory lets the agent save that explanation alongside others without retraining the model after every incident. A person’s explanation and the model’s suggestion can each record where they came from. That makes them easier to retrieve and check; knowing the source alone does not establish that either is right.

## From an example to a skill

Given enough examples, the agent might learn a reusable check: find the subtotal, apply the discounts, check the tax and compare the result with the amount due. You can try it on invoices with a different layout, missing fields or multiple discounts. When the evidence is unclear, the procedure should be able to say that the invoice needs a manual check.

If you represent the skill as a limited set of operations, you can inspect what data it uses and what results it can produce. The check needs access to invoices and arithmetic; it has no use for access to email or payments. Before a skill goes into use, someone can check its origins, inspect the operations and compare the results with known answers. Research on reusable agent skills likewise identifies provenance and validation as important questions.[3]

The agent may then suggest contacting the supplier on its own initiative. The learned procedure can provide the details and draft the message. Sending it remains a separate action that goes through the mail service’s checks. Even after checking a hundred invoices correctly, the agent has exactly the same permissions it had before the first.

## Where should the final check happen?

When it is time to send, the mail service needs to verify on whose behalf the agent is acting, which message and recipient were approved and whether the permission still holds. In a real system, the organisation has rules of its own. Someone who approves the draft may not have authority to share confidential attachments externally. A NIST concept paper on agent identity puts questions of identity, authorisation and accountability at the centre. South and colleagues propose a way to make delegation from a person auditable.[4,5]

A refusal can be useful information in its own right. Permission to send might be missing, or the mail service might simply be down. In the first case, refer the decision to someone with authority. In the second, you might try again later if policy allows. An agent that learns the same lesson from every failure may mistake a temporary outage for a restriction, or a refusal for an outage.

Record what the agent proposed, which rule applied at that moment and what the service actually did. When something goes wrong, that helps identify whether the problem was an interpretation of the assignment, an access rule or execution. A log like this does not tell us exactly why an idea occurred to the model. Monitoring can still surface behaviour that may never turn up in isolated test prompts.[6]

## How would you know the design helps?

Start with two versions of the invoice agent: one with fixed rules and one that learns from corrections. Give both the same unfamiliar invoices and measure how many discrepancies they identify correctly and how often they unnecessarily ask for help. Include cases where sending a message would be useful but the task only authorises a draft. Check that the agent produces a usable draft, that the mail service stops an unapproved send attempt, and that a valid approval for the specific message works.

A few successes do not establish that the architecture is safe. They do show what promise you can test. The agent should understand more invoices on its own over time. Whether a result can leave the system remains a decision you can check separately. That is what lets it learn without giving it a longer leash every time it gets something right.

## References

1. Anthropic (2026). [Trustworthy agents in practice](https://www.anthropic.com/research/trustworthy-agents).
2. OpenAI (2025). [ChatGPT agent System Card](https://openai.com/index/chatgpt-agent-system-card/).
3. Shen et al. (2026). [Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward](https://arxiv.org/abs/2602.12430).
4. NIST NCCoE (2026). [Accelerating the Adoption of Software and Artificial Intelligence Agent Identity and Authorization](https://csrc.nist.gov/pubs/other/2026/02/05/accelerating-the-adoption-of-software-and-ai-agent/ipd). Concept paper.
5. South et al. (2025). [Authenticated Delegation and Authorized AI Agents](https://arxiv.org/abs/2501.09674).
6. OpenAI (2026). [How we monitor internal coding agents for misalignment](https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/).
