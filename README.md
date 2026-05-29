# Web3ShowED | Onchain Ecosystem Observatory

![Onchain ecosystem preview](assets/blockchain-ecosystem-hero.png)

Web3ShowED is a bilingual static learning website for understanding how a blockchain ecosystem works from the bottom up. It explains the base layer, nodes, execution environments, developer tooling, applications, communities, roles, token flows, business models, and everyday user impact through a clean interactive interface.

Web3ShowED 是一个中英双语 Web3 视觉学习网站，用“从底层到上层”的方式解释一条区块链生态如何运作，适合给新手、Builder、社区贡献者和普通用户建立整体认知。

## Screenshots

![English home screen](assets/screenshots/home-en.png)

![English layered explainer](assets/screenshots/layers-en.png)

![English build workflow](assets/screenshots/build-en.png)

## Highlights

- Bilingual Chinese / English interface with local language memory.
- Supports direct language links such as `?lang=en` and `?lang=zh`.
- Covers Ethereum, Bitcoin, Solana, Base, Polygon, Arbitrum, and Cosmos.
- Layer-by-layer explanation of consensus, nodes, execution, tooling, apps, governance, token economics, and users.
- Product-building paths for DeFi, NFT / Creator, Infrastructure, and Community / DAO projects.
- Role map for engineers, product, design, operations, growth, research, governance, and compliance.
- User journeys for newcomers, builders, contributors, and asset users.
- Refined visual background, smooth section transitions, scroll reveal animations, and reduced-motion support.
- Ready for Cloudflare Pages and Vercel static deployment.

## Project Structure

```text
.
├── assets/
│   └── blockchain-ecosystem-hero.png
├── index.html
├── styles.css
├── app.js
├── _headers
├── vercel.json
└── README.md
```

## Run Locally

Open `index.html` directly in a browser, or start a small static server:

```bash
python -m http.server 4175 --bind 127.0.0.1
```

Then visit:

```text
http://127.0.0.1:4175/
```

## Deploy

### Cloudflare Pages

The project includes `_headers` for Cloudflare Pages security and cache headers.

1. Open Cloudflare Workers & Pages.
2. Create a Pages project.
3. Use Direct Upload / Upload assets.
4. Upload this project folder with `index.html` at the root.
5. Deploy and share the generated `*.pages.dev` URL.

### Vercel

The project includes `vercel.json` for headers and asset caching.

With the Vercel CLI:

```bash
npm i -g vercel
vercel login
vercel --cwd "D:\work\web3视觉学习"
```

With GitHub:

1. Push this repository to GitHub.
2. Import it in Vercel.
3. Choose Other / No Framework.
4. Leave Build Command empty.
5. Use the project root as Output Directory.
6. Deploy.

## Repository Description

Suggested GitHub About description:

```text
A bilingual visual learning site that explains blockchain ecosystems from base layer to users, covering chains, products, communities, jobs, token flows, and Web3 business models.
```

Suggested topics:

```text
web3, blockchain, ethereum, base, solana, bitcoin, defi, education, static-site, bilingual
```

## Notes

This site is for education and demonstration only. It is not investment advice. Always verify official docs, contract addresses, and risk notices before using any onchain product.
