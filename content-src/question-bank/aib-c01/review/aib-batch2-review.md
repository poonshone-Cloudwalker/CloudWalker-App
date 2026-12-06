# AIB-C01 batch 2 (Domain 2, aws-aib-225..252)

All drafts (`origin: generated-practice`, `reviewStatus: draft`). Bold = correct answer.

## aws-aib-225 · Skill 2.1.1 · scenario · easy
An engineering VP wants to shorten the time developers spend writing routine code and tests. Which AI capability maps most directly to this outcome?

- **A. An AI coding assistant that suggests code and tests**
- B. A computer vision model that inspects products  
  _Why not:_ Vision inspects images, not code.
- C. A demand forecasting model for inventory  
  _Why not:_ Forecasting predicts demand, not code.
- D. A sentiment model that scores customer reviews  
  _Why not:_ Sentiment analysis reads opinions, not code.

**Why:** AI coding assistants generate code and test suggestions, mapping directly to the outcome of faster routine development work.

Docs: [What is Generative AI? - Gen AI Explained - AWS](https://aws.amazon.com/what-is/generative-ai/)

## aws-aib-226 · Skill 2.1.1 · scenario · easy
A pharmaceutical R&D team spends weeks reading new scientific papers to spot findings relevant to its programs. Which AI use case fits this business outcome best?

- A. Image generation for marketing materials  
  _Why not:_ Marketing images don't help research review.
- B. Route optimization for delivery fleets  
  _Why not:_ Routing isn't related to reading papers.
- **C. Summarization and search of research literature**
- D. Dynamic pricing for retail products  
  _Why not:_ Pricing isn't related to research.

**Why:** Generative AI can summarize and search large volumes of text, which maps to the outcome of faster literature review in research and development.

Docs: [What is Generative AI? - Gen AI Explained - AWS](https://aws.amazon.com/what-is/generative-ai/)

## aws-aib-227 · Skill 2.1.2 · scenario · hard
A company with no in-house AI skills partners with a consultancy to build its first AI solution, but wants to run and improve the solution itself within two years. What should the partnership include?

- A. Exclusive vendor ownership of all the solution's code and data  
  _Why not:_ Vendor ownership creates lock-in.
- B. A clause preventing the company from hiring AI staff  
  _Why not:_ That blocks the company's own goal.
- C. A fixed-price contract with no documentation deliverables  
  _Why not:_ Without documentation, the company can't take over.
- **D. Knowledge transfer and joint delivery, so internal skills grow**

**Why:** When partnering to fill a capability gap that the company wants to close, the agreement should build internal capability, for example through knowledge transfer, shared delivery, and documentation.

Docs: [An Overview of the AWS Cloud Adoption Framework](https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/welcome.html)

## aws-aib-228 · Skill 2.1.2 · scenario · easy
A company must keep customer data in its home country by regulation. It is choosing between two AI SaaS vendors with similar features. What should it confirm first?

- A. Which vendor has the more attractive user interface  
  _Why not:_ Interface design doesn't address compliance.
- **B. Where each vendor stores and processes customer data**
- C. Which vendor has the larger marketing budget  
  _Why not:_ Marketing spend is irrelevant.
- D. Which vendor's office is closest to headquarters  
  _Why not:_ Office location doesn't determine data location.

**Why:** Regulatory compliance requirements, such as data residency, are a key factor in build-buy-partner decisions. A vendor that can't meet them is unsuitable regardless of features.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-229 · Skill 2.1.3 · scenario · hard
A promising AI initiative needs senior engineers to hand-label new data every week to stay accurate, and those engineers are already overloaded. Which prioritization factor raises the strongest concern?

- **A. Sustainability, since the ongoing effort may not be maintainable**
- B. Strategic alignment, since the initiative supports a strategic goal  
  _Why not:_ Alignment supports the initiative; it isn't the concern.
- C. Business value, since the pilot showed clear benefits  
  _Why not:_ Value is a strength here, not a concern.
- D. Visibility, since executives have seen the demo  
  _Why not:_ Executive visibility isn't a prioritization criterion.

**Why:** Initiatives are prioritized on value, feasibility, sustainability, and strategic alignment. An initiative that depends on scarce experts' continuous effort may not be sustainable over time.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-230 · Skill 2.1.3 · scenario · easy
An AI pilot for a product line is going well, but the company has just decided to exit that product line next quarter. What should leadership do with the pilot?

- A. Scale it immediately to all regions  
  _Why not:_ Scaling invests in a line being exited.
- **B. Terminate it and redirect the resources**
- C. Double its budget to finish sooner  
  _Why not:_ More budget wastes money on a closing line.
- D. Keep it running indefinitely as a demo  
  _Why not:_ An indefinite demo consumes resources without value.

**Why:** Prioritization includes deciding to scale, pause, or terminate. When strategic alignment disappears, a good pilot should still be stopped and its resources redirected.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-231 · Skill 2.1.4 · scenario · hard
A company wants an ML model to predict a type of equipment failure that has happened only three times in fifteen years. Why is ML likely the wrong approach?

- A. Because equipment sensor data can never be stored in the cloud.  
  _Why not:_ Cloud storage isn't the issue.
- B. Because ML models can only predict events in retail settings.  
  _Why not:_ ML isn't limited to retail.
- **C. Because three examples are too few for a model to learn from.**
- D. Because failure prediction must always use generative AI.  
  _Why not:_ Generative AI doesn't solve a lack of data.

**Why:** ML learns from examples. With only a handful of occurrences, there isn't enough data to learn reliable patterns, so other approaches, such as engineering inspections or rules, are more appropriate.

Docs: [What is AI? - Artificial Intelligence Explained - AWS](https://aws.amazon.com/what-is/artificial-intelligence/)

## aws-aib-232 · Skill 2.1.5 · scenario · hard
A company plans to move its customer-service assistant to a different foundation model that is cheaper. Which consideration is most important before switching?

- **A. Re-testing prompts and outputs, since a new model can behave differently**
- B. Changing the assistant's name so customers notice the switch  
  _Why not:_ Renaming doesn't protect quality.
- C. Deleting all logs from the old model before the switch  
  _Why not:_ Old logs help compare behavior.
- D. Switching on a Friday so that any issues appear over the weekend  
  _Why not:_ Weekend launches reduce the team available to respond.

**Why:** Moving between AI platforms or models can change output quality and behavior. Prompts and results should be re-tested against agreed criteria before the switch, to protect performance.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-233 · Skill 2.1.5 · scenario · hard
A bank is moving loan-document checks from a manual team to an AI solution. What protects business continuity during the transition?

- A. Reassigning the manual team before the AI goes live  
  _Why not:_ Losing the team removes the fallback.
- B. Turning off the manual process on launch day  
  _Why not:_ No fallback remains if problems appear.
- **C. Running both in parallel, with a fallback to the manual process**
- D. Launching to all branches at once to save time  
  _Why not:_ A big-bang launch increases continuity risk.

**Why:** Running the old and new processes in parallel, and keeping a fallback, lets the bank compare results and continue operating if the AI solution underperforms.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-234 · Skill 2.1.5 · scenario · easy
A team wants to move order handling to an AI solution, but its order data is spread across three systems with different product codes. What should happen first?

- A. Launch the AI solution now and fix the data later  
  _Why not:_ Bad data leads to bad results at launch.
- **B. Prepare and align the data the AI will depend on**
- C. Choose the most expensive model to compensate  
  _Why not:_ A pricier model can't fix inconsistent data.
- D. Ask staff to stop using all three systems today  
  _Why not:_ Stopping the systems disrupts operations.

**Why:** Data readiness is a key consideration before moving a process to AI. Inconsistent, fragmented data leads to poor results, so it should be aligned first.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-235 · Skill 2.1.5 · concept · medium
Which cost is most often overlooked when planning a move from one AI platform to another?

- A. The new platform's usage fees for the first year  
  _Why not:_ New usage fees are usually estimated.
- B. The old platform's usage fees until it is retired  
  _Why not:_ Old fees are already known.
- C. Office space for the AI team during the move  
  _Why not:_ Office space isn't specific to the transition.
- **D. Migration, re-testing, and retraining staff**

**Why:** Transition costs go beyond usage fees. They include migration work, re-validation, integration changes, and training staff, which are easy to miss in a business case.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-236 · Skill 2.2.1 · concept · easy
Which of these is an intangible benefit of an AI initiative?

- A. A reduction in monthly cloud spending  
  _Why not:_ Spending reduction is tangible.
- B. An increase in quarterly revenue  
  _Why not:_ Revenue growth is tangible.
- **C. Higher employee satisfaction with their tools**
- D. Fewer paid overtime hours  
  _Why not:_ Fewer paid hours is a tangible cost saving.

**Why:** Intangible benefits, such as employee satisfaction or customer satisfaction, are real but not directly measured in money. Cost reductions and revenue growth are tangible.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-237 · Skill 2.2.1 · scenario · easy
A support director wants to show that an AI assistant improves the customer experience, not just costs. Which KPI should be added?

- **A. Customer satisfaction scores after each interaction**
- B. The number of servers that run the assistant  
  _Why not:_ Server counts measure infrastructure, not experience.
- C. The size of the AI team's annual budget  
  _Why not:_ Budget size measures input, not outcome.
- D. The number of prompts the team has written  
  _Why not:_ Prompt counts measure activity, not outcome.

**Why:** Customer satisfaction scores measure the experience directly, making an intangible benefit visible alongside cost KPIs.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-238 · Skill 2.2.2 · scenario · hard
A retailer measured its baseline order-processing time only during January, its quietest month, then launched an AI tool in November, its busiest. Why is this comparison misleading?

- A. Because baselines should never be measured before launch  
  _Why not:_ Baselines must be measured before launch.
- B. Because January data is too old to store  
  _Why not:_ Storage isn't the issue.
- C. Because AI tools always perform worse in November  
  _Why not:_ There's no such rule.
- **D. Because the baseline doesn't reflect comparable seasonal conditions**

**Why:** A baseline must reflect comparable conditions. Measuring in a quiet month and comparing to a peak month mixes seasonal effects with the AI's effect.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-239 · Skill 2.2.3 · scenario · hard
Finance reviews a first-year AI business case: total cost $400,000 and measured benefits $500,000. What ROI should finance report?

- A. 125%  
  _Why not:_ This is benefit divided by cost, not net return.
- **B. 25%**
- C. 80%  
  _Why not:_ This is cost divided by benefit.
- D. 20%  
  _Why not:_ This divides net gain by benefit instead of cost.

**Why:** ROI = (benefit - cost) / cost = ($500,000 - $400,000) / $400,000 = 25%.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-240 · Skill 2.2.3 · scenario · hard
A business case for an AI tool counts the first-year license and setup costs, then claims a five-year ROI. Which omission is most likely to overstate the ROI?

- A. The cost of the project's kickoff meeting in year one  
  _Why not:_ A meeting is a trivial cost.
- B. The name of the vendor's account manager for the deal  
  _Why not:_ That isn't a cost.
- C. The number of slides used in the business case deck  
  _Why not:_ That isn't a cost.
- **D. Ongoing costs in years 2 to 5, such as usage and support**

**Why:** A comprehensive ROI framework includes costs over the whole period. Leaving out ongoing usage, monitoring, maintenance, and support makes multi-year ROI look better than it is.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-241 · Skill 2.2.3 · scenario · hard
An AI recommendation engine raised average order value, but the ROI case only counts staff time saved. What should the analysis add?

- **A. Revenue growth from the higher average order value**
- B. The cost of the office coffee machine each year  
  _Why not:_ Unrelated costs don't belong.
- C. The model's total number of parameters  
  _Why not:_ Model size isn't a business benefit.
- D. The total number of pages on the website  
  _Why not:_ Page count isn't a benefit.

**Why:** Comprehensive ROI frameworks include revenue growth as well as time savings, cost reduction, and productivity gains. Leaving out revenue understates the value.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-242 · Skill 2.2.4 · scenario · medium
Six weeks into an AI drafting tool's rollout, which measure best predicts whether it will deliver long-term value?

- A. The total spent on the launch event  
  _Why not:_ Launch spend doesn't predict value.
- **B. The share of AI drafts users accept or lightly edit**
- C. The number of features in the vendor's roadmap  
  _Why not:_ Roadmaps don't measure usefulness.
- D. The length of the user manual  
  _Why not:_ Manual length doesn't predict value.

**Why:** Leading indicators predict later success. A high, rising acceptance rate of AI output shows users find it useful, which predicts later productivity and value.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-243 · Skill 2.2.5 · concept · easy
Before launch, a team wants to estimate the monthly cost of the AWS services its AI solution will use. Which tool is designed for this?

- A. AWS Marketplace  
  _Why not:_ Marketplace is for buying third-party software.
- B. Amazon Bedrock Guardrails  
  _Why not:_ Guardrails filter content.
- **C. AWS Pricing Calculator**
- D. Amazon SageMaker AI  
  _Why not:_ SageMaker AI builds and runs ML models.

**Why:** AWS Pricing Calculator lets you model planned usage and estimate costs before deployment. Cost Explorer analyzes actual spending afterward.

Docs: [What is AWS Pricing Calculator? - AWS Pricing Calculator](https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html)

## aws-aib-244 · Skill 2.2.5 · concept · easy
A team runs steady, predictable SageMaker AI workloads all year. Which option lowers the cost in exchange for a usage commitment?

- A. On-demand pricing with no commitment  
  _Why not:_ On-demand has no discount for commitment.
- B. Buying more instances than needed  
  _Why not:_ Overprovisioning raises costs.
- C. Turning off cost reports  
  _Why not:_ Reports don't change prices.
- **D. Savings Plans for that usage**

**Why:** Savings Plans offer lower prices in exchange for a commitment to a consistent amount of usage over a term, which suits steady workloads.

Docs: [What are Savings Plans? - Savings Plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html)

## aws-aib-245 · Skill 2.2.5 · concept · hard
Finance wants AI assistant costs that are easy to predict per employee, regardless of how many questions each person asks. Which pricing structure fits best?

- A. Consumption-based pricing per token  
  _Why not:_ Token-based cost varies with usage.
- **B. Seat-based pricing per user**
- C. Instance-based pricing per hour  
  _Why not:_ Instance cost depends on running hours, not users.
- D. Spot pricing that varies by demand  
  _Why not:_ Spot pricing varies, so it's not predictable.

**Why:** Seat-based pricing charges per user, so cost scales with headcount rather than usage, making per-employee budgeting predictable.

Docs: [AI Workspace - AWS Quick - AWS](https://aws.amazon.com/quick/), [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-246 · Skill 2.2.5 · concept · hard
How do consumption-based and instance-based pricing differ for AI workloads?

- A. Consumption-based is billed per user; instance-based per request.  
  _Why not:_ Per-user billing is seat-based.
- B. Both are billed only when a model is being trained.  
  _Why not:_ Both apply to inference too.
- **C. Consumption-based charges for usage; instance-based charges for running capacity.**
- D. Instance-based has no cost when idle; consumption-based always does.  
  _Why not:_ Running instances cost money even when idle.

**Why:** Consumption-based pricing charges for what you use, such as tokens or requests. Instance-based pricing charges for provisioned capacity while it runs, even if idle.

Docs: [Amazon Bedrock Pricing](https://aws.amazon.com/bedrock/pricing/), [What is Amazon SageMaker AI? - Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html)

## aws-aib-247 · Skill 2.3.1 · scenario · hard
A new AI-native competitor offers insurance quotes in two minutes instead of the industry's two days, and is winning younger customers. What should an established insurer's strategist do first?

- **A. Assess where AI could speed up its own process, and the value at stake**
- B. Lower prices across all of its products immediately to hold share  
  _Why not:_ Price cuts don't address speed.
- C. Wait for the AI-native competitor to fail on its own  
  _Why not:_ Waiting cedes the market.
- D. Copy the competitor's mobile app design exactly as it is  
  _Why not:_ Copying the design doesn't fix the underlying process.

**Why:** Assessing the competitive landscape means understanding where AI gives the rival an advantage and where the insurer could respond, then acting on the customer value at stake.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-248 · Skill 2.3.1 · concept · easy
Which public signals help a strategist assess how competitors are adopting AI?

- **A. AI-related product launches, job postings, and announcements**
- B. Their employees' personal email addresses and phone numbers  
  _Why not:_ Personal emails aren't public intelligence.
- C. Their internal network diagrams and system passwords  
  _Why not:_ Internal diagrams aren't public.
- D. Their unpublished board minutes and private strategy papers  
  _Why not:_ Unpublished minutes aren't public.

**Why:** Public signals, such as product launches, job postings for AI roles, and announcements, show competitors' AI investments legitimately.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-249 · Skill 2.3.2 · scenario · hard
A logistics firm built an AI routing system for its own fleet that cut fuel costs sharply. Other shippers ask to use it. Which business model transformation does this suggest?

- A. Because it lets a company skip responsible AI reviews entirely  
  _Why not:_ Governance still applies.
- B. Because it removes any need to measure business value  
  _Why not:_ Value still needs measurement.
- C. Because it guarantees lower prices than every competitor  
  _Why not:_ It doesn't guarantee lower prices.
- **D. Because usage creates data that improves the product, drawing more use**

**Why:** AI can transform a business model by turning an internal capability into a product or service sold to others, opening a new revenue stream.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-250 · Skill 2.3.3 · concept · hard
Why can a "data flywheel" create a sustainable competitive advantage?

- **A. Offer the capability to other shippers as a paid service**
- B. Shut the system down to protect the trade secret  
  _Why not:_ Shutting it down destroys value.
- C. Keep using the system only for the original fleet  
  _Why not:_ That ignores the opportunity.
- D. Give the code away publicly for anyone to use  
  _Why not:_ Giving it away forfeits the advantage.

**Why:** In a data flywheel, product usage generates proprietary data that improves the AI, making the product better and attracting more users. Competitors find it hard to copy this compounding loop.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-251 · Skill 2.3.4 · scenario · hard
In a company's industry, AI-powered personalization has become standard, and customers now expect it. How should this affect its investment level?

- **A. Invest enough to reach parity, since lacking it loses customers**
- B. Invest nothing, since there is no longer any advantage  
  _Why not:_ Lacking a standard capability loses business.
- C. Invest only in unrelated experiments in other areas  
  _Why not:_ Experiments don't meet customer expectations.
- D. Wait for the technology to become obsolete first  
  _Why not:_ Waiting loses customers now.

**Why:** When an AI capability becomes table stakes in a mature market, investing to keep parity is necessary to avoid losing customers, even if it no longer differentiates.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)

## aws-aib-252 · Skill 2.3.4 · scenario · medium
In an industry where almost no one uses AI yet and its value is unproven, what investment approach fits best?

- A. A massive, all-in transformation in year one  
  _Why not:_ All-in bets are risky when value is unproven.
- B. No investment until competitors prove the value  
  _Why not:_ Waiting may cede an early advantage.
- C. Large infrastructure purchases before any use case is chosen  
  _Why not:_ Infrastructure without use cases wastes money.
- **D. Small, focused experiments to learn where value exists**

**Why:** When an industry's AI maturity is low and value is uncertain, small, focused bets let a company learn quickly without overcommitting, then scale what works.

Docs: [AWS Certified AI Business Strategist (AIB-C01) - AWS Certified AI Business Strategist](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html)
