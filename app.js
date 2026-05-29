const content = {
  zh: {
    ui: {
      title: "链上生态观察台",
      description: "一个用通俗语言解释区块链、公链生态、产品构建、社区、岗位、代币流通与普通用户影响的交互网站。",
      skipLink: "跳到主要内容",
      mainNav: "主导航",
      brandAria: "链上生态观察台首页",
      brand: "链上生态观察台",
      navLayers: "分层",
      navEcosystem: "生态",
      navBuild: "Build",
      navRoles: "岗位",
      navUsers: "用户",
      languageSwitch: "语言选择",
      heroAlt: "由多层平台、链路和节点组成的区块链生态视觉图",
      heroEyebrow: "从一条链，看懂一个生态",
      heroTitleA: "把区块链拆成",
      heroTitleB: "普通人能理解的层级。",
      heroCopy: "从底层共识、节点、智能合约，到产品、社区、岗位、代币价值和普通用户的真实操作，用一条清晰的链路串起来。",
      chainConsole: "选择要观察的区块链",
      chooseChain: "选择一条链",
      spotlightEyebrow: "链的性格",
      layersTitle: "一条链从底层到上层，发生了什么？",
      layersCopy: "把它想成一座开放城市：底层是道路和规则，中层是开发者搭建筑，上层是用户、社区和商业活动。",
      ecosystemEyebrow: "生态地图",
      ecosystemTitle: "这条链上通常会长出哪些生态？",
      ecosystemCopy: "生态不是一个项目，而是一组相互依赖的角色：基础设施降低门槛，应用吸引用户，流动性和社区让系统持续运转。",
      buildTitle: "在链上 Build 一个产品，通常怎么走？",
      buildCopy: "一个链上产品不只是网页。它还包含钱包连接、链上合约、数据索引、安全审计、流动性、社区反馈和持续治理。",
      productTabs: "产品类型",
      valueTitle: "货币如何流通，价值如何体现？",
      valueCopy: "代币不是凭空“涨跌”的符号。它通常连接了使用成本、安全预算、激励分配、治理权和市场预期。",
      profitTitle: "项目如何盈利？",
      rolesTitle: "社区如何运作？里面需要什么岗位？",
      rolesCopy: "区块链项目不是只有程序员。一个成熟生态通常需要技术、产品、运营、增长、研究、安全、法律合规和社区治理共同协作。",
      roleFilter: "岗位筛选",
      usersTitle: "普通用户怎么操作，又会被怎样影响？",
      usersCopy: "对普通人来说，区块链不是先理解全部技术，而是先理解“我在做什么、钱在哪里、风险是什么、谁能改变规则”。",
      journeyTabs: "用户场景",
      glossaryTitle: "10 个词，看懂链上世界",
      footer: "教育演示用途，不构成投资建议。链上产品和生态会持续变化，实际使用前请核对官方文档、合约地址和风险提示。",
    },
    chains: {
      ethereum: {
        name: "Ethereum",
        short: "ETH",
        tag: "通用智能合约公链",
        summary: "Ethereum 像一层全球共享的结算与合约平台。它的核心价值是安全、开放、可组合：不同应用可以像积木一样互相调用。",
        facts: [
          ["底层规则", "权益证明验证者维护区块，EVM 执行智能合约"],
          ["适合生态", "DeFi、NFT、DAO、RWA、L2 扩容与开发者工具"],
          ["Build 方式", "Solidity / Vyper + EVM 工具链，常部署在主网或 L2"],
          ["货币角色", "ETH 支付 Gas、参与质押安全，并作为链上结算资产"],
        ],
        layerNotes: [
          "底层重点是让很多人共同维护同一套状态，而不是依赖一个公司数据库。",
          "验证者质押 ETH，按规则出块和证明区块；作恶会面临惩罚。",
          "EVM 让合约成为可复用的公共程序，钱包和应用都能读写同一份链上状态。",
          "开发者可以直接调用已有协议，比如 DEX、借贷、预言机和身份协议。",
          "L2、钱包、索引器、节点服务和审计公司共同降低使用成本。",
          "社区通过 EIP、开源客户端、基金会、研究团队和开发者大会推动升级。",
          "用户支付 Gas，应用收取服务费，质押者获得网络奖励，价值围绕安全和使用需求流动。",
          "普通用户常见动作是钱包登录、换币、铸造 NFT、使用 L2、参与治理或质押。",
        ],
        ecosystems: [
          ["DeFi", "去中心化交易所、借贷、稳定币和收益策略，是 Ethereum 最强的可组合场景之一。"],
          ["L2 扩容", "Rollup 把更多交易放到二层执行，再把结果回传 Ethereum，降低手续费和拥堵。"],
          ["NFT 与身份", "NFT 可用于会员、凭证、票务、创作者资产和链上身份记录。"],
          ["DAO 与公共物品", "社区用提案、金库和投票来协调资金、规则与长期路线。"],
          ["RWA 与机构应用", "把债券、基金份额、票据等现实资产映射到链上，追求透明结算和可编程流转。"],
          ["开发者工具", "钱包、RPC、索引器、审计、测试框架、区块浏览器让产品更容易上线。"],
        ],
      },
      bitcoin: {
        name: "Bitcoin",
        short: "BTC",
        tag: "价值结算与抗审查网络",
        summary: "Bitcoin 更像一套极简、稳健的全球记账系统。它优先保证稀缺性、抗审查和长期安全，而不是承载复杂应用逻辑。",
        facts: [
          ["底层规则", "工作量证明矿工竞争出块，节点验证规则"],
          ["适合生态", "价值储存、支付通道、托管、钱包、矿业与部分链上数据场景"],
          ["Build 方式", "围绕脚本、Lightning、侧链、索引服务和金融基础设施构建"],
          ["货币角色", "BTC 是网络原生资产，矿工通过区块补贴和手续费获得收入"],
        ],
        layerNotes: [
          "底层目标是让任何人都能验证总量、转账和规则，而不是频繁改动功能。",
          "矿工用算力争夺出块权，普通节点负责检查每个区块是否符合规则。",
          "脚本能力相对克制，复杂应用通常通过 Lightning、侧链或链下服务实现。",
          "开发产品时更重视钱包体验、私钥安全、支付路径、托管和合规入口。",
          "生态围绕矿业、支付、托管、数据索引、硬件钱包和金融产品展开。",
          "社区文化偏向保守升级：先讨论安全边界，再考虑新功能。",
          "BTC 的价值主要来自稀缺叙事、网络安全、流动性、共识历史和结算需求。",
          "普通用户常见动作是自托管、转账、使用 Lightning 支付、购买硬件钱包或理解手续费。",
        ],
        ecosystems: [
          ["钱包与托管", "帮助用户保存私钥、签名交易、管理地址和备份助记词。"],
          ["Lightning 支付", "通过支付通道做小额高频支付，减少每笔都上主链的成本。"],
          ["矿业生态", "矿机、矿池、电力、运维、托管和风险管理共同决定矿工收入。"],
          ["链上数据", "围绕区块空间、索引、收藏品和数据写入形成新的应用尝试。"],
          ["金融入口", "交易所、支付网关、借贷和 ETF 相关服务让 BTC 更容易进入传统金融语境。"],
          ["安全硬件", "硬件钱包、多签方案和密钥管理服务降低个人或机构丢币风险。"],
        ],
      },
      solana: {
        name: "Solana",
        short: "SOL",
        tag: "高性能消费级应用链",
        summary: "Solana 强调高吞吐和低延迟，像一条更追求实时体验的链。它适合交易频繁、交互密集、希望接近 Web2 手感的应用。",
        facts: [
          ["底层规则", "权益证明网络结合高性能执行环境，提高交易处理速度"],
          ["适合生态", "DEX、支付、DePIN、消费应用、游戏、NFT 与移动端体验"],
          ["Build 方式", "常用 Rust / Anchor，围绕账户模型、程序和客户端 SDK 构建"],
          ["货币角色", "SOL 支付交易费、质押参与网络安全，也作为生态流动性资产"],
        ],
        layerNotes: [
          "底层关注性能：让更多交易在更短时间内被处理。",
          "验证者运行高性能节点，质押者把 SOL 委托给验证者分享网络奖励。",
          "程序和账户模型让状态管理更接近系统工程，开发者要理解账户权限和数据布局。",
          "应用常把链上交互做得更顺滑，比如快速交易、低费用铸造和移动端体验。",
          "生态基础设施包括 RPC、索引、钱包、MEV 工具、流动性协议和开发框架。",
          "社区节奏快，黑客松、消费应用、开发者关系和生态基金会影响很大。",
          "SOL 的价值和网络使用、质押安全、生态活跃度及流动性需求相关。",
          "普通用户常见动作是低成本 swap、买卖 NFT、使用移动钱包、参与空投或消费应用。",
        ],
        ecosystems: [
          ["高频 DeFi", "低费用和快速确认适合订单簿、聚合交易、借贷和收益产品。"],
          ["DePIN", "把真实世界的硬件网络、数据采集和代币激励结合起来。"],
          ["消费应用", "社交、移动端、支付和创作者工具更强调顺滑体验与低门槛。"],
          ["NFT 与文化", "低成本铸造和交易让创作者、收藏社区和会员体系更活跃。"],
          ["游戏与互动", "高频状态更新对链性能要求更高，适合尝试游戏资产和实时交互。"],
          ["基础设施", "RPC、索引器、钱包适配、开发框架和安全工具支撑大量应用上线。"],
        ],
      },
      base: {
        name: "Base",
        short: "ETH",
        tag: "Coinbase 孵化的 Ethereum L2",
        summary: "Base 是 Coinbase 孵化、基于 OP Stack 的 Ethereum 二层。它强调低成本、开发者友好和把更大规模用户带入链上应用。",
        facts: [
          ["底层规则", "Optimistic Rollup 架构，交易在 L2 执行，数据和结算锚定 Ethereum"],
          ["适合生态", "支付、消费应用、Mini Apps、社交、创作者工具、DeFi 与链上代理"],
          ["Build 方式", "EVM 兼容，Solidity 工具链可复用，并接入 Coinbase Wallet、Base Account 等入口"],
          ["货币角色", "Base 上通常用 ETH 支付 Gas，不要把它理解成有独立 Gas 代币的链"],
        ],
        layerNotes: [
          "Base 的底层目标是把 Ethereum 安全和 Coinbase 的用户入口结合起来。",
          "Sequencer 负责排序 L2 交易，L2 数据会回到 Ethereum，方便外部验证和挑战。",
          "EVM 兼容让 Ethereum 开发者可以较低成本迁移合约、前端和审计经验。",
          "开发者可以围绕钱包登录、支付、账户抽象、社交入口和消费场景设计产品。",
          "生态基础设施包括 Coinbase Wallet、Base Account、RPC、桥、索引器、Mini App 分发和开发者奖励。",
          "社区既有 Coinbase 带来的分发能力，也强调开放生态、Builder Grants 和开发者活动。",
          "价值更多体现在链上使用量、支付场景、应用分发、ETH 手续费需求和生态合作，而不是单独 Gas 代币。",
          "普通用户常见动作是从 Coinbase 或钱包进入 Base，低费转账、使用 Mini App、买卖代币或体验消费应用。",
        ],
        ecosystems: [
          ["支付与稳定币", "低费用和 Coinbase 入口适合做全球转账、商户收款、订阅和稳定币支付。"],
          ["Mini Apps", "应用可以嵌入社交或钱包入口，让用户不用理解太多链上细节也能使用。"],
          ["消费应用", "社交、内容、会员、创作者变现和日常工具是 Base 重点强调的方向。"],
          ["DeFi", "DEX、借贷、收益、衍生品和流动性协议为用户提供链上金融入口。"],
          ["开发者激励", "Builder Rewards、Grants、生态展示和导师计划帮助早期项目获得反馈与资源。"],
          ["跨链与钱包", "Ethereum 桥、Solana Bridge、Coinbase Wallet 和 Base Account 降低新用户进入门槛。"],
        ],
      },
      polygon: {
        name: "Polygon",
        short: "POL",
        tag: "EVM 扩容与多链基础设施",
        summary: "Polygon 更像一组帮助 Ethereum 扩容和落地应用的基础设施。它强调低成本、EVM 兼容和面向企业或消费场景的部署能力。",
        facts: [
          ["底层规则", "围绕 EVM 兼容链、扩容网络和零知识技术提供基础设施"],
          ["适合生态", "品牌应用、游戏、支付、企业试点、DeFi 与 NFT"],
          ["Build 方式", "Solidity 工具链友好，适合把 EVM 应用迁移或多链部署"],
          ["货币角色", "原生代币用于手续费、网络安全、治理或生态激励，具体取决于网络"],
        ],
        layerNotes: [
          "底层定位是让 EVM 应用获得更低费用和更多部署选择。",
          "不同网络的验证和数据可用性模型可能不同，开发者要看清部署在哪条网络。",
          "EVM 兼容降低迁移门槛，已有 Solidity 合约和前端工具可复用。",
          "应用常面向大规模用户，比如游戏、品牌会员、票务、积分和支付。",
          "生态基础设施重视跨链、钱包抽象、企业服务、NFT 工具和链上数据。",
          "社区由核心团队、开发者、品牌合作伙伴、验证者和多链用户共同组成。",
          "代币价值通常与网络费用、治理、生态补贴、质押和应用采用度有关。",
          "普通用户常见动作是低费转账、领取 NFT、使用游戏资产或从 Ethereum 跨链进入。",
        ],
        ecosystems: [
          ["品牌与会员", "适合把 NFT、积分、票务和用户权益做成可验证的链上资产。"],
          ["游戏资产", "低成本交易让游戏道具、市场和奖励系统更容易运行。"],
          ["企业试点", "企业可以用 EVM 兼容环境测试结算、凭证和供应链数据。"],
          ["DeFi 与支付", "用户用较低费用进行 swap、支付、借贷或稳定币转账。"],
          ["跨链服务", "桥、聚合器和钱包帮助用户在多条 EVM 链之间移动资产。"],
          ["ZK 基础设施", "零知识证明用于扩容、隐私和验证效率，是长期技术方向之一。"],
        ],
      },
      arbitrum: {
        name: "Arbitrum",
        short: "ARB",
        tag: "Ethereum 二层 Rollup",
        summary: "Arbitrum 像 Ethereum 上方的高速收费站：多数交易在二层执行，安全性最终锚定到 Ethereum，同时降低用户成本。",
        facts: [
          ["底层规则", "Optimistic Rollup 执行交易，并把数据或结果提交到 Ethereum"],
          ["适合生态", "DeFi、衍生品、游戏、DAO 治理、EVM 应用迁移"],
          ["Build 方式", "Solidity / EVM 工具链友好，部署体验接近 Ethereum"],
          ["货币角色", "ETH 常用于支付 Gas，ARB 主要承载治理和生态激励"],
        ],
        layerNotes: [
          "底层思路是继承 Ethereum 安全，同时把执行成本移到二层降低。",
          "Sequencer 负责排序交易，挑战机制用于处理潜在错误状态。",
          "EVM 兼容让开发者可以迁移现有合约、前端和审计经验。",
          "应用常集中在 DeFi、衍生品、收益、游戏和 DAO 金库管理。",
          "生态基础设施包括桥、预言机、DEX、借贷、衍生品、数据服务和多签工具。",
          "社区通过 DAO、提案、生态激励和开发者计划推动网络采用。",
          "价值来自交易活动、Ethereum 安全继承、应用流动性和治理资源配置。",
          "普通用户常见动作是从 Ethereum 桥入资产、低费交易、参与 DeFi 或治理投票。",
        ],
        ecosystems: [
          ["DeFi 核心", "DEX、借贷、收益协议和衍生品构成大量链上交易需求。"],
          ["桥与跨链", "用户从 Ethereum 或其他链进入二层，桥体验直接影响留存。"],
          ["DAO 金库", "治理、拨款、激励计划和多签工具帮助社区管理资金。"],
          ["游戏与应用链", "二层低费用适合游戏经济和更高频的应用交互。"],
          ["开发者迁移", "EVM 兼容让成熟合约、审计流程和前端连接方式可以复用。"],
          ["数据与风控", "索引、监控、清算机器人和风险面板是 DeFi 运转的幕后基础。"],
        ],
      },
      cosmos: {
        name: "Cosmos",
        short: "ATOM",
        tag: "应用链与跨链网络",
        summary: "Cosmos 更像一片由很多独立城市组成的网络。每条应用链可以有自己的规则，再通过 IBC 与其他链通信。",
        facts: [
          ["底层规则", "Cosmos SDK、CometBFT 和 IBC 支撑应用链与跨链通信"],
          ["适合生态", "应用链、跨链 DeFi、模块化基础设施、专用结算网络"],
          ["Build 方式", "团队可构建自己的链，而不只是部署一个合约"],
          ["货币角色", "不同应用链有各自代币，ATOM 常用于 Cosmos Hub 质押和治理"],
        ],
        layerNotes: [
          "底层关注主权：应用可以拥有自己的链、验证者和经济规则。",
          "验证者维护各自链的共识，质押者委托代币参与安全和治理。",
          "开发者可以用模块化方式构建链，把账户、治理、质押和 IBC 功能组合起来。",
          "应用不一定挤在同一条链上，而是为交易所、借贷、隐私、数据等场景建专用链。",
          "生态基础设施包括跨链通信、中继器、钱包、多链浏览器、验证者服务和共享安全。",
          "社区通常围绕各应用链自治，同时通过跨链标准形成更大的网络效应。",
          "价值来自应用链采用、跨链流动性、安全服务、治理权和生态互联程度。",
          "普通用户常见动作是跨链转账、质押、治理投票、使用专用链应用或选择验证者。",
        ],
        ecosystems: [
          ["应用链", "交易所、借贷、隐私、游戏或数据网络都可以拥有自己的链和经济模型。"],
          ["IBC 跨链", "链与链之间传递资产和消息，让生态更像互联网络而不是孤岛。"],
          ["验证者经济", "节点运维、质押、治理和安全声誉是生态的重要组成部分。"],
          ["跨链 DeFi", "资产从不同链汇聚到交易、借贷和收益协议中。"],
          ["模块化服务", "共享安全、数据可用性和链开发工具帮助团队更快启动新链。"],
          ["治理实验", "每条链都有自己的提案、金库、投票和社区文化。"],
        ],
      },
    },
    layers: [
      ["共识与安全", "谁来记账？怎么防止篡改？底层共识决定一条链最重要的可信边界。"],
      ["节点与出块", "节点负责验证数据，出块者或排序者负责把交易打包成区块。"],
      ["执行环境", "交易在哪里被执行？智能合约或程序如何读取、改变链上状态。"],
      ["开发者积木", "钱包、SDK、RPC、预言机、索引器、审计和浏览器让开发变成可协作工程。"],
      ["应用生态", "DEX、借贷、NFT、游戏、支付、身份、社交和企业应用把链变成用户能触摸的产品。"],
      ["社区治理", "开发者、用户、基金会、验证者、投资人和贡献者围绕升级、资金和规则协商。"],
      ["代币经济", "手续费、质押、激励、治理、收入分配和市场预期共同影响代币价值。"],
      ["普通用户", "用户面对的是钱包、手续费、收益、空投、资产安全、隐私和规则变化带来的影响。"],
    ],
    productTypes: {
      defi: {
        label: "DeFi",
        steps: [
          ["明确金融动作", "先定义用户到底是换币、借贷、做市、支付还是管理收益。", ["需求验证", "风险边界"]],
          ["设计合约规则", "把资金流、权限、手续费、清算和紧急开关写成可审计的合约逻辑。", ["合约", "预言机", "审计"]],
          ["接入链上数据", "用索引器、事件日志和价格源把链上状态变成前端能理解的数据。", ["Indexer", "RPC"]],
          ["做钱包体验", "处理连接钱包、签名、Gas、失败提示、交易历史和移动端兼容。", ["Wallet", "UX"]],
          ["启动流动性", "没有流动性，产品就像没有货的市场；需要做市、激励和合作池。", ["LP", "激励"]],
          ["持续风控", "上线后监控合约、预言机、清算、攻击面和治理参数。", ["监控", "治理"]],
        ],
      },
      nft: {
        label: "NFT / Creator",
        steps: [
          ["定义资产意义", "先回答 NFT 是收藏、会员、门票、凭证、游戏道具，还是创作者权益。", ["资产设计", "权益"]],
          ["设计铸造机制", "确定供应量、价格、白名单、版税、元数据和图片托管方式。", ["Mint", "Metadata"]],
          ["构建展示与交易", "用户需要看得懂、买得到、转得走，也能验证真假。", ["市场", "浏览器"]],
          ["组织社区", "NFT 项目强依赖社区身份、内容更新、活动和长期承诺。", ["Discord", "活动"]],
          ["设计后续效用", "会员权益、线下活动、空投、升级、授权和共创决定长期活跃度。", ["会员", "共创"]],
          ["保护品牌与用户", "防钓鱼、合约验证、版权边界和客服响应都很关键。", ["安全", "品牌"]],
        ],
      },
      infra: {
        label: "Infra",
        steps: [
          ["找到开发者痛点", "基础设施产品通常服务开发者：更快节点、更准数据、更安全部署。", ["调研", "SLA"]],
          ["抽象复杂底层", "把多链、节点、签名、索引、密钥、风控封装成稳定 API 或工具。", ["API", "SDK"]],
          ["做可靠性工程", "基础设施一旦宕机，会影响很多下游应用，需要监控、限流和备份。", ["监控", "备份"]],
          ["设计计费模式", "常见收入来自订阅、按量付费、企业合约、节点服务或增值功能。", ["订阅", "企业"]],
          ["赢得开发者信任", "文档、示例、响应速度、开源透明度和社区支持决定采用。", ["文档", "支持"]],
          ["拓展生态合作", "和钱包、协议、交易所、基金会、审计团队形成集成网络。", ["集成", "伙伴"]],
        ],
      },
      community: {
        label: "Community / DAO",
        steps: [
          ["定义共同目标", "社区不是拉群聊天，而是围绕产品、资金、规则或文化形成协作。", ["使命", "边界"]],
          ["设置贡献路径", "让新人知道可以做翻译、内容、代码、设计、BD、治理研究或客服。", ["任务", "激励"]],
          ["建立治理流程", "提案、讨论、投票、执行和复盘要分清，避免所有事都靠情绪推进。", ["提案", "投票"]],
          ["管理金库", "社区资金要有预算、拨款、透明记录和利益冲突披露。", ["金库", "预算"]],
          ["维护公共叙事", "内容、活动、开发者关系和用户案例让外部知道项目在解决什么问题。", ["内容", "活动"]],
          ["防止治理疲劳", "规则越清楚，普通成员越愿意持续参与，而不是只在空投时出现。", ["流程", "留存"]],
        ],
      },
    },
    flowNodes: [
      ["用户", "发起交易", "连接钱包、签名、支付手续费，获得转账、兑换、铸造或借贷服务。"],
      ["应用", "组织需求", "前端和合约把用户需求变成链上动作，并可能收取协议费或服务费。"],
      ["网络", "处理交易", "验证者、矿工或排序者维护区块顺序，手续费成为安全和运营预算的一部分。"],
      ["生态", "分配激励", "代币、积分、补贴、Grant、空投和流动性激励把用户与贡献者拉进系统。"],
      ["市场", "定价预期", "价值由真实使用、稀缺性、现金流、治理权、叙事和风险共同定价。"],
    ],
    profitModels: [
      ["协议手续费", "DEX 交易费、借贷利差、清算费、桥费或铸造费。"],
      ["订阅与 SaaS", "节点、数据、风控、钱包服务、企业 API 按量或按月收费。"],
      ["资产发行", "NFT、会员、游戏道具、链上凭证或应用内经济系统。"],
      ["生态激励", "基金会 Grant、黑客松奖金、合作预算和治理拨款。"],
      ["做市与流动性", "为市场提供流动性，赚取交易费、利差或激励，但承担价格风险。"],
      ["服务收入", "审计、咨询、开发外包、社区运营、法务合规和研究报告。"],
    ],
    roleCategories: {
      all: "全部",
      tech: "技术",
      product: "产品",
      ops: "运营",
      research: "研究",
      governance: "治理",
      compliance: "合规",
    },
    roles: [
      ["tech", "协议工程师", "写底层客户端、共识、虚拟机、桥或链上合约，需要强工程和安全意识。"],
      ["tech", "智能合约工程师", "把产品规则写成可审计合约，关注权限、资金安全、升级和测试。"],
      ["tech", "安全审计员", "寻找合约漏洞、经济攻击和权限风险，是资金密集产品的关键岗位。"],
      ["product", "产品经理", "把复杂链上动作变成用户能理解的流程，定义指标、场景和风险提示。"],
      ["product", "设计师", "处理钱包连接、签名确认、资产展示、错误反馈和新手教育。"],
      ["ops", "社区运营", "维护讨论秩序、组织活动、引导贡献者、把用户问题反馈给产品团队。"],
      ["ops", "增长 / BD", "寻找合作协议、钱包、交易所、KOL、生态基金和企业客户。"],
      ["research", "Token 研究员", "分析代币模型、激励、治理、竞争格局、用户行为和可持续性。"],
      ["governance", "DAO 协调者", "设计提案流程、预算、投票和执行跟踪，减少社区内耗。"],
      ["compliance", "法务合规", "判断地区监管、资产属性、用户限制、隐私和合同风险。"],
    ],
    journeys: {
      newcomer: {
        label: "新手用户",
        title: "第一次进入链上世界",
        intro: "新手最容易被术语淹没。真正的第一课是：钱包不是账号，助记词就是资产控制权，签名不是随便点确认。",
        blocks: [
          ["要做什么", ["安装钱包", "备份助记词", "领取或购买少量 Gas", "尝试一笔小额交易"]],
          ["会遇到什么", ["手续费波动", "交易失败", "钓鱼链接", "跨链和网络切换困惑"]],
          ["如何受影响", ["资产可自主管理", "操作错误也很难撤销", "隐私和风险意识变得重要"]],
        ],
      },
      builder: {
        label: "开发者",
        title: "从 Web2 产品走向链上产品",
        intro: "开发者不只是换一个数据库，而是把一部分规则公开、可验证、可被别人组合调用。好处是开放，代价是安全和体验难度上升。",
        blocks: [
          ["要做什么", ["学习钱包和签名", "选择链和合约框架", "搭前端与索引器", "写测试和部署脚本"]],
          ["会遇到什么", ["Gas 与性能限制", "合约不可随意修改", "安全审计成本", "多链兼容问题"]],
          ["如何受影响", ["产品可被生态复用", "用户资产更透明", "工程流程更强调安全边界"]],
        ],
      },
      contributor: {
        label: "社区贡献者",
        title: "不写代码也能参与生态",
        intro: "很多项目需要翻译、内容、活动、用户支持、治理研究、数据分析和本地化增长。贡献者的关键是持续交付，而不是只等空投。",
        blocks: [
          ["要做什么", ["加入官方社区", "阅读路线图", "认领任务", "提交可验证成果"]],
          ["会遇到什么", ["激励不稳定", "信息噪音多", "治理流程复杂", "需要辨别真假团队"]],
          ["如何受影响", ["获得学习和人脉", "可能获得奖励", "也可能投入时间但没有直接收益"]],
        ],
      },
      investor: {
        label: "资产用户",
        title: "理解价值，也理解风险",
        intro: "代币价格是结果，不是原因。普通资产用户要关注真实使用、收入、解锁、治理、团队执行和安全事件，而不是只看短期叙事。",
        blocks: [
          ["要做什么", ["看官方文档", "查合约和代币分配", "了解费用与收入", "控制仓位和授权"]],
          ["会遇到什么", ["波动很大", "合约风险", "流动性风险", "政策和治理变化"]],
          ["如何受影响", ["获得开放金融入口", "承担自我保管责任", "需要更强的信息判断能力"]],
        ],
      },
    },
    glossary: [
      ["公链", "任何人都可以读取、验证和参与的开放区块链网络。"],
      ["共识", "一群节点在没有中心管理员时，对交易顺序和状态达成一致的机制。"],
      ["Gas", "用户为执行链上操作支付的费用，类似占用公共计算资源的成本。"],
      ["智能合约", "部署在链上的程序，按公开规则自动执行资产和状态变化。"],
      ["钱包", "管理私钥和签名的工具，不是银行账户，丢失助记词通常无法找回。"],
      ["桥", "帮助资产或消息在不同链之间移动的基础设施，也是高风险环节之一。"],
      ["DAO", "用链上规则、金库和投票协调的一种社区组织方式。"],
      ["质押", "把代币委托或锁定给验证者参与网络安全，换取奖励并承担部分风险。"],
      ["TVL", "Total Value Locked，衡量协议中锁定资产规模的常见指标，但不能单独代表质量。"],
      ["空投", "项目把代币分发给用户或贡献者，常用于启动社区和激励早期参与。"],
    ],
  },
  en: {
    ui: {
      title: "Onchain Ecosystem Observatory",
      description: "An interactive explainer for blockchains, public-chain ecosystems, product building, communities, roles, token flows, and user impact.",
      skipLink: "Skip to main content",
      mainNav: "Main navigation",
      brandAria: "Onchain Ecosystem Observatory home",
      brand: "Onchain Ecosystem Observatory",
      navLayers: "Layers",
      navEcosystem: "Ecosystem",
      navBuild: "Build",
      navRoles: "Roles",
      navUsers: "Users",
      languageSwitch: "Language selector",
      heroAlt: "A blockchain ecosystem visual made of layered platforms, links, and network nodes",
      heroEyebrow: "Understand an ecosystem through one chain",
      heroTitleA: "Understand blockchain ",
      heroTitleB: "from bottom to top.",
      heroCopy: "From consensus, nodes, and smart contracts to products, communities, jobs, token value, and everyday user actions, follow the whole system as one clear chain.",
      chainConsole: "Choose a blockchain to explore",
      chooseChain: "Choose a chain",
      spotlightEyebrow: "Chain character",
      layersTitle: "What happens from the base layer to the application layer?",
      layersCopy: "Think of a blockchain as an open city: the base layer is roads and rules, the middle layer is where builders create infrastructure, and the top layer is where users and communities live.",
      ecosystemEyebrow: "Ecosystem map",
      ecosystemTitle: "What usually grows on this chain?",
      ecosystemCopy: "An ecosystem is not one project. It is a network of roles: infrastructure lowers the barrier, apps attract users, and liquidity plus community keep the system moving.",
      buildTitle: "How do teams build an onchain product?",
      buildCopy: "An onchain product is more than a web page. It includes wallet connection, contracts, indexing, security review, liquidity, community feedback, and ongoing governance.",
      productTabs: "Product types",
      valueTitle: "How does money move, and where does value come from?",
      valueCopy: "Tokens are not just symbols that go up and down. They often connect usage costs, security budgets, incentives, governance rights, and market expectations.",
      profitTitle: "How do projects make money?",
      rolesTitle: "How does the community work, and what roles are needed?",
      rolesCopy: "A blockchain project is not only programmers. A mature ecosystem needs engineering, product, operations, growth, research, security, compliance, and governance working together.",
      roleFilter: "Role filter",
      usersTitle: "What do everyday users do, and how are they affected?",
      usersCopy: "For ordinary users, the first step is not understanding every technical detail. It is knowing what they are doing, where the money is, what the risks are, and who can change the rules.",
      journeyTabs: "User scenarios",
      glossaryTitle: "10 terms to understand the onchain world",
      footer: "For educational demonstration only. This is not investment advice. Onchain products and ecosystems change over time; check official docs, contract addresses, and risk notices before using anything.",
    },
    chains: {
      ethereum: {
        name: "Ethereum",
        short: "ETH",
        tag: "General-purpose smart contract chain",
        summary: "Ethereum is a shared global settlement and contract platform. Its core value is security, openness, and composability: apps can call one another like building blocks.",
        facts: [
          ["Base rule", "Proof-of-stake validators maintain blocks, and the EVM executes smart contracts"],
          ["Best fit", "DeFi, NFTs, DAOs, RWAs, L2 scaling, and developer tooling"],
          ["Build style", "Solidity / Vyper plus EVM tooling, often deployed on mainnet or L2s"],
          ["Money role", "ETH pays gas, helps secure the network through staking, and acts as settlement asset"],
        ],
        layerNotes: [
          "The base layer lets many independent participants maintain one shared state instead of trusting a company database.",
          "Validators stake ETH, propose and attest to blocks, and can be penalized for breaking the rules.",
          "The EVM turns contracts into reusable public programs that wallets and apps can read and write.",
          "Builders can call existing protocols such as DEXs, lending markets, oracles, and identity tools.",
          "L2s, wallets, indexers, node services, and auditors reduce cost and complexity for users.",
          "The community coordinates upgrades through EIPs, open-source clients, research teams, foundations, and conferences.",
          "Users pay gas, apps may collect fees, stakers earn network rewards, and value flows around security and demand.",
          "Common user actions include wallet login, swapping, minting NFTs, using L2s, governance, and staking.",
        ],
        ecosystems: [
          ["DeFi", "DEXs, lending, stablecoins, and yield strategies form one of Ethereum's strongest composable markets."],
          ["L2 scaling", "Rollups execute more transactions off the base layer, then post results back to Ethereum to reduce fees and congestion."],
          ["NFTs and identity", "NFTs can represent memberships, credentials, tickets, creator assets, and onchain identity records."],
          ["DAOs and public goods", "Communities coordinate funds, rules, and long-term roadmaps through proposals, treasuries, and votes."],
          ["RWAs and institutions", "Real-world assets such as bonds, fund shares, and invoices can be represented onchain for programmable settlement."],
          ["Developer tooling", "Wallets, RPCs, indexers, audits, test frameworks, and explorers help products launch safely."],
        ],
      },
      bitcoin: {
        name: "Bitcoin",
        short: "BTC",
        tag: "Value settlement and censorship resistance",
        summary: "Bitcoin is closer to a minimal and resilient global ledger. It prioritizes scarcity, censorship resistance, and long-term security over complex application logic.",
        facts: [
          ["Base rule", "Proof-of-work miners compete to produce blocks, and nodes verify rules"],
          ["Best fit", "Store of value, payment channels, custody, wallets, mining, and selected data use cases"],
          ["Build style", "Build around Script, Lightning, sidechains, indexing, and financial infrastructure"],
          ["Money role", "BTC is the native asset; miners earn block subsidy and transaction fees"],
        ],
        layerNotes: [
          "The base goal is that anyone can verify supply, transfers, and rules without frequent feature changes.",
          "Miners compete with hash power, while ordinary nodes check whether each block follows the rules.",
          "Script is intentionally limited, so complex apps usually rely on Lightning, sidechains, or offchain services.",
          "Products emphasize wallet UX, key security, payment routing, custody, and compliance gateways.",
          "The ecosystem includes mining, payments, custody, data indexing, hardware wallets, and financial products.",
          "The culture is conservative about upgrades: security boundaries come before new features.",
          "BTC value comes from scarcity, network security, liquidity, consensus history, and settlement demand.",
          "Common user actions include self-custody, transfers, Lightning payments, hardware wallets, and fee management.",
        ],
        ecosystems: [
          ["Wallets and custody", "Tools help users store keys, sign transactions, manage addresses, and back up seed phrases."],
          ["Lightning payments", "Payment channels enable small and frequent payments without putting every action on the main chain."],
          ["Mining economy", "Machines, pools, power, operations, hosting, and risk management shape miner revenue."],
          ["Onchain data", "Block space, indexing, collectibles, and data inscription create new experiments."],
          ["Financial access", "Exchanges, payment gateways, lending, and ETF-related services connect BTC to traditional finance."],
          ["Security hardware", "Hardware wallets, multisig, and key management reduce loss risk for people and institutions."],
        ],
      },
      solana: {
        name: "Solana",
        short: "SOL",
        tag: "High-performance consumer app chain",
        summary: "Solana emphasizes high throughput and low latency. It fits apps with frequent transactions, dense interaction, and a product feel closer to Web2.",
        facts: [
          ["Base rule", "A proof-of-stake network with a high-performance execution environment"],
          ["Best fit", "DEXs, payments, DePIN, consumer apps, games, NFTs, and mobile experiences"],
          ["Build style", "Often Rust / Anchor, account-model design, programs, and client SDKs"],
          ["Money role", "SOL pays transaction fees, participates in staking security, and supports ecosystem liquidity"],
        ],
        layerNotes: [
          "The base layer focuses on processing more transactions in less time.",
          "Validators run high-performance nodes, and stakers delegate SOL to share network rewards.",
          "Programs and accounts make state management feel more like systems engineering.",
          "Apps often make onchain interaction smoother, with fast swaps, cheap minting, and mobile flows.",
          "Infrastructure includes RPCs, indexes, wallets, MEV tools, liquidity protocols, and developer frameworks.",
          "The community moves quickly through hackathons, consumer apps, developer relations, and ecosystem funding.",
          "SOL value relates to usage, staking security, ecosystem activity, and liquidity demand.",
          "Common user actions include low-cost swaps, NFT trading, mobile wallets, airdrops, and consumer apps.",
        ],
        ecosystems: [
          ["High-frequency DeFi", "Low fees and fast confirmation fit order books, aggregators, lending, and yield products."],
          ["DePIN", "Real-world hardware networks, data collection, and token incentives are combined into open systems."],
          ["Consumer apps", "Social, mobile, payments, and creator tools prioritize smooth UX and low barriers."],
          ["NFTs and culture", "Cheap minting and trading support active creator, collector, and membership communities."],
          ["Games and interaction", "Frequent state updates make performance especially important for games and live experiences."],
          ["Infrastructure", "RPCs, indexers, wallet adapters, frameworks, and security tools support app launches."],
        ],
      },
      base: {
        name: "Base",
        short: "ETH",
        tag: "Coinbase-incubated Ethereum L2",
        summary: "Base is an Ethereum Layer 2 incubated by Coinbase and built on the OP Stack. It focuses on low-cost, developer-friendly access and onboarding larger audiences into onchain apps.",
        facts: [
          ["Base rule", "Optimistic Rollup architecture: transactions execute on L2, while data and settlement anchor to Ethereum"],
          ["Best fit", "Payments, consumer apps, Mini Apps, social, creator tools, DeFi, and onchain agents"],
          ["Build style", "EVM compatible; Solidity tooling works, with Coinbase Wallet, Base Account, and Base distribution channels"],
          ["Money role", "ETH is commonly used for gas on Base; do not treat Base as having a separate native gas token"],
        ],
        layerNotes: [
          "The base goal is to combine Ethereum security with Coinbase's consumer and developer access points.",
          "A sequencer orders L2 transactions, and L2 data is posted back to Ethereum for verification and challenges.",
          "EVM compatibility lets Ethereum developers reuse contracts, frontends, audits, and tooling.",
          "Builders can design around wallet login, payments, account abstraction, social entry points, and consumer use cases.",
          "Infrastructure includes Coinbase Wallet, Base Account, RPCs, bridges, indexers, Mini App distribution, and builder rewards.",
          "The community benefits from Coinbase distribution while still emphasizing open ecosystem building, grants, and developer events.",
          "Value shows up through usage, payment flows, app distribution, ETH fee demand, and ecosystem partnerships rather than a separate gas token.",
          "Common user actions include entering from Coinbase or a wallet, low-fee transfers, Mini Apps, token trading, and consumer apps.",
        ],
        ecosystems: [
          ["Payments and stablecoins", "Low fees and Coinbase access fit remittances, merchant payments, subscriptions, and stablecoin transfers."],
          ["Mini Apps", "Apps can live inside social or wallet surfaces so users can interact without learning every onchain detail first."],
          ["Consumer apps", "Social, content, membership, creator monetization, and everyday tools are a major focus."],
          ["DeFi", "DEXs, lending, yield, derivatives, and liquidity protocols provide open financial rails."],
          ["Builder incentives", "Builder Rewards, grants, ecosystem listings, and mentors help early projects get feedback and resources."],
          ["Bridges and wallets", "Ethereum bridges, Solana Bridge, Coinbase Wallet, and Base Account reduce onboarding friction."],
        ],
      },
      polygon: {
        name: "Polygon",
        short: "POL",
        tag: "EVM scaling and multi-chain infrastructure",
        summary: "Polygon is a family of infrastructure for Ethereum scaling and app deployment. It emphasizes lower costs, EVM compatibility, and enterprise or consumer use cases.",
        facts: [
          ["Base rule", "EVM-compatible chains, scaling networks, and zero-knowledge infrastructure"],
          ["Best fit", "Brand apps, games, payments, enterprise pilots, DeFi, and NFTs"],
          ["Build style", "Solidity tooling is friendly for migrating or deploying EVM apps across chains"],
          ["Money role", "Native tokens may support fees, security, governance, or incentives depending on the network"],
        ],
        layerNotes: [
          "The base positioning is to give EVM apps lower fees and more deployment options.",
          "Validation and data availability can differ by network, so builders must know where they deploy.",
          "EVM compatibility lowers migration costs for existing Solidity contracts and frontends.",
          "Applications often target large audiences: games, brand membership, tickets, points, and payments.",
          "Infrastructure emphasizes bridging, wallet abstraction, enterprise services, NFT tools, and onchain data.",
          "The community includes core teams, developers, brand partners, validators, and multi-chain users.",
          "Token value often relates to fees, governance, ecosystem subsidies, staking, and adoption.",
          "Common user actions include low-fee transfers, claiming NFTs, using game assets, or bridging from Ethereum.",
        ],
        ecosystems: [
          ["Brands and membership", "NFTs, points, tickets, and user benefits can become verifiable onchain assets."],
          ["Game assets", "Low-cost transactions make game items, markets, and reward systems easier to run."],
          ["Enterprise pilots", "Companies can test settlement, credentials, and supply-chain data in an EVM-compatible environment."],
          ["DeFi and payments", "Users swap, pay, borrow, or transfer stablecoins with lower fees."],
          ["Cross-chain services", "Bridges, aggregators, and wallets help users move assets across EVM chains."],
          ["ZK infrastructure", "Zero-knowledge proofs support scaling, privacy, and verification efficiency."],
        ],
      },
      arbitrum: {
        name: "Arbitrum",
        short: "ARB",
        tag: "Ethereum Layer 2 rollup",
        summary: "Arbitrum is like a high-speed lane above Ethereum: most transactions execute on L2, while final security anchors back to Ethereum and user costs fall.",
        facts: [
          ["Base rule", "Optimistic Rollup execution with data or results submitted to Ethereum"],
          ["Best fit", "DeFi, derivatives, games, DAO governance, and EVM app migration"],
          ["Build style", "Solidity / EVM tooling is friendly, with deployment close to Ethereum workflows"],
          ["Money role", "ETH is commonly used for gas, while ARB mainly carries governance and incentives"],
        ],
        layerNotes: [
          "The core idea is to inherit Ethereum security while moving execution costs to L2.",
          "The sequencer orders transactions, and challenge mechanisms handle potentially invalid states.",
          "EVM compatibility lets developers migrate existing contracts, frontends, and audit experience.",
          "Apps often focus on DeFi, derivatives, yield, games, and DAO treasury management.",
          "Infrastructure includes bridges, oracles, DEXs, lending, derivatives, data services, and multisig tools.",
          "The community pushes adoption through DAO proposals, incentives, and developer programs.",
          "Value comes from transaction activity, inherited Ethereum security, app liquidity, and governance allocation.",
          "Common user actions include bridging from Ethereum, trading with lower fees, using DeFi, or voting in governance.",
        ],
        ecosystems: [
          ["DeFi core", "DEXs, lending, yield protocols, and derivatives create strong onchain demand."],
          ["Bridges and cross-chain", "The bridge experience affects how easily users enter from Ethereum and other chains."],
          ["DAO treasury", "Governance, grants, incentives, and multisig tools help communities manage funds."],
          ["Games and app chains", "Lower L2 fees fit game economies and higher-frequency interactions."],
          ["Developer migration", "EVM compatibility reuses mature contracts, audits, and frontend connection patterns."],
          ["Data and risk", "Indexing, monitoring, liquidation bots, and risk dashboards keep DeFi running."],
        ],
      },
      cosmos: {
        name: "Cosmos",
        short: "ATOM",
        tag: "App chains and interchain networks",
        summary: "Cosmos is more like a network of independent cities. Each app chain can have its own rules, then communicate with others through IBC.",
        facts: [
          ["Base rule", "Cosmos SDK, CometBFT, and IBC support app chains and cross-chain communication"],
          ["Best fit", "App chains, interchain DeFi, modular infrastructure, and dedicated settlement networks"],
          ["Build style", "Teams can build their own chain instead of only deploying one contract"],
          ["Money role", "Each app chain can have its own token; ATOM is used for Cosmos Hub staking and governance"],
        ],
        layerNotes: [
          "The base focus is sovereignty: apps can own their own chain, validators, and economic rules.",
          "Validators maintain consensus for each chain, and stakers delegate tokens for security and governance.",
          "Builders compose modules for accounts, governance, staking, and IBC.",
          "Apps do not have to share one chain; exchanges, lending, privacy, and data networks can use dedicated chains.",
          "Infrastructure includes IBC, relayers, wallets, multi-chain explorers, validator services, and shared security.",
          "Communities usually govern individual chains while cross-chain standards create network effects.",
          "Value comes from app-chain adoption, cross-chain liquidity, security services, governance, and connectivity.",
          "Common user actions include cross-chain transfers, staking, governance votes, app-chain usage, and validator choice.",
        ],
        ecosystems: [
          ["App chains", "Exchanges, lending, privacy, games, and data networks can each own their chain and economics."],
          ["IBC", "Chains pass assets and messages, making the ecosystem feel like an internet rather than isolated islands."],
          ["Validator economy", "Node operations, staking, governance, and security reputation are core to the ecosystem."],
          ["Interchain DeFi", "Assets from many chains gather in trading, lending, and yield protocols."],
          ["Modular services", "Shared security, data availability, and chain tooling help teams launch faster."],
          ["Governance experiments", "Each chain has its own proposals, treasury, votes, and community culture."],
        ],
      },
    },
    layers: [
      ["Consensus and security", "Who keeps the ledger? How is tampering prevented? Consensus defines the most important trust boundary."],
      ["Nodes and block production", "Nodes verify data, while block producers or sequencers package transactions into blocks."],
      ["Execution environment", "Where do transactions run, and how do contracts or programs read and change onchain state?"],
      ["Developer building blocks", "Wallets, SDKs, RPCs, oracles, indexers, audits, and explorers turn development into collaborative engineering."],
      ["Application ecosystem", "DEXs, lending, NFTs, games, payments, identity, social, and enterprise apps make the chain usable."],
      ["Community governance", "Developers, users, foundations, validators, investors, and contributors coordinate upgrades, funding, and rules."],
      ["Token economy", "Fees, staking, incentives, governance, revenue allocation, and market expectations shape token value."],
      ["Everyday users", "Users deal with wallets, fees, yield, airdrops, asset safety, privacy, and rule changes."],
    ],
    productTypes: {
      defi: {
        label: "DeFi",
        steps: [
          ["Define the financial action", "Clarify whether users swap, borrow, market-make, pay, or manage yield.", ["Validation", "Risk boundary"]],
          ["Design contract rules", "Encode fund flows, permissions, fees, liquidation, and emergency controls into auditable contracts.", ["Contracts", "Oracles", "Audit"]],
          ["Connect onchain data", "Use indexers, events, and price feeds so the frontend can understand chain state.", ["Indexer", "RPC"]],
          ["Build wallet UX", "Handle connection, signing, gas, failed transactions, history, and mobile compatibility.", ["Wallet", "UX"]],
          ["Start liquidity", "Without liquidity, the product is a market with no inventory; it needs makers, incentives, and pools.", ["LP", "Incentives"]],
          ["Keep risk controls alive", "After launch, monitor contracts, oracles, liquidations, attack surface, and governance parameters.", ["Monitoring", "Governance"]],
        ],
      },
      nft: {
        label: "NFT / Creator",
        steps: [
          ["Define the asset meaning", "Decide whether the NFT is a collectible, membership, ticket, credential, game item, or creator right.", ["Asset design", "Utility"]],
          ["Design minting", "Set supply, price, allowlists, royalties, metadata, and media storage.", ["Mint", "Metadata"]],
          ["Build display and trading", "Users need to view, buy, transfer, and verify authenticity.", ["Market", "Explorer"]],
          ["Organize community", "NFT projects rely heavily on identity, updates, events, and long-term promises.", ["Discord", "Events"]],
          ["Create ongoing utility", "Membership benefits, offline events, airdrops, upgrades, licensing, and co-creation drive retention.", ["Membership", "Co-create"]],
          ["Protect brand and users", "Anti-phishing, contract verification, copyright boundaries, and support are critical.", ["Security", "Brand"]],
        ],
      },
      infra: {
        label: "Infra",
        steps: [
          ["Find developer pain", "Infrastructure usually serves developers: faster nodes, better data, safer deployment.", ["Research", "SLA"]],
          ["Abstract the hard parts", "Wrap multi-chain access, nodes, signing, indexing, keys, and risk tools into stable APIs.", ["API", "SDK"]],
          ["Engineer reliability", "If infrastructure goes down, downstream apps suffer; monitoring, rate limits, and backups matter.", ["Monitoring", "Backup"]],
          ["Design pricing", "Revenue often comes from subscriptions, usage billing, enterprise contracts, node services, or premium features.", ["Subscription", "Enterprise"]],
          ["Earn developer trust", "Docs, examples, response speed, open-source transparency, and support determine adoption.", ["Docs", "Support"]],
          ["Grow ecosystem integrations", "Integrate with wallets, protocols, exchanges, foundations, and audit teams.", ["Integration", "Partners"]],
        ],
      },
      community: {
        label: "Community / DAO",
        steps: [
          ["Define the shared goal", "A community is not just a chat group; it coordinates around product, funds, rules, or culture.", ["Mission", "Boundary"]],
          ["Create contribution paths", "Newcomers need clear ways to help with translation, content, code, design, BD, research, or support.", ["Tasks", "Rewards"]],
          ["Set governance process", "Separate proposals, discussion, voting, execution, and review so emotion does not drive everything.", ["Proposal", "Vote"]],
          ["Manage treasury", "Community funds need budgets, grants, transparent records, and conflict-of-interest disclosure.", ["Treasury", "Budget"]],
          ["Maintain public narrative", "Content, events, developer relations, and user stories explain what the project solves.", ["Content", "Events"]],
          ["Prevent governance fatigue", "Clear rules help ordinary members participate beyond airdrop seasons.", ["Process", "Retention"]],
        ],
      },
    },
    flowNodes: [
      ["User", "Starts a transaction", "Connects a wallet, signs, pays fees, and receives transfer, swap, mint, or lending service."],
      ["App", "Organizes demand", "Frontend and contracts turn user intent into onchain actions and may collect protocol or service fees."],
      ["Network", "Processes transactions", "Validators, miners, or sequencers maintain ordering; fees support security and operations."],
      ["Ecosystem", "Distributes incentives", "Tokens, points, subsidies, grants, airdrops, and liquidity incentives bring users and contributors in."],
      ["Market", "Prices expectations", "Value is priced through real usage, scarcity, cash flow, governance rights, narrative, and risk."],
    ],
    profitModels: [
      ["Protocol fees", "DEX trading fees, lending spreads, liquidation fees, bridge fees, or minting fees."],
      ["Subscriptions and SaaS", "Nodes, data, risk tools, wallet services, and enterprise APIs billed by usage or month."],
      ["Asset issuance", "NFTs, memberships, game items, onchain credentials, or in-app economies."],
      ["Ecosystem incentives", "Foundation grants, hackathon prizes, partnership budgets, and governance grants."],
      ["Market making and liquidity", "Liquidity providers earn fees, spreads, or incentives while taking price risk."],
      ["Services revenue", "Audits, consulting, development, community operations, compliance, and research reports."],
    ],
    roleCategories: {
      all: "All",
      tech: "Tech",
      product: "Product",
      ops: "Ops",
      research: "Research",
      governance: "Governance",
      compliance: "Compliance",
    },
    roles: [
      ["tech", "Protocol engineer", "Builds clients, consensus, VMs, bridges, or onchain contracts; needs strong engineering and security judgment."],
      ["tech", "Smart contract engineer", "Turns product rules into auditable contracts and focuses on permissions, funds, upgrades, and tests."],
      ["tech", "Security auditor", "Finds contract bugs, economic attacks, and permission risks in capital-heavy products."],
      ["product", "Product manager", "Turns complex chain actions into understandable user flows, metrics, scenarios, and risk notices."],
      ["product", "Designer", "Handles wallet connection, signing, asset display, error feedback, and beginner education."],
      ["ops", "Community operator", "Maintains discussion quality, organizes events, guides contributors, and routes user feedback to product teams."],
      ["ops", "Growth / BD", "Finds partners across protocols, wallets, exchanges, creators, ecosystem funds, and enterprise customers."],
      ["research", "Token researcher", "Analyzes token models, incentives, governance, competition, user behavior, and sustainability."],
      ["governance", "DAO coordinator", "Designs proposal processes, budgets, voting, and execution tracking to reduce community friction."],
      ["compliance", "Legal and compliance", "Evaluates jurisdictional rules, asset classification, user restrictions, privacy, and contract risk."],
    ],
    journeys: {
      newcomer: {
        label: "New user",
        title: "Entering the onchain world for the first time",
        intro: "New users are easily buried in jargon. The first lesson is simple: a wallet is not an account, the seed phrase controls assets, and signatures are not something to click blindly.",
        blocks: [
          ["What to do", ["Install a wallet", "Back up the seed phrase", "Get a small amount of gas", "Try one tiny transaction"]],
          ["What happens", ["Fees fluctuate", "Transactions can fail", "Phishing links appear", "Network switching and bridging can confuse users"]],
          ["How it affects them", ["Assets can be self-custodied", "Mistakes are hard to reverse", "Privacy and risk awareness become important"]],
        ],
      },
      builder: {
        label: "Builder",
        title: "Moving from Web2 products to onchain products",
        intro: "Builders are not just swapping databases. They make part of the rules public, verifiable, and composable. The benefit is openness; the cost is security and UX complexity.",
        blocks: [
          ["What to do", ["Learn wallets and signatures", "Choose a chain and contract framework", "Build frontend and indexing", "Write tests and deployment scripts"]],
          ["What happens", ["Gas and performance limits", "Contracts are hard to change", "Audit costs rise", "Multi-chain compatibility becomes real"]],
          ["How it affects them", ["Products can be reused by the ecosystem", "User assets are more transparent", "Engineering must respect security boundaries"]],
        ],
      },
      contributor: {
        label: "Contributor",
        title: "Participating without writing code",
        intro: "Many projects need translation, content, events, support, governance research, data analysis, and local growth. The key is consistent output, not just waiting for airdrops.",
        blocks: [
          ["What to do", ["Join official communities", "Read the roadmap", "Claim clear tasks", "Submit verifiable work"]],
          ["What happens", ["Rewards are uncertain", "Information is noisy", "Governance can be complex", "You must identify real teams"]],
          ["How it affects them", ["They gain learning and network", "They may receive rewards", "They may also spend time without direct income"]],
        ],
      },
      investor: {
        label: "Asset user",
        title: "Understand value, but also understand risk",
        intro: "Token price is an outcome, not a cause. Asset users should watch real usage, revenue, unlocks, governance, execution, and security incidents, not only short-term narratives.",
        blocks: [
          ["What to do", ["Read official docs", "Check contracts and allocation", "Understand fees and revenue", "Limit position size and token approvals"]],
          ["What happens", ["High volatility", "Contract risk", "Liquidity risk", "Policy and governance changes"]],
          ["How it affects them", ["Open financial access", "Self-custody responsibility", "Need for stronger information judgment"]],
        ],
      },
    },
    glossary: [
      ["Public chain", "An open blockchain network anyone can read, verify, and participate in."],
      ["Consensus", "The mechanism that lets nodes agree on transaction order and state without a central admin."],
      ["Gas", "The fee users pay to execute onchain actions, similar to paying for shared compute resources."],
      ["Smart contract", "A program deployed onchain that automatically executes asset and state changes under public rules."],
      ["Wallet", "A tool for managing keys and signatures; it is not a bank account, and lost seed phrases are usually unrecoverable."],
      ["Bridge", "Infrastructure that moves assets or messages across chains, and often a high-risk area."],
      ["DAO", "A community organization coordinated through onchain rules, treasury, and voting."],
      ["Staking", "Delegating or locking tokens to support network security in exchange for rewards and risk."],
      ["TVL", "Total Value Locked, a common measure of assets deposited in a protocol, but not a full measure of quality."],
      ["Airdrop", "A token distribution to users or contributors, often used to bootstrap community and participation."],
    ],
  },
};

