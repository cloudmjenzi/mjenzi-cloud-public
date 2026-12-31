---
title: "Forward Deployed Engineering: how it works, with examples from insurance and hospitals"
date: 2026-12-31
summary: What FDE is, the four stages of an engagement, and what it could look like for a motor insurer and a hospital, including where a person must stay in charge.
author: Mjenzi Cloud team
tags: FDE, AI, Insurance, Healthcare
image: /blog/images/fde-cover.png
image_alt: Illustration of two engineers in yellow working at a shared table with insurance and hospital staff, with a process map on the wall behind them
---

Many AI and cloud projects stall between the demo and daily use. The demo works on clean sample data. Then it meets a claims system from 2009, a shared mailbox, a cautious compliance team and staff who already have a full day's work.

**Forward Deployed Engineering (FDE)** is a way of working built for that gap. Engineers join your team, learn how the work is really done, build on your systems with your people, and stay until it runs.

This post explains how FDE works, then walks through two examples: a motor insurer and a hospital. Both are illustrations we made up to show the method. They are not client case studies.

## What FDE is

The role is usually traced to [Palantir](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers), which placed engineers alongside customers to get its software working in real operations. AI companies have since adopted it widely, because AI depends so heavily on each organisation's own data, rules and habits.

At Mjenzi, FDE is how we consult. Here is how it differs from the usual options:

| | Traditional consulting | Buying software | FDE |
|---|---|---|---|
| **What you get** | A report and recommendations | A product to configure | A working system in your environment |
| **Who builds it** | You, or another supplier | The vendor, for all customers | Our engineers and your team, together |
| **How it fits your process** | Described on paper | You adapt to the product | Built around how your staff work |
| **At the end** | The report is delivered | The subscription continues | Your team runs it, with our support if you want it |

FDE isn't always the right choice. If a standard product does what you need, buy it. FDE earns its place when the problem crosses several systems, involves sensitive data, or depends on knowledge that lives in people's heads.

## Why it helps enterprises

- **You find the real problem early.** Sitting with the people who do the work shows the exceptions and workarounds that never reach a requirements document.
- **You see working software in weeks.** Staff react to something they can use, so mistakes surface while they are still cheap to fix.
- **Legacy systems are part of the plan.** The engineers who design the solution also have to connect it to what you already run.
- **Risk and compliance join at the start.** They help set the limits, so they aren't asked to approve a finished system they have never seen.
- **Your team learns by building.** Handover starts in the first week, because your people work on the system throughout.

## The four stages

We run FDE in four stages. The timings below are an example for one well-defined use case. Access to systems and data is usually what moves them most.

| Stage | Example timing | What happens | What you have at the end |
|---|---|---|---|
| **1. Plan** | Weeks 1–2 | Watch the work, map the process, check the data, agree the limits | One chosen use case, a baseline and a target |
| **2. Build** | Weeks 3–8 | Build in short cycles on real, protected data, with users testing every week | A working system, tested by the people who will use it |
| **3. Run** | Weeks 9–11 | Go live with a small group beside the current process, then widen | Measured results and a decision to expand, change or stop |
| **4. Hand over** | Week 12 | Runbooks, training and support arrangements | A system your team owns and can change |

### Plan: pick one thing and measure it

A good first use case is frequent, tedious and measurable, and a mistake can be caught before it does harm. We record how the process performs today, because without a baseline nobody can say later whether it improved.

### Build: test against real cases

We collect a set of past cases with known correct answers and test every version against it. This tells you how often the system is wrong, and on which kinds of case. That is far more useful than an impressive demo.

### Run: go live next to the old process

The system first works in the background, where its output is compared with what staff decided. Then a small group uses it for real, with a simple way to switch it off. It expands only if the numbers hold.

### Hand over: leave no mystery

You get the code, the configuration, the test cases and the runbooks. Your team should be able to run the system, change it and explain it to an auditor without calling us.

## Example 1: a motor insurer

![A damaged car photographed on a phone, then claim documents being checked, then a claims handler approving the result](/blog/images/fde-insurance.svg)

**The situation.** A mid-sized insurer receives motor claims by email, WhatsApp, phone and through brokers. Handlers retype details into the claims system, chase missing documents and look up policy wording. Simple claims wait in the same queue as complex ones, and customers call to ask what is happening.

**What the engineers would find by sitting with the team.** Management may ask for AI that estimates repair costs from photos. A few days beside the handlers could show that the bigger delay is much plainer: files arrive incomplete, and each missing document adds another round of messages. That is the better place to start.

**What we would build**

```flow
System | Collect the claim | Email, WhatsApp and broker submissions land in one queue, matched to the policy.
AI | Read the documents | Pulls out dates, vehicle, driver and incident details, and shows where each one came from.
AI | Check for gaps | Lists what is missing and drafts a message to the customer asking for all of it at once.
AI | Summarise and sort | Finds the relevant policy wording, flags anything unusual and suggests a queue.
Person | Decide the claim | A handler reviews the file, corrects it if needed, and approves, declines or refers it.
System | Record everything | The decision, the reason and the AI's suggestions are saved for audit.
```

