export interface Lesson {
  id: string;
  title: string;
  duration: string;
  prerequisites: string[];
  sectionId: string;
}

export interface Section {
  id: string;
  title: string;
  order: number;
  estimatedWeeks: number;
  description: string;
  lessons: Lesson[];
}

export const sections: Section[] = [
  {
    id: 'javascript',
    title: 'JavaScript for Ethereum',
    order: 1,
    estimatedWeeks: 2,
    description: 'Only the JavaScript you need for Web3 development',
    lessons: [
      { id: 'js-1', title: 'Variables, Data Types & Operators', duration: '2h', prerequisites: [], sectionId: 'javascript' },
      { id: 'js-2', title: 'Functions & Arrow Functions', duration: '2h', prerequisites: ['js-1'], sectionId: 'javascript' },
      { id: 'js-3', title: 'Arrays & Objects', duration: '3h', prerequisites: ['js-2'], sectionId: 'javascript' },
      { id: 'js-4', title: 'Destructuring, Spread & Rest', duration: '2h', prerequisites: ['js-3'], sectionId: 'javascript' },
      { id: 'js-5', title: 'Array Methods (map, filter, reduce)', duration: '3h', prerequisites: ['js-3'], sectionId: 'javascript' },
      { id: 'js-6', title: 'Promises & Async/Await', duration: '4h', prerequisites: ['js-2'], sectionId: 'javascript' },
      { id: 'js-7', title: 'Fetch API & JSON', duration: '2h', prerequisites: ['js-6'], sectionId: 'javascript' },
      { id: 'js-8', title: 'Modules & NPM Basics', duration: '2h', prerequisites: ['js-2'], sectionId: 'javascript' },
    ],
  },
  {
    id: 'git',
    title: 'Git & GitHub',
    order: 2,
    estimatedWeeks: 0.5,
    description: 'Version control for professional development',
    lessons: [
      { id: 'git-1', title: 'Git Basics (Init, Add, Commit)', duration: '2h', prerequisites: [], sectionId: 'git' },
      { id: 'git-2', title: 'GitHub (Push, Pull, Clone)', duration: '2h', prerequisites: ['git-1'], sectionId: 'git' },
      { id: 'git-3', title: 'Branches & Merging', duration: '2h', prerequisites: ['git-2'], sectionId: 'git' },
      { id: 'git-4', title: 'Pull Requests & Conflicts', duration: '1h', prerequisites: ['git-3'], sectionId: 'git' },
    ],
  },
  {
    id: 'nodejs',
    title: 'Node.js Essentials',
    order: 3,
    estimatedWeeks: 1,
    description: 'Backend JavaScript for smart contract development',
    lessons: [
      { id: 'node-1', title: 'Node.js Basics & Modules', duration: '2h', prerequisites: ['js-8'], sectionId: 'nodejs' },
      { id: 'node-2', title: 'NPM & Package.json', duration: '2h', prerequisites: ['node-1'], sectionId: 'nodejs' },
      { id: 'node-3', title: 'Environment Variables', duration: '1h', prerequisites: ['node-2'], sectionId: 'nodejs' },
      { id: 'node-4', title: 'File System Basics', duration: '2h', prerequisites: ['node-1'], sectionId: 'nodejs' },
    ],
  },
  {
    id: 'ethereum-fundamentals',
    title: 'Ethereum Fundamentals',
    order: 4,
    estimatedWeeks: 2,
    description: 'Core blockchain and Ethereum concepts',
    lessons: [
      { id: 'eth-1', title: 'Blockchain Basics', duration: '3h', prerequisites: [], sectionId: 'ethereum-fundamentals' },
      { id: 'eth-2', title: 'Ethereum & EVM', duration: '3h', prerequisites: ['eth-1'], sectionId: 'ethereum-fundamentals' },
      { id: 'eth-3', title: 'Accounts & Wallets', duration: '2h', prerequisites: ['eth-2'], sectionId: 'ethereum-fundamentals' },
      { id: 'eth-4', title: 'Gas, Transactions & Blocks', duration: '4h', prerequisites: ['eth-2'], sectionId: 'ethereum-fundamentals' },
      { id: 'eth-5', title: 'Storage, Memory & Calldata', duration: '3h', prerequisites: ['eth-4'], sectionId: 'ethereum-fundamentals' },
      { id: 'eth-6', title: 'ABI, Bytecode & RPC', duration: '3h', prerequisites: ['eth-4'], sectionId: 'ethereum-fundamentals' },
      { id: 'eth-7', title: 'ERC Standards Overview', duration: '2h', prerequisites: ['eth-6'], sectionId: 'ethereum-fundamentals' },
    ],
  },
  {
    id: 'solidity-basics',
    title: 'Solidity Basics',
    order: 5,
    estimatedWeeks: 3,
    description: 'Learn smart contract programming from scratch',
    lessons: [
      { id: 'sol-1', title: 'Solidity Syntax & Structure', duration: '3h', prerequisites: ['eth-6'], sectionId: 'solidity-basics' },
      { id: 'sol-2', title: 'Variables & Data Types', duration: '3h', prerequisites: ['sol-1'], sectionId: 'solidity-basics' },
      { id: 'sol-3', title: 'Functions & Visibility', duration: '4h', prerequisites: ['sol-2'], sectionId: 'solidity-basics' },
      { id: 'sol-4', title: 'Storage vs Memory vs Calldata', duration: '3h', prerequisites: ['sol-3'], sectionId: 'solidity-basics' },
      { id: 'sol-5', title: 'Arrays & Mappings', duration: '4h', prerequisites: ['sol-4'], sectionId: 'solidity-basics' },
      { id: 'sol-6', title: 'Structs & Enums', duration: '3h', prerequisites: ['sol-5'], sectionId: 'solidity-basics' },
      { id: 'sol-7', title: 'Events & Error Handling', duration: '3h', prerequisites: ['sol-3'], sectionId: 'solidity-basics' },
      { id: 'sol-8', title: 'Modifiers & Constructors', duration: '3h', prerequisites: ['sol-7'], sectionId: 'solidity-basics' },
    ],
  },
  {
    id: 'solidity-intermediate',
    title: 'Solidity Intermediate',
    order: 6,
    estimatedWeeks: 2,
    description: 'Advanced Solidity patterns and concepts',
    lessons: [
      { id: 'sol-int-1', title: 'Inheritance & Interfaces', duration: '4h', prerequisites: ['sol-8'], sectionId: 'solidity-intermediate' },
      { id: 'sol-int-2', title: 'Libraries & Abstract Contracts', duration: '3h', prerequisites: ['sol-int-1'], sectionId: 'solidity-intermediate' },
      { id: 'sol-int-3', title: 'Payable & Ether Transfers', duration: '3h', prerequisites: ['sol-3'], sectionId: 'solidity-intermediate' },
      { id: 'sol-int-4', title: 'Fallback & Receive Functions', duration: '3h', prerequisites: ['sol-int-3'], sectionId: 'solidity-intermediate' },
      { id: 'sol-int-5', title: 'Low-Level Calls & Delegatecall', duration: '4h', prerequisites: ['sol-int-4'], sectionId: 'solidity-intermediate' },
    ],
  },
  {
    id: 'remix',
    title: 'Remix IDE',
    order: 7,
    estimatedWeeks: 0.5,
    description: 'Master the browser-based Solidity IDE',
    lessons: [
      { id: 'remix-1', title: 'Remix Setup & Interface', duration: '1h', prerequisites: ['sol-3'], sectionId: 'remix' },
      { id: 'remix-2', title: 'Compilation & Deployment', duration: '2h', prerequisites: ['remix-1'], sectionId: 'remix' },
      { id: 'remix-3', title: 'Testing & Debugging', duration: '3h', prerequisites: ['remix-2'], sectionId: 'remix' },
    ],
  },
  {
    id: 'hardhat',
    title: 'Hardhat Framework',
    order: 8,
    estimatedWeeks: 2,
    description: 'Professional Ethereum development environment',
    lessons: [
      { id: 'hardhat-1', title: 'Hardhat Setup & Configuration', duration: '2h', prerequisites: ['node-3', 'sol-8'], sectionId: 'hardhat' },
      { id: 'hardhat-2', title: 'Compile & Deploy Scripts', duration: '3h', prerequisites: ['hardhat-1'], sectionId: 'hardhat' },
      { id: 'hardhat-3', title: 'Testing with Hardhat', duration: '4h', prerequisites: ['hardhat-2'], sectionId: 'hardhat' },
      { id: 'hardhat-4', title: 'Networks & Verification', duration: '3h', prerequisites: ['hardhat-2'], sectionId: 'hardhat' },
      { id: 'hardhat-5', title: 'Hardhat Plugins', duration: '2h', prerequisites: ['hardhat-4'], sectionId: 'hardhat' },
    ],
  },
  {
    id: 'security',
    title: 'Smart Contract Security',
    order: 9,
    estimatedWeeks: 2,
    description: 'Critical security patterns and vulnerabilities',
    lessons: [
      { id: 'sec-1', title: 'Reentrancy Attacks', duration: '4h', prerequisites: ['sol-int-3'], sectionId: 'security' },
      { id: 'sec-2', title: 'Access Control', duration: '3h', prerequisites: ['sol-8'], sectionId: 'security' },
      { id: 'sec-3', title: 'Integer Overflow/Underflow', duration: '2h', prerequisites: ['sol-2'], sectionId: 'security' },
      { id: 'sec-4', title: 'Front-Running & MEV', duration: '3h', prerequisites: ['eth-4'], sectionId: 'security' },
      { id: 'sec-5', title: 'Oracle Manipulation', duration: '3h', prerequisites: ['sec-1'], sectionId: 'security' },
      { id: 'sec-6', title: 'Delegatecall Risks', duration: '3h', prerequisites: ['sol-int-5'], sectionId: 'security' },
    ],
  },
  {
    id: 'openzeppelin',
    title: 'OpenZeppelin',
    order: 10,
    estimatedWeeks: 1.5,
    description: 'Industry-standard smart contract libraries',
    lessons: [
      { id: 'oz-1', title: 'OpenZeppelin Setup', duration: '1h', prerequisites: ['hardhat-2'], sectionId: 'openzeppelin' },
      { id: 'oz-2', title: 'ERC20 Token Standard', duration: '4h', prerequisites: ['oz-1'], sectionId: 'openzeppelin' },
      { id: 'oz-3', title: 'ERC721 NFT Standard', duration: '4h', prerequisites: ['oz-1'], sectionId: 'openzeppelin' },
      { id: 'oz-4', title: 'Access Control & Ownable', duration: '3h', prerequisites: ['oz-1'], sectionId: 'openzeppelin' },
      { id: 'oz-5', title: 'Upgradeable Contracts', duration: '4h', prerequisites: ['sol-int-5', 'oz-4'], sectionId: 'openzeppelin' },
    ],
  },
  {
    id: 'ethersjs',
    title: 'Ethers.js',
    order: 11,
    estimatedWeeks: 2,
    description: 'Connect frontend to smart contracts',
    lessons: [
      { id: 'ethers-1', title: 'Ethers.js Basics & Providers', duration: '3h', prerequisites: ['js-6', 'eth-6'], sectionId: 'ethersjs' },
      { id: 'ethers-2', title: 'Wallet Connection & Signers', duration: '3h', prerequisites: ['ethers-1'], sectionId: 'ethersjs' },
      { id: 'ethers-3', title: 'Reading from Contracts', duration: '3h', prerequisites: ['ethers-2', 'hardhat-2'], sectionId: 'ethersjs' },
      { id: 'ethers-4', title: 'Writing to Contracts', duration: '4h', prerequisites: ['ethers-3'], sectionId: 'ethersjs' },
      { id: 'ethers-5', title: 'Events & Filters', duration: '3h', prerequisites: ['ethers-4'], sectionId: 'ethersjs' },
      { id: 'ethers-6', title: 'ERC20 & NFT Interactions', duration: '4h', prerequisites: ['ethers-5', 'oz-2', 'oz-3'], sectionId: 'ethersjs' },
    ],
  },
  {
    id: 'frontend',
    title: 'Web3 Frontend',
    order: 12,
    estimatedWeeks: 2,
    description: 'Build dApp user interfaces',
    lessons: [
      { id: 'fe-1', title: 'HTML & CSS Basics', duration: '3h', prerequisites: [], sectionId: 'frontend' },
      { id: 'fe-2', title: 'React Essentials', duration: '6h', prerequisites: ['fe-1', 'js-7'], sectionId: 'frontend' },
      { id: 'fe-3', title: 'MetaMask Integration', duration: '4h', prerequisites: ['fe-2', 'ethers-2'], sectionId: 'frontend' },
      { id: 'fe-4', title: 'Building a dApp UI', duration: '6h', prerequisites: ['fe-3', 'ethers-6'], sectionId: 'frontend' },
      { id: 'fe-5', title: 'WalletConnect & Multi-Wallet', duration: '3h', prerequisites: ['fe-4'], sectionId: 'frontend' },
    ],
  },
  {
    id: 'foundry',
    title: 'Foundry',
    order: 13,
    estimatedWeeks: 1.5,
    description: 'Modern Solidity development toolkit (2026 standard)',
    lessons: [
      { id: 'foundry-1', title: 'Foundry Setup & Forge', duration: '2h', prerequisites: ['hardhat-3'], sectionId: 'foundry' },
      { id: 'foundry-2', title: 'Testing with Foundry', duration: '4h', prerequisites: ['foundry-1'], sectionId: 'foundry' },
      { id: 'foundry-3', title: 'Fuzz Testing', duration: '4h', prerequisites: ['foundry-2'], sectionId: 'foundry' },
      { id: 'foundry-4', title: 'Cast & Anvil', duration: '3h', prerequisites: ['foundry-1'], sectionId: 'foundry' },
    ],
  },
  {
    id: 'testing',
    title: 'Advanced Testing',
    order: 14,
    estimatedWeeks: 1,
    description: 'Professional testing practices',
    lessons: [
      { id: 'test-1', title: 'Unit Testing Patterns', duration: '4h', prerequisites: ['hardhat-3'], sectionId: 'testing' },
      { id: 'test-2', title: 'Integration Testing', duration: '4h', prerequisites: ['test-1'], sectionId: 'testing' },
      { id: 'test-3', title: 'Test Coverage', duration: '2h', prerequisites: ['test-2'], sectionId: 'testing' },
    ],
  },
  {
    id: 'deployment',
    title: 'Deployment',
    order: 15,
    estimatedWeeks: 1,
    description: 'Deploy to testnets and mainnet',
    lessons: [
      { id: 'deploy-1', title: 'Testnet Deployment (Sepolia)', duration: '3h', prerequisites: ['hardhat-4'], sectionId: 'deployment' },
      { id: 'deploy-2', title: 'Contract Verification', duration: '2h', prerequisites: ['deploy-1'], sectionId: 'deployment' },
      { id: 'deploy-3', title: 'Mainnet Deployment', duration: '3h', prerequisites: ['deploy-2', 'sec-6'], sectionId: 'deployment' },
      { id: 'deploy-4', title: 'RPC Providers (Alchemy, Infura)', duration: '2h', prerequisites: ['deploy-1'], sectionId: 'deployment' },
    ],
  },
  {
    id: 'defi',
    title: 'DeFi Fundamentals',
    order: 16,
    estimatedWeeks: 3,
    description: 'Decentralized finance protocols',
    lessons: [
      { id: 'defi-1', title: 'DEX & AMM Concepts', duration: '4h', prerequisites: ['oz-2'], sectionId: 'defi' },
      { id: 'defi-2', title: 'Liquidity Pools', duration: '4h', prerequisites: ['defi-1'], sectionId: 'defi' },
      { id: 'defi-3', title: 'Staking Contracts', duration: '5h', prerequisites: ['oz-2'], sectionId: 'defi' },
      { id: 'defi-4', title: 'Yield Farming', duration: '4h', prerequisites: ['defi-2', 'defi-3'], sectionId: 'defi' },
      { id: 'defi-5', title: 'Lending Protocols', duration: '5h', prerequisites: ['defi-1'], sectionId: 'defi' },
    ],
  },
  {
    id: 'nft',
    title: 'NFT Development',
    order: 17,
    estimatedWeeks: 2,
    description: 'Build NFT projects',
    lessons: [
      { id: 'nft-1', title: 'ERC721 Deep Dive', duration: '4h', prerequisites: ['oz-3'], sectionId: 'nft' },
      { id: 'nft-2', title: 'NFT Minting & Metadata', duration: '4h', prerequisites: ['nft-1'], sectionId: 'nft' },
      { id: 'nft-3', title: 'ERC1155 Multi-Token', duration: '4h', prerequisites: ['nft-1'], sectionId: 'nft' },
      { id: 'nft-4', title: 'Royalties & Marketplaces', duration: '4h', prerequisites: ['nft-2'], sectionId: 'nft' },
    ],
  },
  {
    id: 'advanced',
    title: 'Advanced Topics',
    order: 18,
    estimatedWeeks: 2,
    description: 'Cutting-edge Ethereum development',
    lessons: [
      { id: 'adv-1', title: 'Account Abstraction (ERC-4337)', duration: '5h', prerequisites: ['sol-int-5'], sectionId: 'advanced' },
      { id: 'adv-2', title: 'Proxy Patterns & Upgrades', duration: '5h', prerequisites: ['oz-5'], sectionId: 'advanced' },
      { id: 'adv-3', title: 'Factory Patterns', duration: '4h', prerequisites: ['sol-int-1'], sectionId: 'advanced' },
      { id: 'adv-4', title: 'Multisig Wallets', duration: '4h', prerequisites: ['sol-int-5'], sectionId: 'advanced' },
    ],
  },
  {
    id: 'layer2',
    title: 'Layer 2 Solutions',
    order: 19,
    estimatedWeeks: 1,
    description: 'Scaling Ethereum',
    lessons: [
      { id: 'l2-1', title: 'L2 Overview & Comparison', duration: '3h', prerequisites: ['eth-4'], sectionId: 'layer2' },
      { id: 'l2-2', title: 'Arbitrum & Optimism', duration: '3h', prerequisites: ['l2-1'], sectionId: 'layer2' },
      { id: 'l2-3', title: 'Base & Polygon', duration: '2h', prerequisites: ['l2-1'], sectionId: 'layer2' },
      { id: 'l2-4', title: 'zkSync', duration: '3h', prerequisites: ['l2-1'], sectionId: 'layer2' },
    ],
  },
  {
    id: 'projects',
    title: 'Real-World Projects',
    order: 20,
    estimatedWeeks: 4,
    description: 'Build your portfolio',
    lessons: [
      { id: 'proj-1', title: 'Project: ERC20 Token', duration: '6h', prerequisites: ['oz-2', 'hardhat-3'], sectionId: 'projects' },
      { id: 'proj-2', title: 'Project: NFT Collection', duration: '8h', prerequisites: ['nft-2', 'fe-4'], sectionId: 'projects' },
      { id: 'proj-3', title: 'Project: Token Sale / ICO', duration: '8h', prerequisites: ['proj-1'], sectionId: 'projects' },
      { id: 'proj-4', title: 'Project: DAO Voting', duration: '10h', prerequisites: ['oz-4'], sectionId: 'projects' },
      { id: 'proj-5', title: 'Project: DEX / AMM', duration: '12h', prerequisites: ['defi-2'], sectionId: 'projects' },
      { id: 'proj-6', title: 'Project: Staking Platform', duration: '10h', prerequisites: ['defi-3'], sectionId: 'projects' },
      { id: 'proj-7', title: 'Project: NFT Marketplace', duration: '12h', prerequisites: ['nft-4', 'fe-4'], sectionId: 'projects' },
      { id: 'proj-8', title: 'Project: Multisig Wallet', duration: '8h', prerequisites: ['adv-4'], sectionId: 'projects' },
    ],
  },
  {
    id: 'career',
    title: 'Career & Job Readiness',
    order: 21,
    estimatedWeeks: 2,
    description: 'Land your first Web3 job',
    lessons: [
      { id: 'career-1', title: 'Building GitHub Portfolio', duration: '4h', prerequisites: ['git-4', 'proj-3'], sectionId: 'career' },
      { id: 'career-2', title: 'Hackathons & Open Source', duration: '4h', prerequisites: ['career-1'], sectionId: 'career' },
      { id: 'career-3', title: 'Freelancing Platforms', duration: '3h', prerequisites: ['proj-5'], sectionId: 'career' },
      { id: 'career-4', title: 'Interview Preparation', duration: '6h', prerequisites: ['career-1'], sectionId: 'career' },
      { id: 'career-5', title: 'Remote Jobs & Startups', duration: '3h', prerequisites: ['career-4'], sectionId: 'career' },
    ],
  },
];

export function getAllLessons(): Lesson[] {
  return sections.flatMap(section => section.lessons);
}

export function getLessonById(id: string): Lesson | undefined {
  return getAllLessons().find(lesson => lesson.id === id);
}

export function getSectionById(id: string): Section | undefined {
  return sections.find(section => section.id === id);
}

export function getNextLesson(currentId: string): Lesson | undefined {
  const allLessons = getAllLessons();
  const currentIndex = allLessons.findIndex(l => l.id === currentId);
  if (currentIndex >= 0 && currentIndex < allLessons.length - 1) {
    return allLessons[currentIndex + 1];
  }
  return undefined;
}

export function getPreviousLesson(currentId: string): Lesson | undefined {
  const allLessons = getAllLessons();
  const currentIndex = allLessons.findIndex(l => l.id === currentId);
  if (currentIndex > 0) {
    return allLessons[currentIndex - 1];
  }
  return undefined;
}
