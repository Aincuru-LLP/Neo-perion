# Cloud & DevOps (AWS) — Service Page Content

> Area: **Cloud & DevOps** · IDs `CLD-001` → `CLD-060` · **60 services → 10 pages**
> Cloud platform: **AWS only**. DevOps tools: Jenkins, Docker, Kubernetes (EKS), Terraform, Helm, Prometheus/Grafana
> Source: **new area, not in the AINCURU Master Services PDF.** The lead must approve it before it goes live.
> Brand: AINCURU · *Context Before Intelligence*

---

## Read this first (intern brief)

Same rules as the Web, Product and AI files:

```
/services/cloud-devops                  → Area hub: hero + 10 category cards
/services/cloud-devops/<page-slug>      → 10 category pages, each with 4 capability cards
```

| # | Section | `ServiceData` field | Rule |
|---|---|---|---|
| 1 | Hero | `heroHeadline`, `heroSubtext`, `ctaText` | Max 12 words in the headline |
| 2 | Problem | `problem { headline, body }` | As written below |
| 3 | What we build | `solutions[]` | **Exactly 4 cards** |
| 4 | Tools strip | `technologies[]` | Logos/names from the **Tools** column only |
| 5 | Example | `caseStudy` | Illustrative only. **No client names or numbers** |
| 6 | How we work | `process[]` | Shared 4 steps (below) |
| 7 | FAQs | `faqs[]` | 3 per page |
| 8 | CTA | `ctaText` | “Talk to a cloud engineer” |

**Important rules for this area**
- **AWS only.** Do not mention Azure, Google Cloud or other clouds anywhere on these pages.
- **Do not claim** “AWS Partner”, “AWS Certified” or any badge or certification unless the lead confirms it. Use `[ADD certification]` instead.
- **Never invent** uptime %, cost-saving %, client names or testimonials. Use `[ADD metric]`.
- Use the official AWS service names (e.g. *Amazon EKS*, *AWS Lambda*), spelled exactly as written here.
- Use logos only from official brand kits (AWS Architecture Icons, Jenkins, Docker, Kubernetes). Don't redraw or recolour them.

### Shared “How we work” process (use on all 10 pages)

1. **Assess**: review your current setup, workloads, risks and costs.
2. **Design**: an AWS architecture and DevOps plan, agreed before we build.
3. **Automate & build**: infrastructure as code, containers and CI/CD pipelines.
4. **Operate & optimise**: monitor, secure, tune costs and improve continuously.

### Task tracker

| Task | Page | Slug | Covers | Owner | Status |
|---|---|---|---|---|---|
| T-CLD-00 | Cloud & DevOps hub | `cloud-devops` | all | | Not started |
| T-CLD-01 | AWS Strategy & Migration | `aws-migration` | 001–006 | | Not started |
| T-CLD-02 | AWS Architecture & Infrastructure | `aws-architecture` | 007–012 | | Not started |
| T-CLD-03 | Docker & Containers | `docker-containers` | 013–018 | | Not started |
| T-CLD-04 | Kubernetes on AWS (EKS) | `kubernetes-eks` | 019–024 | | Not started |
| T-CLD-05 | CI/CD with Jenkins | `jenkins-ci-cd` | 025–030 | | Not started |
| T-CLD-06 | Infrastructure as Code | `infrastructure-as-code` | 031–036 | | Not started |
| T-CLD-07 | Serverless on AWS | `aws-serverless` | 037–042 | | Not started |
| T-CLD-08 | Monitoring & Observability | `monitoring-observability` | 043–048 | | Not started |
| T-CLD-09 | Cloud Security & Compliance | `aws-cloud-security` | 049–054 | | Not started |
| T-CLD-10 | Cost Optimisation & Managed Ops | `aws-managed-ops` | 055–060 | | Not started |

---

## T-CLD-00 · Area hub page

**Slug:** `cloud-devops`

