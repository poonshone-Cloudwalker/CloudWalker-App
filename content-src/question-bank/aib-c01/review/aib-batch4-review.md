# AIB-C01 batch 4 (Domain 4, aws-aib-277..300)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-aib-277 · Skill 4.1.1 · scenario · easy
In a readiness workshop, the CEO wants AI to grow revenue, the CFO wants it only for cost cutting, and the COO sees no need for it. Which readiness dimension is weakest?

- A. Technical infrastructure  
  _Why not:_ Nothing here concerns infrastructure.
- B. Data quality  
  _Why not:_ Nothing here concerns data.
- C. Model accuracy  
  _Why not:_ No model exists yet.
- **D. Leadership alignment**

**Why:** Leadership alignment is a critical readiness dimension. Executives with conflicting goals for AI make it hard to set priorities, fund initiatives, and sustain them.

Docs: [An Overview of the AWS Cloud Adoption Framework](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/welcome.html)

## aws-aib-278 · Skill 4.1.2 · concept · hard
Which description best fits an organization at the enterprise-scale stage of AI maturity?

- A. A few enthusiasts try public chatbots on their own, with no projects  
  _Why not:_ That describes the very beginning of the journey.
- B. Several pilots run separately, but none has reached production  
  _Why not:_ That describes the experimentation stage.
- **C. Many AI solutions run in production on shared platforms with consistent governance**
- D. Leaders are discussing whether to start learning about AI  
  _Why not:_ That precedes any adoption.

**Why:** At enterprise scale, AI is deployed broadly in production, supported by shared platforms, consistent governance, and measured value, rather than isolated experiments.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-279 · Skill 4.1.3 · scenario · hard
A company has strong data, skilled engineers, and several AI models in production, but no inventory of them, no approval process, and no named owners. Where is its main capability gap?

- A. People  
  _Why not:_ The company has skilled people.
- **B. Governance**
- C. Technology  
  _Why not:_ The technology is in place.
- D. Data  
  _Why not:_ The data is strong.

**Why:** Capability gaps are assessed across people, process, technology, and governance. Missing inventories, approvals, and ownership are governance gaps.

Docs: [Foundational capabilities - An Overview of the AWS Cloud Adoption Framework](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html)

## aws-aib-280 · Skill 4.1.3 · scenario · easy
An AI tool produces accurate risk scores, but underwriters never see them, because the scores aren't part of their daily workflow. Where is the gap?

- **A. Process: the output isn't part of daily work**
- B. Technology: the model isn't accurate enough  
  _Why not:_ The scores are accurate.
- C. Data: the model's input data is missing  
  _Why not:_ The model has the data it needs.
- D. Governance: the model was never approved  
  _Why not:_ Nothing indicates a missing approval.

**Why:** AI creates value only when its outputs are built into business processes. Accurate scores that nobody uses point to a process gap.

Docs: [Foundational capabilities - An Overview of the AWS Cloud Adoption Framework](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html)

## aws-aib-281 · Skill 4.1.4 · scenario · hard
A company with no AI in production, scattered data, and no AI governance wants to start by buying an advanced multi-agent platform. What should a strategist advise?

- A. Buy the platform now and build the foundations around it later  
  _Why not:_ Advanced tools fail without foundations.
- B. Pause all AI work until a perfect data platform is complete  
  _Why not:_ Waiting for perfection delays all value.
- C. Hire external agents to replace the internal teams  
  _Why not:_ Replacing teams doesn't build capability.
- **D. Invest first in foundations and a few focused use cases**

**Why:** Investments should match the current maturity level. Early-stage companies get more value from foundations, such as data, governance, and skills, plus focused use cases, before advanced platforms.

Docs: [Your cloud transformation journey - An Overview of the AWS Cloud Adoption Framework](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/your-cloud-transformation-journey.html)

## aws-aib-282 · Skill 4.2.1 · scenario · easy
The data an AI project needs exists and is high quality, but getting access requires approvals from four departments that take three months. Which data readiness issue is this?

- A. Data volume  
  _Why not:_ Volume isn't the problem.
- B. Data accuracy  
  _Why not:_ The data is high quality.
- **C. Data access**
- D. Data format  
  _Why not:_ Format isn't mentioned.