const pageParams = new URLSearchParams(window.location.search);
const initialLang = pageParams.get("lang");
const initialShotMode = pageParams.get("shot");
if (initialShotMode) document.documentElement.dataset.shot = initialShotMode;
let currentLang = content[initialLang] ? initialLang : localStorage.getItem("web3-ecosystem-lang") || "zh";
if (!content[currentLang]) currentLang = "zh";

let selectedChain = "ethereum";
let selectedProduct = "defi";
let selectedRole = "all";
let selectedJourney = "newcomer";
let revealObserver;

const $ = (selector) => document.querySelector(selector);

function data() {
  return content[currentLang];
}

function applyStaticText() {
  const { ui } = data();
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  document.title = ui.title;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", ui.description);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = ui[element.dataset.i18n] || "";
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", ui[element.dataset.i18nAlt] || "");
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", ui[element.dataset.i18nAriaLabel] || "");
  });
}

function renderLanguageSwitch() {
  document.querySelectorAll("#language-switch button").forEach((button) => {
    const isActive = button.dataset.lang === currentLang;
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function renderChainPicker() {
  const picker = $("#chain-picker");
  picker.innerHTML = Object.entries(data().chains)
    .map(
      ([key, chain]) => `
        <button class="chain-button" type="button" data-chain="${key}" aria-pressed="${key === selectedChain}">
          <strong>${chain.name}</strong>
          <span>${chain.tag}</span>
        </button>
      `
    )
    .join("");

  picker.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedChain = button.dataset.chain;
      renderAll();
      $("#top").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderSpotlight() {
  const chain = data().chains[selectedChain];
  $("#selected-chain-label").textContent = chain.name;
  $("#chain-name").textContent = `${chain.name}: ${chain.tag}`;
  $("#chain-summary").textContent = chain.summary;
  $("#chain-facts").innerHTML = chain.facts
    .map(([label, value]) => `<article class="fact"><span>${label}</span><strong>${value}</strong></article>`)
    .join("");
}

function renderLayers() {
  const chain = data().chains[selectedChain];
  $("#layer-map").innerHTML = data().layers
    .map(
      ([title, body], index) => `
        <article class="layer-card">
          <div class="layer-index">${index + 1}</div>
          <div class="layer-body">
            <div>
              <h3>${title}</h3>
              <p>${body}</p>
            </div>
            <p class="chain-note">${chain.layerNotes[index]}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderEcosystem() {
  const chain = data().chains[selectedChain];
  $("#ecosystem-grid").innerHTML = chain.ecosystems
    .map(
      ([title, body], index) => `
        <article class="ecosystem-card">
          <div class="ecosystem-icon" aria-hidden="true">${index + 1}</div>
          <div>
            <h3>${title}</h3>
            <p>${body}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderProductTabs() {
  const tabs = $("#product-tabs");
  tabs.innerHTML = Object.entries(data().productTypes)
    .map(
      ([key, item]) => `
        <button class="tab-button" type="button" role="tab" data-product="${key}" aria-selected="${key === selectedProduct}">
          ${item.label}
        </button>
      `
    )
    .join("");

  tabs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedProduct = button.dataset.product;
      renderProductTabs();
      renderBuildWorkflow();
      prepareReveal();
    });
  });
}

function renderBuildWorkflow() {
  const steps = data().productTypes[selectedProduct].steps;
  $("#build-workflow").innerHTML = steps
    .map(
      ([title, body, tools], index) => `
        <article class="workflow-card">
          <span class="workflow-step">${index + 1}</span>
          <div>
            <h3>${title}</h3>
            <p>${body}</p>
          </div>
          <ul class="tools-list">
            ${tools.map((tool) => `<li>${tool}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function renderValueFlow() {
  $("#flow-line").innerHTML = data().flowNodes
    .map(
      ([actor, action, body]) => `
        <article class="flow-node">
          <span>${actor}</span>
          <strong>${action}</strong>
          <p>${body}</p>
        </article>
      `
    )
    .join("");

  $("#profit-grid").innerHTML = data().profitModels
    .map(([title, body]) => `<article class="profit-card"><h3>${title}</h3><p>${body}</p></article>`)
    .join("");
}

function renderRoleFilter() {
  const categories = Object.keys(data().roleCategories);
  $("#role-filter").innerHTML = categories
    .map(
      (category) => `
        <button class="filter-button" type="button" data-role="${category}" aria-pressed="${category === selectedRole}">
          ${data().roleCategories[category]}
        </button>
      `
    )
    .join("");

  $("#role-filter").querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedRole = button.dataset.role;
      renderRoleFilter();
      renderRoles();
      prepareReveal();
    });
  });
}