- **Eyebrow:** Cloud & DevOps
- **Headline:** AWS infrastructure that ships faster and breaks less.
- **Subtext:** We design, automate and run your workloads on AWS with Docker, Kubernetes and Jenkins pipelines, so releases are routine, not risky.
- **CTA:** Talk to a cloud engineer

| Group | Card title | One-liner |
|---|---|---|
| Move | AWS Strategy & Migration | Move to AWS with a plan, not a leap. |
| Move | AWS Architecture & Infrastructure | Secure, scalable foundations on AWS. |
| Build | Docker & Containers | Package once, run the same everywhere. |
| Build | Kubernetes on AWS (EKS) | Run containers at scale on Amazon EKS. |
| Build | CI/CD with Jenkins | Automated build, test and deploy on every change. |
| Build | Infrastructure as Code | Your whole AWS setup in version control. |
| Build | Serverless on AWS | Pay only when your code runs. |
| Run | Monitoring & Observability | See problems before your users do. |
| Run | Cloud Security & Compliance | Lock down accounts, data and access. |
| Run | Cost Optimisation & Managed Ops | Lower AWS bills, with 24/7 care. |

---

## T-CLD-01 · AWS Strategy & Migration

**Slug:** `aws-migration` · **Covers:** CLD-001 → CLD-006

**Hero**
- **Headline:** Move to AWS with a plan, not a leap.
- **Subtext:** Assessment, landing zone and phased migration of servers, databases and apps, with minimal downtime.

**Problem**
- **Headline:** On-premise or ad-hoc hosting holds the business back.
- **Body:** Ageing servers are expensive, hard to scale and risky to change, and an unplanned migration can cause outages.

| Card | One-liner | Tools | Services |
|---|---|---|---|
| Cloud Readiness Assessment | Inventory workloads and choose the right migration path. | AWS Migration Hub, AWS Application Discovery Service | CLD-001, CLD-002 |
| Landing Zone & Account Setup | Multi-account AWS foundation with guardrails from day one. | AWS Control Tower, AWS Organizations | CLD-003 |
| Server & Database Migration | Lift-and-shift or re-platform with minimal downtime. | AWS Application Migration Service, AWS DMS | CLD-004, CLD-005 |
| Modernise After Migration | Move from VMs to containers and managed services. | Amazon ECS, Amazon EKS, Amazon RDS | CLD-006 |

**Service list (reference only):** CLD-001 Cloud readiness assessment · CLD-002 Migration strategy & roadmap · CLD-003 AWS landing zone setup · CLD-004 Server migration (rehost/replatform) · CLD-005 Database migration · CLD-006 Post-migration modernisation

**Example (illustrative):** An on-premise app and database move to AWS over a planned weekend cut-over.

**FAQs**
1. **Will there be downtime?** We plan cut-overs to keep downtime minimal and agree the timing with you.
2. **Do we have to rebuild our apps?** No. Many workloads move as they are and are modernised afterwards.
3. **Where do we start?** With a readiness assessment that ranks which workloads to move first.

---

## T-CLD-02 · AWS Architecture & Infrastructure

**Slug:** `aws-architecture` · **Covers:** CLD-007 → CLD-012

**Hero**
- **Headline:** AWS foundations built right the first time.
- **Subtext:** Networking, compute, storage and databases designed for security, availability and growth.

**Problem**
- **Headline:** Cloud resources were set up by hand, without a design.
- **Body:** Open networks, single points of failure and oversized servers create risk and waste money.

| Card | One-liner | Tools | Services |
|---|---|---|---|
| Networking & VPC Design | Private subnets, load balancers and secure connectivity. | Amazon VPC, Elastic Load Balancing, Route 53 | CLD-007 |
| Compute & Auto Scaling | Right-sized instances that scale with demand. | Amazon EC2, EC2 Auto Scaling | CLD-008 |
| Storage, Databases & CDN | Durable storage, managed databases and fast delivery. | Amazon S3, Amazon RDS, Aurora, CloudFront | CLD-009, CLD-010 |
| High Availability & Disaster Recovery | Multi-AZ design and tested recovery plans. | Multi-AZ, AWS Backup, AWS Elastic Disaster Recovery | CLD-011, CLD-012 |