**Why:** Data readiness includes accessibility. Even good data delays AI initiatives if teams can't get to it in a reasonable time.

Docs: [What are Data Silos? - Data Silos Explained - AWS](https://aws.amazon.com/what-is/data-silos/)

## aws-aib-283 · Skill 4.2.2 · concept · medium
Why does an organization need a data strategy before scaling AI?

- A. To choose which programming language the data scientists use  
  _Why not:_ Language choice is a technical detail.
- **B. To set how data is collected, owned, governed, and shared**
- C. To replace the need for any further data quality checks  
  _Why not:_ Quality checks are still needed.
- D. To make sure that every piece of data is kept forever  
  _Why not:_ Keeping everything forever isn't a strategy.

**Why:** A data strategy defines how data is managed, owned, governed, and shared to support business goals, which gives AI initiatives a reliable foundation.

Docs: [What is Data Strategy? - Data Analytics Strategy Explained - AWS](https://aws.amazon.com/what-is/data-strategy/)

## aws-aib-284 · Skill 4.2.2 · scenario · hard
Two business units each refuse to share customer data with the other's AI team, citing unclear rules about misuse. What would unblock this most sustainably?

- A. Order both units to email their data to each other today  
  _Why not:_ Forced, informal sharing ignores the concerns.
- B. Build separate, duplicate AI projects inside each unit  
  _Why not:_ Duplication wastes effort.
- C. Buy a third copy of the customer data from a broker  
  _Why not:_ Buying data doesn't solve internal sharing.
- **D. A sharing framework setting permitted uses and owners**

**Why:** Data sharing frameworks set clear rules on who may use data, for what, and with which protections, which builds trust and enables reuse across units.

Docs: [What is Data Strategy? - Data Analytics Strategy Explained - AWS](https://aws.amazon.com/what-is/data-strategy/)

## aws-aib-285 · Skill 4.2.3 · scenario · hard
An AI assistant must look up orders in the company's 20-year-old order system, which has no APIs and allows only overnight file exports. What does this mean for the initiative?

- A. Nothing; AI tools work without any system integration  
  _Why not:_ Most business AI needs integration.
- B. The assistant should guess order details instead  
  _Why not:_ Guessing produces wrong answers.
- **C. Integration with core systems must be planned and funded first**
- D. The model should be fine-tuned on last year's orders  
  _Why not:_ Old data doesn't give current order status.

**Why:** AI initiatives depend on foundational infrastructure, including integration with core systems. Without real-time access, the assistant can't give current answers.

Docs: [Foundational capabilities - An Overview of the AWS Cloud Adoption Framework](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html)

## aws-aib-286 · Skill 4.3.1 · scenario · hard
The executive sponsor of a company's AI program leaves, and momentum stalls immediately. What would have reduced this risk?

- **A. Broad leadership alignment and a network of AI champions**
- B. Keeping the AI program secret from other executives  
  _Why not:_ Secrecy prevents broader support.
- C. Relying on one technical lead for all decisions  
  _Why not:_ A single person is a single point of failure.
- D. Delaying all AI work until the sponsor returns  
  _Why not:_ Waiting halts progress.

**Why:** Momentum lasts when ownership is shared: aligned leaders across the business and empowered champions keep the program going if one sponsor leaves.

Docs: [An Overview of the AWS Cloud Adoption Framework](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/welcome.html)

## aws-aib-287 · Skill 4.3.2 · scenario · hard
An AI project keeps stalling because nobody on the team can approve use of customer data, so each request waits weeks for someone outside the team. What should change?

- A. Remove the need for any data approvals on the project  
  _Why not:_ Approvals protect customers.
- **B. Add the accountable data owner to the project team**
- C. Replace the business lead with a senior data scientist  
  _Why not:_ That doesn't add data authority.
- D. Use synthetic data for the live production decisions  
  _Why not:_ Synthetic data doesn't replace real production decisions.

**Why:** Cross-functional teams should include the expertise and decision authority the initiative needs, with clear accountability, such as the data owner who can approve data use.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-288 · Skill 4.3.3 · scenario · easy
Leaders announced that a new AI tool would "halve everyone's workload next month." When results are modest, trust drops. What communication approach would have worked better?

- A. Saying nothing at all until the tool is fully proven  
  _Why not:_ Silence breeds rumors and anxiety.
- B. Promising even bigger gains to regain enthusiasm  
  _Why not:_ Bigger promises deepen the problem.
- **C. Setting realistic timelines and updating them openly**
- D. Blaming employees publicly for the low results  
  _Why not:_ Blame damages trust further.

**Why:** Transparent communication includes realistic timelines and outcome expectations. Overpromising damages trust when results take time.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-289 · Skill 4.3.4 · scenario · hard
In a highly risk-averse firm, teams won't try AI because any mistake could reach customers. Which leadership intervention addresses this best?

- A. Requiring every team to launch a customer-facing AI tool this quarter  
  _Why not:_ Forcing launches increases the risk they fear.
- B. Banning AI until the culture changes by itself  
  _Why not:_ Culture rarely changes without action.
- C. Firing managers who don't adopt AI  
  _Why not:_ Punishment deepens fear.
- **D. Providing a safe sandbox with guardrails and internal data for experiments**

**Why:** Risk aversion is a cultural barrier. A controlled sandbox lets teams learn safely without customer exposure, which builds confidence.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-290 · Skill 4.3.4 · scenario · hard
Senior underwriters resist an AI assistant, feeling it devalues their decades of expertise. What intervention is most likely to win them over?

- **A. Involve them in shaping and reviewing the AI, using their expertise**
- B. Mandate use and track each underwriter's acceptance rate  
  _Why not:_ Mandates and surveillance increase resistance.
- C. Move them to roles away from underwriting  
  _Why not:_ Removing experts loses knowledge.
- D. Remove their ability to override the AI  
  _Why not:_ Removing overrides undermines trust and safety.

**Why:** Resistance to change often comes from feeling sidelined. Involving experts in designing, testing, and overseeing the AI values their knowledge and improves the tool.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-291 · Skill 4.3.5 · scenario · easy
A company wants to spark interest in AI and surface practical ideas from employees across departments within a few days. Which approach fits best?

- A. An annual compliance quiz for all staff  
  _Why not:_ A quiz doesn't spark ideas.
- B. A one-page memo from the CEO to everyone  
  _Why not:_ A memo doesn't build hands-on skills.
- **C. A mixed business and technical hackathon**
- D. A long reading list sent out by email  
  _Why not:_ Reading lists are slow and passive.

**Why:** Hackathons are a workforce development approach that builds hands-on AI literacy quickly and surfaces ideas from cross-functional teams.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-292 · Skill 4.3.5 · scenario · easy
A company is rolling out a generative AI assistant to all staff. Alongside training on how to use it, what training should everyone receive?

- **A. Responsible AI use: checking outputs and protecting data**
- B. How to tune model hyperparameters for better accuracy  
  _Why not:_ Tuning is a technical specialist task.
- C. How to build and maintain production data pipelines  
  _Why not:_ Pipelines are an engineering task.
- D. How to write the code that trains machine learning models  
  _Why not:_ Coding isn't needed by all staff.

**Why:** Responsible AI training helps every user check outputs, protect sensitive data, and understand limitations, which is part of building AI literacy.

Docs: [Responsible AI Lens - AWS Well-Architected Framework - Responsible AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html)

## aws-aib-293 · Skill 4.3.6 · concept · easy
When redesigning work around AI, which task is best kept with humans?

- A. Sorting thousands of incoming documents by type  
  _Why not:_ Sorting is routine and suited to AI.
- B. Extracting dates from standard supplier invoices  
  _Why not:_ Extraction is routine and suited to AI.
- C. Summarizing routine internal meeting notes  
  _Why not:_ Routine summaries suit AI with review.
- **D. Giving hard news to a distressed customer**

**Why:** Strategic role design balances human strengths, such as empathy, critical thinking, and creativity, with AI's strengths in routine, high-volume tasks.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-294 · Skill 4.4.1 · concept · medium
In an iterative transformation that moves through envision, experiment, launch, and scale, what happens in the envision phase?

- **A. Identifying business outcomes and AI opportunities**
- B. Rolling the solution out to every region at once  
  _Why not:_ Broad rollout is scaling.
- C. Running production support for the live systems  
  _Why not:_ Production support follows launch.
- D. Retiring the old business process completely  
  _Why not:_ Retirement comes much later.

**Why:** Envision is where leaders identify desired business outcomes and AI opportunities. Experiment, launch, and scale follow, in iterations.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html), [Your cloud transformation journey - An Overview of the AWS Cloud Adoption Framework](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/your-cloud-transformation-journey.html)

## aws-aib-295 · Skill 4.4.2 · scenario · easy
A new AI program needs to build confidence quickly with a skeptical board. Which first project fits best?

- A. A five-year enterprise rebuild of every core system  
  _Why not:_ Long programs delay proof of value.
- B. A high-risk customer-facing agent with no fallback  
  _Why not:_ High risk without fallback can backfire.
- C. A research project with no defined business outcome  
  _Why not:_ No outcome means no proof of value.
- **D. A focused use case showing value within months**

**Why:** Scaling methodologies start with short-term wins that prove value, building support and learning for larger initiatives.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-296 · Skill 4.4.3 · scenario · hard
A company's AI CoE sets standards, but lessons from business-unit teams rarely spread to each other. Which collaboration mechanism helps most alongside the CoE?

- A. Asking each team to keep its lessons private  
  _Why not:_ Private lessons don't spread.
- B. Replacing the CoE with an external vendor  
  _Why not:_ Outsourcing doesn't connect internal teams.
- C. Holding one annual all-hands presentation  
  _Why not:_ Once a year is too infrequent.
- **D. A cross-unit community of practice**

**Why:** CoEs work best with cross-functional collaboration mechanisms, such as communities of practice, which spread lessons and reusable ideas across teams.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-297 · Skill 4.4.4 · scenario · hard
A year after rollout, an AI assistant's dashboard still reports only the number of active users. Which change best tracks long-term value?

- A. Stop measuring, since adoption is already high  
  _Why not:_ Adoption doesn't prove value.
- **B. Add outcome metrics, like resolution time and cost**
- C. Report only the number of prompts sent each day  
  _Why not:_ Prompt counts are activity, not value.
- D. Measure how many slides the AI team presents  
  _Why not:_ Slides aren't value.

**Why:** Success metrics should mature from adoption toward business outcomes, with continuous feedback, to show long-term value.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-298 · Skill 4.4.5 · scenario · easy
A pilot AI tool was built on one engineer's personal account and was never reviewed or recorded in the AI inventory. It's now approved for production. What must happen first?

- **A. Register, review, and move it to managed accounts**
- B. Launch it exactly as is, since the pilot worked  
  _Why not:_ Pilot shortcuts aren't production-ready.
- C. Delete the AI inventory to avoid any conflicts  
  _Why not:_ Inventories support governance.
- D. Let the engineer keep sole control of the tool  
  _Why not:_ Sole control is a single point of failure.

**Why:** Moving from experiment to production requires meeting governance and operational requirements, such as registration, review, and proper ownership and hosting.

Docs: [Responsible AI Lens - AWS Well-Architected Framework - Responsible AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html)

## aws-aib-299 · Skill 4.4.6 · scenario · hard
An AI assistant worked well for 200 pilot users. Leadership plans to open it to 30,000 employees next Monday. What should be assessed before then?

- A. Whether the logo looks good on larger screens  
  _Why not:_ Branding doesn't affect performance.
- B. Whether the pilot team enjoyed the project  
  _Why not:_ Team sentiment isn't a scaling check.
- C. Whether the vendor's office is near headquarters  
  _Why not:_ Office location isn't relevant.
- **D. Capacity, quotas, and response times at the expected load**

**Why:** Scaling raises demand sharply. Capacity, service quotas, latency, and cost at the new load must be checked to protect performance and continuity.

Docs: [Overview - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html)

## aws-aib-300 · Skill 4.4.6 · scenario · hard
An AI-powered order assistant now handles most customer orders. If its single model provider has an outage, orders stop. What should the business plan for?

- A. Nothing, since model providers never have outages  
  _Why not:_ Outages happen.
- **B. Fallbacks, such as an alternate model or manual path**
- C. Shutting down all ordering during any outage  
  _Why not:_ Stopping orders loses revenue.
- D. Asking customers to retry their order the next day  
  _Why not:_ Retrying later loses customers.

**Why:** As AI becomes critical to operations, business continuity planning needs fallbacks, such as alternate models or manual processes, for outages.

Docs: [Overview - Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html)