**Limits agreed at the start**

- The system never declines a claim or accuses anyone of fraud. It can flag a file for a person to look at.
- Every extracted detail links back to the source document, so handlers can check it in seconds.
- Results are compared across customer groups and regions, to catch unfair patterns.

**What we would measure:** time from first contact to a complete file, messages per claim, handler time per claim, how often handlers correct the AI, and complaints.

## Example 2: a hospital

![A patient in a hospital bed, then a discharge summary on a clipboard, then a doctor signing it off](/blog/images/fde-hospital.svg)

**The situation.** Patients who are well enough to go home wait hours for paperwork. A doctor has to write the discharge summary from notes, lab results and medication charts in different systems. Pharmacy, billing and transport each wait for someone to tell them. Meanwhile, new patients wait for beds.

**What the engineers would find by sitting on the ward.** The request might be for a dashboard to predict bed demand. Following a few discharges from start to finish could show that beds are held up by the summary and by teams working one after another when they could work in parallel. Predicting demand would not fix either problem.

**What we would build**

```flow
Person | Mark the patient as likely to go home | The ward team decides on the morning round. The system never makes this call.
System | Tell everyone at once | Pharmacy, billing, transport and housekeeping each see their task and can start.
AI | Draft the summary | Built only from the patient's own record, with a link to the source of each statement.
AI | Point out gaps | Highlights missing results or medication changes that have no explanation.
Person | Review, correct and sign | The doctor is responsible for the final summary. Nothing is sent without a signature.
System | Send and update | The summary goes to the patient and their next clinician, and the bed shows as free once cleaned.
```

**Limits agreed at the start**

- The system does paperwork and coordination. It does not diagnose, recommend treatment or decide who goes home.
- Access follows existing clinical roles, and every view of a record is logged.
- If the system is down, the ward goes back to its current process, and staff have practised doing so.
- Clinical leaders own the safety review. If a later use case supports clinical decisions, check first whether it counts as a medical device in your country.

**What we would measure:** time from the decision to discharge until the bed is free, doctor time per summary, errors found at review, medication corrections and readmissions. The last two matter because a faster discharge is only better if it is still safe.

## What the two examples share

The industries are different, but the pattern is the same:

1. **The first request was not the best starting point.** Watching the work changed the plan.
2. **AI prepares and people decide.** Reading, drafting and checking are automated. Judgement is not.
3. **Much of the value is ordinary engineering.** Shared queues, connected systems and clear task lists matter as much as the model.
4. **Every AI statement can be traced to its source.** That makes checking quick and audits possible.

## Data protection comes first

Claims files and health records are among the most sensitive data an organisation holds, so three questions belong in the Plan stage.

**Where will the data be processed?** Many organisations prefer or need to keep it in-country. Our [data residency guide](/blog/data-residency-kenya-south-africa-botswana-australia.html) covers Kenya, South Africa, Botswana and Australia.

**Is a person really making the decision?** South Africa's POPIA and [Kenya's Data Protection Act](https://new.kenyalaw.org/akn/ke/act/2019/24) both have rules on significant decisions made only by automated means. In Australia, since 10 December 2026, organisations covered by the Privacy Act must [explain in their privacy policy](https://www.oaic.gov.au/news/media-centre/new-ai-transparency-rule-gives-australians-greater-control-over-their-data) how they use automated decision-making that could significantly affect people. A human review step only counts if the reviewer has the time and authority to disagree.

**Who can see what, and is it recorded?** Access controls, encryption and audit logs should be there from the first prototype that touches real data.

> This is general information, not legal advice. Check the rules for your sector and country with your own legal, compliance or clinical governance team.

## How Mjenzi can help you deliver it

*Mjenzi* is Swahili for "builder". We can supply the engineers and the infrastructure the system runs on, so you have one team to call.

- **FDE engineers** work with your team on-site or remotely, from the first process map to handover.
- **Private AI** runs open models on [GPUs in our regions or on your own hardware](/ai.html), so sensitive data doesn't have to go to a public AI service.
- **Cloud or on-premises hosting** is your choice: [use our cloud or have us build yours](/cloud.html).
- **Security monitoring** is available from our [managed eSOC](/esoc.html) once you are live.

## How to start

You don't need a finished AI strategy. Bring us:

1. **One process** that is slow, repetitive or frustrating
2. **One person** who owns it and can make decisions
3. **A few hours** with the people who do the work every day

If you'd like to see where you stand first, take the [5-minute assessment](/assessment.html). If you already have a process in mind, [talk to our FDE engineers](/?topic=fde#contact). If a simpler tool would do the job, we'll tell you.