**Service list (reference only):** CLD-007 VPC & network architecture · CLD-008 Compute & auto scaling · CLD-009 Storage architecture · CLD-010 Managed database setup · CLD-011 High-availability design · CLD-012 Backup & disaster recovery

**Example (illustrative):** A web app runs across two Availability Zones behind a load balancer.

**FAQs**
1. **Do you follow AWS best practices?** We design against the AWS Well-Architected Framework.
2. **Can you review our existing setup?** Yes. An architecture review lists risks and fixes by priority.
3. **What happens if a zone goes down?** Multi-AZ designs keep the application running.

---

## T-CLD-03 · Docker & Containerization

**Slug:** `docker-containers` · **Covers:** CLD-013 → CLD-018

**Hero**
- **Headline:** Package once. Run the same everywhere.
- **Subtext:** Dockerised applications that behave identically on a laptop, in testing and in production on AWS.

**Problem**
- **Headline:** “It works on my machine” breaks every release.
- **Body:** Different environments cause failed deployments, slow onboarding and hard-to-reproduce bugs.

| Card | One-liner | Tools | Services |
|---|---|---|---|
| Application Dockerisation | Turn existing apps into lean, secure Docker images. | Docker, Dockerfile, multi-stage builds | CLD-013, CLD-014 |
| Local Dev with Docker Compose | One command to run the whole stack locally. | Docker Compose | CLD-015 |
| Private Image Registry | Store, version and scan images securely. | Amazon ECR, image scanning | CLD-016 |
| Containers on Amazon ECS & Fargate | Run containers without managing servers. | Amazon ECS, AWS Fargate | CLD-017, CLD-018 |

**Service list (reference only):** CLD-013 Application containerisation · CLD-014 Docker image optimisation & hardening · CLD-015 Docker Compose dev environments · CLD-016 Amazon ECR registry setup · CLD-017 Amazon ECS deployment · CLD-018 AWS Fargate serverless containers

**Example (illustrative):** A monolithic app is containerised and deployed on ECS Fargate.

**FAQs**
1. **ECS or Kubernetes?** ECS is simpler for most teams. EKS suits larger or multi-service platforms.
2. **Are the images secure?** We use minimal base images and scan every image in Amazon ECR.
3. **Can new developers start faster?** Yes. Docker Compose gives them the full stack in minutes.

---

## T-CLD-04 · Kubernetes on AWS (Amazon EKS)

**Slug:** `kubernetes-eks` · **Covers:** CLD-019 → CLD-024

**Hero**
- **Headline:** Kubernetes at scale, without the headaches.
- **Subtext:** Production-ready Amazon EKS clusters with autoscaling, Helm deployments and GitOps.

**Problem**
- **Headline:** Containers have outgrown simple hosting.
- **Body:** Many services, teams and environments need orchestration, and self-managed Kubernetes is complex and fragile.

| Card | One-liner | Tools | Services |
|---|---|---|---|
| EKS Cluster Setup | Secure, production-grade clusters on AWS. | Amazon EKS, eksctl, managed node groups | CLD-019 |
| Helm & GitOps Deployments | Repeatable releases driven from Git. | Helm, Argo CD | CLD-020, CLD-021 |
| Autoscaling & Cost Control | Scale pods and nodes to match real demand. | HPA, Karpenter, Cluster Autoscaler | CLD-022 |
| Cluster Security & Upgrades | RBAC, network policies and safe version upgrades. | IAM Roles for Service Accounts, RBAC | CLD-023, CLD-024 |

**Service list (reference only):** CLD-019 Amazon EKS cluster setup · CLD-020 Helm chart development · CLD-021 GitOps with Argo CD · CLD-022 Pod & node autoscaling · CLD-023 Kubernetes security & RBAC · CLD-024 Cluster upgrades & maintenance