function renderRoles() {
  const visibleRoles = selectedRole === "all" ? data().roles : data().roles.filter(([category]) => category === selectedRole);
  $("#role-grid").innerHTML = visibleRoles
    .map(
      ([category, title, body]) => `
        <article class="role-card">
          <span class="role-meta">${data().roleCategories[category]}</span>
          <h3>${title}</h3>
          <p>${body}</p>
        </article>
      `
    )
    .join("");
}

function renderJourneyTabs() {
  const tabs = $("#journey-tabs");
  tabs.innerHTML = Object.entries(data().journeys)
    .map(
      ([key, item]) => `
        <button class="tab-button" type="button" role="tab" data-journey="${key}" aria-selected="${key === selectedJourney}">
          ${item.label}
        </button>
      `
    )
    .join("");

  tabs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedJourney = button.dataset.journey;
      renderJourneyTabs();
      renderJourney();
      prepareReveal();
    });
  });
}

function renderJourney() {
  const journey = data().journeys[selectedJourney];
  $("#journey-card").innerHTML = `
    <h3>${journey.title}</h3>
    <p>${journey.intro}</p>
    <div class="journey-grid">
      ${journey.blocks
        .map(
          ([title, items]) => `
            <div class="journey-box">
              <strong>${title}</strong>
              <ul>
                ${items.map((item) => `<li>${item}</li>`).join("")}
              </ul>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function renderGlossary() {
  $("#glossary-grid").innerHTML = data().glossary
    .map(([title, body]) => `<article class="glossary-card"><h3>${title}</h3><p>${body}</p></article>`)
    .join("");
}

function prepareReveal() {
  const revealItems = document.querySelectorAll(
    [
      ".section-heading",
      ".fact",
      ".layer-card",
      ".ecosystem-card",
      ".workflow-card",
      ".flow-node",
      ".profit-card",
      ".role-card",
      ".journey-card",
      ".glossary-card",
    ].join(", ")
  );

  if (revealObserver) revealObserver.disconnect();

  const shouldReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || shouldReduceMotion) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.08,
    }
  );

  revealItems.forEach((item, index) => {
    item.classList.remove("is-visible");
    item.classList.add("reveal-item");
    item.style.transitionDelay = `${Math.min(index % 6, 5) * 55}ms`;
    revealObserver.observe(item);
  });
}

function renderAll() {
  applyStaticText();
  renderLanguageSwitch();
  renderChainPicker();
  renderSpotlight();
  renderLayers();
  renderEcosystem();
  renderProductTabs();
  renderBuildWorkflow();
  renderValueFlow();
  renderRoleFilter();
  renderRoles();
  renderJourneyTabs();
  renderJourney();
  renderGlossary();
  prepareReveal();
}

function boot() {
  document.querySelectorAll("#language-switch button").forEach((button) => {
    button.addEventListener("click", () => {
      currentLang = button.dataset.lang;
      localStorage.setItem("web3-ecosystem-lang", currentLang);
      renderAll();
    });
  });

  renderAll();

  const initialShot = new URLSearchParams(window.location.search).get("shot");
  const shotTargets = {
    layers: "#layers",
    ecosystem: "#ecosystem",
    build: "#build",
    roles: "#roles",
    users: "#users",
  };

  if (shotTargets[initialShot]) {
    window.setTimeout(() => {
      const target = document.querySelector(shotTargets[initialShot]);
      if (!target) return;
      document.documentElement.dataset.shot = initialShot;
      target.scrollIntoView({ block: "start", inline: "nearest" });
      window.scrollBy(0, -80);
    }, 300);
  }
}

boot();
