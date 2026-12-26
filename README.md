# AI Marketing Solutions

**AI and automation for online stores, with a person making the money decisions.**
Arabic-first (English via the header switch or `?lang=en`).

🔗 **Live demo:** [ai-marketing-solutions.lovable.app](https://ai-marketing-solutions.lovable.app)

---

## The idea

A store can sell well and still lose money: losing ads run overnight, unconfirmed cash-on-delivery orders come back, and ROAS ignores product cost. The page shows how a system handles that.

| Section | What it shows |
|---|---|
| **Control room demo** | Approve or reject a budget proposal and see the projected profit change (sample data) |
| **How it works** | Automation (n8n), AI agent (MCP), human approval, and who does what |
| **Order journey** | Ad to repeat purchase, stage by stage |
| **Net profit calculator** | Product cost, ad spend and refused orders included; three stated scenarios |
| **Services** | Setup, content, media buying, numbers and campaign control |

The calculator logic is in `src/lib/growthModel.ts` and tested in `src/test/growthModel.test.ts`. All copy is in `src/content/copy.ts`.

## Built with

React · TypeScript · Vite · Tailwind CSS · shadcn/ui · started on Lovable

## Want this for your store?

Built by **Mohamed Ali Hafez (Abo Malek)**, [AI Solutions Egypt](https://aisolutions-egypt.com).
Let's talk on [LinkedIn](https://www.linkedin.com/in/moh-ali-ai-solutions).