**Example (illustrative):** Ten microservices are deployed to EKS through Helm charts stored in Git.

**FAQs**
1. **Do we really need Kubernetes?** Not always. We'll tell you if ECS or serverless fits better.
2. **Who upgrades the cluster?** We plan and run upgrades, or train your team to.
3. **Can we see what's running?** Yes. Monitoring is set up with the cluster (see Monitoring & Observability).

---

## T-CLD-05 · CI/CD with Jenkins

**Slug:** `jenkins-ci-cd` · **Covers:** CLD-025 → CLD-030

**Hero**
- **Headline:** Every commit built, tested and ready to ship.
- **Subtext:** Jenkins pipelines that automate build, test, security scans and deployment to AWS.

**Problem**
- **Headline:** Releases are manual, slow and risky.
- **Body:** Hand-run deployments cause mistakes, late-night fixes and fear of shipping.

| Card | One-liner | Tools | Services |
|---|---|---|---|
| Jenkins Setup on AWS | Scalable Jenkins with agents that spin up on demand. | Jenkins, Amazon EC2 / EKS agents | CLD-025 |
| Pipeline as Code | Versioned Jenkinsfiles for build, test and release. | Jenkinsfile, shared libraries, GitHub/GitLab | CLD-026, CLD-027 |
| Quality & Security Gates | Tests, code quality and image scans before deploy. | SonarQube, Trivy, unit/integration tests | CLD-028 |
| Automated Deployments | Blue-green and rolling deploys with rollback. | Docker, Amazon ECR, Amazon EKS/ECS | CLD-029, CLD-030 |

**Service list (reference only):** CLD-025 Jenkins installation & scaling · CLD-026 Declarative pipeline development · CLD-027 Jenkins shared libraries · CLD-028 Automated testing & security gates · CLD-029 Deployment automation to AWS · CLD-030 Release strategies (blue-green / rolling)

**Example (illustrative):** A pull request merge triggers build, tests, image push and deployment to staging.

**FAQs**
1. **We already have Jenkins. Can you fix it?** Yes. We audit, clean up and modernise existing pipelines.
2. **Can a bad release be undone?** Yes. Pipelines include automated rollback.
3. **Does it work with GitHub or GitLab?** Yes. Pipelines trigger on push and pull requests.

---

## T-CLD-06 · Infrastructure as Code

**Slug:** `infrastructure-as-code` · **Covers:** CLD-031 → CLD-036

**Hero**
- **Headline:** Your entire AWS setup, in version control.
- **Subtext:** Terraform and CloudFormation that make every environment repeatable, reviewable and recoverable.

**Problem**
- **Headline:** Infrastructure is clicked together by hand.
- **Body:** Nobody knows exactly what's deployed, environments drift apart and rebuilding after a failure is guesswork.

| Card | One-liner | Tools | Services |
|---|---|---|---|
| Terraform on AWS | Reusable modules for your full AWS stack. | Terraform, Terraform modules | CLD-031, CLD-032 |
| CloudFormation & AWS CDK | Native AWS IaC where it fits best. | AWS CloudFormation, AWS CDK | CLD-033 |
| Environments & State Management | Identical dev, staging and production. | S3 remote state, DynamoDB locking, workspaces | CLD-034 |
| IaC in CI/CD & Drift Detection | Plan, review and apply changes through pipelines. | Jenkins, terraform plan/apply, policy checks | CLD-035, CLD-036 |

**Service list (reference only):** CLD-031 Terraform implementation · CLD-032 Reusable Terraform modules · CLD-033 CloudFormation / CDK templates · CLD-034 Environment & state management · CLD-035 IaC pipelines · CLD-036 Import of existing resources & drift detection

**Example (illustrative):** A new staging environment is created from code in one pipeline run.

**FAQs**
1. **Terraform or CloudFormation?** Terraform for flexibility, CloudFormation/CDK for AWS-native teams. We advise per project.
2. **Can you codify what we already have?** Yes. Existing resources can be imported into Terraform.
3. **Who can change the infrastructure?** Changes go through reviewed pull requests and pipelines.

---

## T-CLD-07 · Serverless on AWS

**Slug:** `aws-serverless` · **Covers:** CLD-037 → CLD-042

**Hero**
- **Headline:** No servers to manage. Pay only when code runs.
- **Subtext:** APIs, background jobs and event-driven workflows built on AWS Lambda and managed services.

**Problem**
- **Headline:** Servers sit idle but still cost money.
- **Body:** Always-on servers for spiky or occasional workloads waste budget and need constant patching.

| Card | One-liner | Tools | Services |
|---|---|---|---|
| Serverless APIs | Scalable APIs without servers to manage. | AWS Lambda, Amazon API Gateway | CLD-037 |
| Event-Driven Workflows | Decoupled systems that react to events. | Amazon EventBridge, Amazon SQS, Amazon SNS | CLD-038, CLD-039 |
| Serverless Data | Fast, managed storage that scales automatically. | Amazon DynamoDB, Amazon S3 | CLD-040 |
| Orchestration & Scheduled Jobs | Multi-step processes and cron jobs. | AWS Step Functions, EventBridge Scheduler | CLD-041, CLD-042 |

**Service list (reference only):** CLD-037 Serverless API development · CLD-038 Event-driven architecture · CLD-039 Queues & notifications · CLD-040 DynamoDB data modelling · CLD-041 Step Functions workflows · CLD-042 Scheduled & background jobs

**Example (illustrative):** Uploaded files trigger a Lambda that processes them and notifies the user.

**FAQs**
1. **Is serverless right for every app?** No. It suits spiky and event-driven work, and we'll advise honestly.
2. **What about cold starts?** We design and tune functions to keep latency acceptable.
3. **Can it work with our containers?** Yes. Serverless and containers often run side by side.

---

## T-CLD-08 · Monitoring, Logging & Observability

**Slug:** `monitoring-observability` · **Covers:** CLD-043 → CLD-048

**Hero**
- **Headline:** See problems before your users do.
- **Subtext:** Metrics, logs, traces and alerts across AWS, Kubernetes and your applications, all on one screen.

**Problem**
- **Headline:** Outages are found by customers first.
- **Body:** Without monitoring, issues go unnoticed, root causes take hours to find and the team firefights blind.

| Card | One-liner | Tools | Services |
|---|---|---|---|
| AWS Monitoring & Alerts | Metrics, dashboards and alarms for every service. | Amazon CloudWatch, Amazon SNS | CLD-043, CLD-044 |
| Kubernetes & App Metrics | Deep visibility into clusters and services. | Prometheus, Grafana | CLD-045 |
| Centralised Logging | Search all logs in one place. | CloudWatch Logs, Amazon OpenSearch Service | CLD-046 |
| Tracing & Incident Response | Follow requests end to end and respond fast. | AWS X-Ray, runbooks, on-call alerts | CLD-047, CLD-048 |

**Service list (reference only):** CLD-043 CloudWatch dashboards · CLD-044 Alerting & notification setup · CLD-045 Prometheus & Grafana for EKS · CLD-046 Centralised log management · CLD-047 Distributed tracing · CLD-048 Incident response runbooks

**Example (illustrative):** An alert fires on rising error rates and the dashboard points to the failing service.

**FAQs**
1. **Will we be flooded with alerts?** No. We tune alerts to signal real problems only.
2. **Can you monitor apps you didn't build?** Yes. We instrument existing applications.
3. **Who responds at night?** Your team, or us under a managed operations plan (see T-CLD-10).

---

## T-CLD-09 · Cloud Security & Compliance (AWS)

**Slug:** `aws-cloud-security` · **Covers:** CLD-049 → CLD-054

**Hero**
- **Headline:** Lock down your AWS accounts, data and access.
- **Subtext:** Least-privilege access, encryption, threat detection and DevSecOps built into every layer.

**Problem**
- **Headline:** Cloud misconfigurations expose data.
- **Body:** Over-permissive access, public buckets and leaked secrets are among the most common causes of cloud breaches.

| Card | One-liner | Tools | Services |
|---|---|---|---|
| Identity & Access | Least-privilege roles, SSO and MFA. | AWS IAM, IAM Identity Center | CLD-049 |
| Data Protection & Secrets | Encrypt data and keep secrets out of code. | AWS KMS, AWS Secrets Manager | CLD-050 |
| Threat Detection & Edge Protection | Detect threats and block attacks at the edge. | Amazon GuardDuty, AWS WAF, AWS Shield | CLD-051, CLD-052 |
| Compliance & DevSecOps | Continuous checks and security in the pipeline. | AWS Security Hub, AWS Config, CloudTrail | CLD-053, CLD-054 |

**Service list (reference only):** CLD-049 IAM & access management · CLD-050 Encryption & secrets management · CLD-051 Threat detection · CLD-052 Web application firewall & DDoS protection · CLD-053 Compliance monitoring & audit logging · CLD-054 DevSecOps pipeline integration

**Example (illustrative):** A security review removes public S3 access and moves secrets into Secrets Manager.

**FAQs**
1. **Can you audit our current AWS account?** Yes, with a prioritised list of findings and fixes.
2. **Do you help with compliance?** We set up the controls and audit trails that compliance needs. Certification itself is done with your auditor.
3. **Where are our secrets stored?** In AWS Secrets Manager, never in code or config files.

---

## T-CLD-10 · Cost Optimisation & Managed Cloud Operations

**Slug:** `aws-managed-ops` · **Covers:** CLD-055 → CLD-060

**Hero**
- **Headline:** Lower AWS bills. Infrastructure that's always looked after.
- **Subtext:** Cost reviews, right-sizing and round-the-clock managed operations for your AWS environment.

**Problem**
- **Headline:** The AWS bill keeps growing and nobody owns operations.
- **Body:** Idle resources, oversized instances and no on-call ownership waste money and leave systems exposed.

| Card | One-liner | Tools | Services |
|---|---|---|---|
| Cost Review & FinOps | See where money goes, and stop the waste. | AWS Cost Explorer, AWS Budgets, Cost & Usage Reports | CLD-055, CLD-056 |
| Right-Sizing & Savings Plans | Pay for what you need, at the best rate. | AWS Compute Optimizer, Savings Plans, Spot Instances | CLD-057 |
| Managed Operations & Patching | Updates, backups and health checks, handled. | AWS Systems Manager, AWS Backup | CLD-058, CLD-059 |
| DevOps Support & Enablement | On-call support and training for your team. | Runbooks, on-call, knowledge transfer | CLD-060 |

**Service list (reference only):** CLD-055 AWS cost audit · CLD-056 Budgets, tagging & cost reporting · CLD-057 Right-sizing & Savings Plans · CLD-058 Patch & configuration management · CLD-059 Managed backup & recovery · CLD-060 DevOps support & team enablement

**Example (illustrative):** A cost review finds idle resources, and scheduled shutdowns cut non-production spend.

**FAQs**
1. **How much can we save?** It depends on your usage. The cost audit gives you real numbers, not guesses.
2. **Is support 24/7?** Support hours are agreed per plan. `[ADD confirmed support hours]`
3. **Will we lose control of our account?** No. You keep full ownership, and access is role-based and audited.

---

## Definition of done (per page)

- [ ] Hero, problem, 4 cards, tools strip, example, process and 3 FAQs added to `servicesData.ts`
- [ ] AWS only: no other cloud provider mentioned
- [ ] No certification/partner claims and no invented numbers (`[ADD …]` used instead)
- [ ] Official AWS service names and official logos only
- [ ] Page renders on desktop and mobile with no console errors
- [ ] SEO title and meta description set
- [ ] `npm run lint` passes, PR raised to `product_chnages`
