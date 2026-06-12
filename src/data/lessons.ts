export interface LessonContent {
  description: string;
  whyYouNeedThis?: string;
  whatToLearn?: {
    topic: string;
    details?: string;
    ethereumRelevance?: string;
  }[];
  whatToSkip?: string[];
  content?: {
    type: 'heading' | 'text' | 'code' | 'list' | 'example';
    content?: string;
    items?: string[];
  }[];
  realWorldUsage?: {
    description: string;
    examples?: {
      title: string;
      code: string;
    }[];
  };
  exercises?: {
    question: string;
    hint?: string;
    solution?: string;
  }[];
  commonMistakes?: {
    mistake: string;
    why: string;
  }[];
  interviewQuestions?: {
    question: string;
    answer: string;
  }[];
  resources?: {
    documentation?: string[];
    videos?: string[];
    articles?: string[];
  };
}

export const lessonContent: { [key: string]: LessonContent } = {
  // ============================================
  // SECTION 1: JAVASCRIPT FOR ETHEREUM
  // ============================================
  
  'js-1': {
    description: 'Master JavaScript fundamentals needed for Ethereum development: variables, data types, and operators.',
    whyYouNeedThis: 'Every Web3 application uses JavaScript to interact with smart contracts. You need variables to store wallet addresses, numbers for token amounts, and operators to calculate gas fees. This is the foundation for everything else.',
    whatToLearn: [
      {
        topic: 'Variables (let, const)',
        details: 'How to declare and store values',
        ethereumRelevance: 'Store wallet addresses, contract instances, transaction data',
      },
      {
        topic: 'Data Types',
        details: 'String, Number, Boolean, undefined, null, BigInt',
        ethereumRelevance: 'Handle addresses (string), token amounts (BigInt), transaction status (boolean)',
      },
      {
        topic: 'Operators',
        details: 'Arithmetic (+, -, *, /), Comparison (===, !==, <, >), Logical (&&, ||, !)',
        ethereumRelevance: 'Calculate token amounts, compare balances, validate conditions',
      },
      {
        topic: 'Template Literals',
        details: 'String interpolation with backticks',
        ethereumRelevance: 'Format transaction messages, display addresses and amounts',
      },
      {
        topic: 'typeof operator',
        details: 'Check data types',
        ethereumRelevance: 'Validate input before sending to smart contracts',
      },
    ],
    whatToSkip: [
      'var keyword (outdated, use let/const instead)',
      'with statement (deprecated)',
      'Legacy comparison (==, use === instead)',
      'Advanced Symbol type (rarely used in Web3)',
    ],
    content: [
      {
        type: 'heading',
        content: '1. Variables: let and const',
      },
      {
        type: 'text',
        content: 'Variables store data. In modern JavaScript (and Ethereum development), we use let and const:',
      },
      {
        type: 'code',
        content: '// const - Cannot be reassigned (use for values that don\'t change)\nconst walletAddress = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb";\nconst contractAddress = "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984";\n\n// let - Can be reassigned (use for values that change)\nlet balance = 100;\nbalance = 200; // This works\n\nlet transactionStatus = "pending";\ntransactionStatus = "confirmed"; // This works\n\n// NEVER use var in modern code!',
      },
      {
        type: 'example',
        content: 'In a real dApp, you\'d use const for addresses and ABIs (they never change), and let for balances and user input (they change frequently).',
      },
      {
        type: 'heading',
        content: '2. Data Types',
      },
      {
        type: 'text',
        content: 'JavaScript has several data types you\'ll use constantly in Web3:',
      },
      {
        type: 'code',
        content: '// String - for addresses, names, messages\nconst address = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb";\nconst tokenName = "Ethereum";\nconst symbol = "ETH";\n\n// Number - for small amounts, gas prices\nconst gasPrice = 50;\nconst decimals = 18;\nlet txCount = 0;\n\n// BigInt - for large token amounts (CRITICAL for Ethereum!)\nconst weiAmount = 1000000000000000000n; // 1 ETH in wei\nconst largeSupply = BigInt("1000000000000000000000000"); // 1 million tokens\n\n// Boolean - for conditions, status checks\nconst isConnected = true;\nconst hasEnoughBalance = false;\nconst txConfirmed = true;\n\n// undefined - variable declared but no value\nlet userInput; // undefined\n\n// null - intentionally empty\nlet selectedToken = null;',
      },
      {
        type: 'heading',
        content: '3. Why BigInt is Critical for Ethereum',
      },
      {
        type: 'code',
        content: '// WRONG - regular number loses precision!\nconst wrongAmount = 1000000000000000000;\n\n// CORRECT - use BigInt\nconst correctAmount = 1000000000000000000n;\nconst fromString = BigInt("1000000000000000000");\n\n// Converting between types\nconst numberToBI = BigInt(100);\nconst biToNumber = Number(100n);',
      },
    ],
    realWorldUsage: {
      description: 'Here\'s how you\'ll use these in real Ethereum dApps:',
      examples: [
        { title: 'Store wallet data', code: 'const address = "0x..."; const balance = BigInt("1500000000000000000");' },
        { title: 'Calculate amounts', code: 'const weiAmount = BigInt(amount) * (10n ** 18n);' },
      ],
    },
    exercises: [
      {
        question: 'Create variables for a wallet address (const), token balance (let = 1000), and connection status (const = true).',
        hint: 'Use const for values that won\'t change, let for values that will.',
        solution: 'const walletAddress = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb";\nlet tokenBalance = 1000;\nconst isConnected = true;',
      },
    ],
    commonMistakes: [
      { mistake: 'Using regular numbers for token amounts', why: 'JavaScript numbers lose precision. Always use BigInt!' },
      { mistake: 'Using == instead of ===', why: 'Use === for strict equality to avoid type coercion bugs.' },
    ],
    interviewQuestions: [
      { question: 'Difference between let and const?', answer: 'const cannot be reassigned, let can. Use const by default.' },
      { question: 'Why use BigInt in Ethereum?', answer: 'Ethereum uses very large numbers (wei). Regular JS numbers lose precision beyond 2^53-1.' },
    ],
    resources: {
      documentation: ['MDN: JavaScript Variables', 'MDN: BigInt'],
      videos: ['JavaScript Basics - FreeCodeCamp'],
    },
  },

  'js-2': {
    description: 'Master functions and arrow functions - the building blocks of all Web3 applications.',
    whyYouNeedThis: 'Every smart contract interaction is a function call. You\'ll write functions to connect wallets, send transactions, and process blockchain data.',
    whatToLearn: [
      { topic: 'Function declarations', ethereumRelevance: 'Create reusable contract interaction logic' },
      { topic: 'Arrow functions', ethereumRelevance: 'Modern syntax for callbacks and event handlers' },
      { topic: 'Parameters and return values', ethereumRelevance: 'Pass addresses, amounts to functions' },
      { topic: 'Async functions', ethereumRelevance: 'All blockchain calls are asynchronous' },
    ],
    whatToSkip: ['Function expressions with function keyword (use arrow functions)', 'arguments object (use rest parameters)'],
    content: [
      {
        type: 'heading',
        content: 'Function Basics',
      },
      {
        type: 'code',
        content: '// Function declaration\nfunction getBalance(address) {\n  return "Balance for " + address;\n}\n\n// Arrow function (modern way)\nconst getBalance = (address) => {\n  return "Balance for " + address;\n};\n\n// Short arrow function\nconst getBalance = (address) => "Balance for " + address;\n\n// Multiple parameters\nconst transfer = (from, to, amount) => {\n  console.log("Transfer", amount, "from", from, "to", to);\n};',
      },
    ],
    exercises: [
      {
        question: 'Write an arrow function called "calculateFee" that takes an amount and returns 1% of it.',
        solution: 'const calculateFee = (amount) => amount * 0.01;',
      },
    ],
    resources: {
      documentation: ['MDN: Functions', 'MDN: Arrow Functions'],
    },
  },

  'js-3': {
    description: 'Master arrays and objects - essential for handling blockchain data structures.',
    whyYouNeedThis: 'Smart contract data comes as arrays and objects. You need these to handle token lists, transaction history, and NFT metadata.',
    whatToLearn: [
      { topic: 'Arrays', ethereumRelevance: 'Store lists of addresses, transactions, token IDs' },
      { topic: 'Objects', ethereumRelevance: 'Represent contracts, wallets, transaction data' },
      { topic: 'Nested structures', ethereumRelevance: 'Complex data like NFT metadata' },
    ],
    content: [
      {
        type: 'code',
        content: '// Arrays\nconst addresses = ["0x123...", "0x456...", "0x789..."];\nconst tokenIds = [1, 2, 3, 4, 5];\n\n// Objects\nconst wallet = {\n  address: "0x742d35Cc...",\n  balance: 1000n,\n  connected: true\n};\n\n// Access\nconsole.log(addresses[0]);\nconsole.log(wallet.address);',
      },
    ],
    exercises: [
      {
        question: 'Create an array of 3 wallet addresses and an object representing a token with name, symbol, and totalSupply properties.',
        solution: 'const wallets = ["0x123", "0x456", "0x789"];\nconst token = { name: "MyToken", symbol: "MTK", totalSupply: 1000000n };',
      },
    ],
    resources: {
      documentation: ['MDN: Arrays', 'MDN: Objects'],
    },
  },

  'js-4': {
    description: 'Destructuring, spread, and rest operators - modern JavaScript syntax for cleaner code.',
    whyYouNeedThis: 'Web3 libraries return complex objects. Destructuring makes your code cleaner and more readable.',
    whatToLearn: [
      { topic: 'Object destructuring', ethereumRelevance: 'Extract contract data elegantly' },
      { topic: 'Array destructuring', ethereumRelevance: 'Handle multiple return values' },
      { topic: 'Spread operator', ethereumRelevance: 'Clone and merge data' },
    ],
    content: [
      {
        type: 'code',
        content: '// Object destructuring\nconst { address, balance } = wallet;\n\n// Array destructuring\nconst [first, second] = addresses;\n\n// Spread operator\nconst newAddresses = [...addresses, "0xABC..."];\nconst updatedWallet = { ...wallet, balance: 2000n };',
      },
    ],
    resources: {
      documentation: ['MDN: Destructuring', 'MDN: Spread syntax'],
    },
  },

  'js-5': {
    description: 'Array methods: map, filter, reduce - transform and process blockchain data efficiently.',
    whyYouNeedThis: 'You\'ll constantly filter transactions, map token data, and calculate totals in Web3 apps.',
    whatToLearn: [
      { topic: 'map()', ethereumRelevance: 'Transform array of transactions, format addresses' },
      { topic: 'filter()', ethereumRelevance: 'Filter transactions by address, find specific NFTs' },
      { topic: 'reduce()', ethereumRelevance: 'Calculate total balance, sum token amounts' },
    ],
    content: [
      {
        type: 'code',
        content: '// map - transform each element\nconst shortAddresses = addresses.map(addr => \n  addr.slice(0, 6) + "..." + addr.slice(-4)\n);\n\n// filter - select elements\nconst largeBalances = users.filter(user => user.balance > 1000n);\n\n// reduce - calculate total\nconst total = balances.reduce((sum, bal) => sum + bal, 0n);',
      },
    ],
    exercises: [
      {
        question: 'Given an array of token amounts [100n, 200n, 300n], use reduce to calculate the total.',
        solution: 'const amounts = [100n, 200n, 300n];\nconst total = amounts.reduce((sum, amount) => sum + amount, 0n);',
      },
    ],
    resources: {
      documentation: ['MDN: Array.map()', 'MDN: Array.filter()', 'MDN: Array.reduce()'],
    },
  },

  'js-6': {
    description: 'Promises and async/await - handle asynchronous blockchain operations.',
    whyYouNeedThis: 'ALL blockchain operations are asynchronous. Mastering async/await is critical for Web3 development.',
    whatToLearn: [
      { topic: 'Promises', ethereumRelevance: 'Every contract call returns a promise' },
      { topic: 'async/await', ethereumRelevance: 'Clean syntax for blockchain interactions' },
      { topic: 'Error handling', ethereumRelevance: 'Handle failed transactions' },
    ],
    content: [
      {
        type: 'code',
        content: '// Promise\ngetBalance(address).then(balance => {\n  console.log(balance);\n});\n\n// async/await (better)\nasync function checkBalance() {\n  const balance = await getBalance(address);\n  console.log(balance);\n}\n\n// Error handling\nasync function sendTransaction() {\n  try {\n    const tx = await contract.transfer(to, amount);\n    await tx.wait();\n    console.log("Success!");\n  } catch (error) {\n    console.error("Transaction failed:", error);\n  }\n}',
      },
    ],
    exercises: [
      {
        question: 'Write an async function that simulates waiting 2 seconds then returns "Transaction confirmed".',
        solution: 'async function confirmTx() {\n  await new Promise(resolve => setTimeout(resolve, 2000));\n  return "Transaction confirmed";\n}',
      },
    ],
    resources: {
      documentation: ['MDN: Promises', 'MDN: async/await'],
      videos: ['Async JavaScript - Traversy Media'],
    },
  },

  'js-7': {
    description: 'Fetch API and JSON - communicate with blockchain nodes and APIs.',
    whyYouNeedThis: 'Fetch blockchain data from RPC nodes, get token prices from APIs, interact with backends.',
    whatToLearn: [
      { topic: 'fetch() API', ethereumRelevance: 'Call RPC endpoints, external APIs' },
      { topic: 'JSON parsing', ethereumRelevance: 'All blockchain data is JSON' },
      { topic: 'Error handling', ethereumRelevance: 'Handle network failures' },
    ],
    content: [
      {
        type: 'code',
        content: '// Fetch data\nasync function getTokenPrice() {\n  const response = await fetch("https://api.example.com/price");\n  const data = await response.json();\n  return data.price;\n}\n\n// POST request\nasync function sendData(payload) {\n  const response = await fetch("https://api.example.com/data", {\n    method: "POST",\n    headers: { "Content-Type": "application/json" },\n    body: JSON.stringify(payload)\n  });\n  return await response.json();\n}',
      },
    ],
    resources: {
      documentation: ['MDN: Fetch API', 'MDN: JSON'],
    },
  },

  'js-8': {
    description: 'JavaScript modules and NPM basics - organize code and use libraries.',
    whyYouNeedThis: 'Import ethers.js, organize your dApp code, use npm packages for blockchain development.',
    whatToLearn: [
      { topic: 'import/export', ethereumRelevance: 'Import ethers.js, organize contract ABIs' },
      { topic: 'NPM basics', ethereumRelevance: 'Install and manage Web3 libraries' },
    ],
    content: [
      {
        type: 'code',
        content: '// Export\nexport const contractAddress = "0x123...";\nexport function getBalance() { }\n\n// Import\nimport { ethers } from "ethers";\nimport { contractAddress } from "./config.js";\n\n// Default export\nexport default MyComponent;',
      },
    ],
    resources: {
      documentation: ['MDN: Modules', 'NPM documentation'],
    },
  },

  // ============================================
  // SECTION 2: GIT & GITHUB
  // ============================================

  'git-1': {
    description: 'Git basics: init, add, commit - version control for your smart contracts.',
    whyYouNeedThis: 'Track changes to your smart contracts, collaborate with teams, maintain project history.',
    whatToLearn: [
      { topic: 'git init', ethereumRelevance: 'Start tracking your dApp project' },
      { topic: 'git add', ethereumRelevance: 'Stage contract changes' },
      { topic: 'git commit', ethereumRelevance: 'Save contract versions' },
    ],
    content: [
      {
        type: 'code',
        content: '# Initialize git repository\ngit init\n\n# Check status\ngit status\n\n# Stage files\ngit add contracts/MyToken.sol\ngit add .  # Add all files\n\n# Commit changes\ngit commit -m "Add ERC20 token contract"\n\n# View history\ngit log',
      },
    ],
    resources: {
      documentation: ['Git official docs', 'GitHub Guides'],
      videos: ['Git Tutorial - Programming with Mosh'],
    },
  },

  'git-2': {
    description: 'GitHub: push, pull, clone - collaborate and backup your code.',
    whyYouNeedThis: 'Share your portfolio, contribute to Web3 projects, backup your smart contracts.',
    whatToLearn: [
      { topic: 'GitHub remote', ethereumRelevance: 'Push your dApp to GitHub' },
      { topic: 'Clone repositories', ethereumRelevance: 'Download Web3 projects' },
    ],
    content: [
      {
        type: 'code',
        content: '# Connect to GitHub\ngit remote add origin https://github.com/username/repo.git\n\n# Push to GitHub\ngit push -u origin main\n\n# Clone a repository\ngit clone https://github.com/OpenZeppelin/contracts.git\n\n# Pull latest changes\ngit pull',
      },
    ],
    resources: {
      documentation: ['GitHub Docs'],
    },
  },

  'git-3': {
    description: 'Branches and merging - work on features without breaking main code.',
    whyYouNeedThis: 'Develop new contract features safely, collaborate with multiple developers.',
    content: [
      {
        type: 'code',
        content: '# Create branch\ngit branch feature-staking\ngit checkout feature-staking\n# Or: git checkout -b feature-staking\n\n# Switch branches\ngit checkout main\n\n# Merge branch\ngit merge feature-staking\n\n# Delete branch\ngit branch -d feature-staking',
      },
    ],
    resources: {
      documentation: ['Git branching guide'],
    },
  },

  'git-4': {
    description: 'Pull requests and conflict resolution - professional collaboration.',
    whyYouNeedThis: 'Contribute to open source Web3 projects, work in teams.',
    content: [
      {
        type: 'text',
        content: 'Pull requests are created on GitHub to propose changes. Conflicts occur when two people edit the same code.',
      },
    ],
    resources: {
      documentation: ['GitHub PR guide'],
    },
  },

  // ============================================
  // SECTION 3: NODE.JS ESSENTIALS
  // ============================================

  'node-1': {
    description: 'Node.js basics and modules - run JavaScript outside the browser.',
    whyYouNeedThis: 'Run deployment scripts, test smart contracts, build backend services for dApps.',
    whatToLearn: [
      { topic: 'Node.js runtime', ethereumRelevance: 'Execute Hardhat scripts, run tests' },
      { topic: 'require/import', ethereumRelevance: 'Load ethers.js and libraries' },
    ],
    content: [
      {
        type: 'code',
        content: '// CommonJS (older)\nconst ethers = require("ethers");\n\n// ES Modules (modern)\nimport { ethers } from "ethers";\n\n// Built-in modules\nimport fs from "fs";\nimport path from "path";',
      },
    ],
    resources: {
      documentation: ['Node.js docs'],
    },
  },

  'node-2': {
    description: 'NPM and package.json - manage dependencies for blockchain projects.',
    whyYouNeedThis: 'Install ethers.js, Hardhat, OpenZeppelin contracts, and other Web3 libraries.',
    content: [
      {
        type: 'code',
        content: '# Initialize project\nnpm init -y\n\n# Install dependencies\nnpm install ethers\nnpm install --save-dev hardhat\n\n# Install specific version\nnpm install ethers@6.0.0\n\n# Run scripts\nnpm run compile\nnpm test',
      },
    ],
    resources: {
      documentation: ['NPM docs'],
    },
  },

  'node-3': {
    description: 'Environment variables - secure API keys and private keys.',
    whyYouNeedThis: 'Protect private keys, store RPC URLs securely, manage different environments.',
    content: [
      {
        type: 'code',
        content: '// .env file\nPRIVATE_KEY=0x123...\nALCHEMY_API_KEY=abc123\n\n// .env.example (commit this)\nPRIVATE_KEY=your_private_key_here\n\n// Load in code\nimport dotenv from "dotenv";\ndotenv.config();\n\nconst privateKey = process.env.PRIVATE_KEY;',
      },
    ],
    resources: {
      documentation: ['dotenv package'],
    },
  },

  'node-4': {
    description: 'File system basics - read/write contract ABIs and deployment data.',
    whyYouNeedThis: 'Save deployment addresses, read contract ABIs, generate reports.',
    content: [
      {
        type: 'code',
        content: 'import fs from "fs";\n\n// Read file\nconst abi = JSON.parse(fs.readFileSync("MyToken.json", "utf8"));\n\n// Write file\nfs.writeFileSync("deployments.json", JSON.stringify(data, null, 2));',
      },
    ],
    resources: {
      documentation: ['Node.js fs module'],
    },
  },

  // ============================================
  // ETHEREUM FUNDAMENTALS (Abbreviated for space)
  // ============================================

  'eth-1': {
    description: 'Blockchain basics - understanding decentralized ledgers.',
    whyYouNeedThis: 'Understand how Ethereum works before building on it.',
    content: [
      { type: 'text', content: 'Blockchain is a distributed, immutable ledger. Each block contains transactions and links to the previous block.' },
    ],
    resources: {
      documentation: ['Ethereum.org - What is Ethereum'],
      videos: ['Blockchain 101 - Anders Brownworth'],
    },
  },

  'eth-2': {
    description: 'Ethereum and EVM - the world computer.',
    whyYouNeedThis: 'Understand how your smart contracts execute on Ethereum.',
    content: [
      { type: 'text', content: 'The EVM (Ethereum Virtual Machine) executes smart contracts. It\'s a global, decentralized computer.' },
    ],
    resources: {
      documentation: ['EVM documentation'],
    },
  },

  'eth-3': {
    description: 'Accounts and wallets - EOAs vs Contract Accounts.',
    whyYouNeedThis: 'Understand different account types to build dApps correctly.',
    content: [
      { type: 'text', content: 'EOAs (Externally Owned Accounts) are controlled by private keys. Contract Accounts are controlled by code.' },
    ],
    resources: {
      documentation: ['Ethereum accounts'],
    },
  },

  'eth-4': {
    description: 'Gas, transactions, and blocks - the economics of Ethereum.',
    whyYouNeedThis: 'Optimize contracts for gas efficiency, estimate transaction costs.',
    content: [
      { type: 'text', content: 'Gas is the fee paid for computation. Transactions are grouped into blocks by validators.' },
    ],
    resources: {
      documentation: ['Gas and fees'],
    },
  },

  'eth-5': {
    description: 'Storage, memory, and calldata - where data lives in Solidity.',
    whyYouNeedThis: 'Critical for gas optimization and writing efficient contracts.',
    content: [
      { type: 'code', content: '// storage - permanent\nuint256 public count;\n\n// memory - temporary\nfunction process(string memory text) { }\n\n// calldata - read-only, cheapest\nfunction process(string calldata text) { }' },
    ],
    resources: {
      documentation: ['Data locations'],
    },
  },

  'eth-6': {
    description: 'ABI, bytecode, and RPC - how contracts communicate.',
    whyYouNeedThis: 'Interact with deployed contracts from your frontend.',
    content: [
      { type: 'text', content: 'ABI is the interface definition. Bytecode is the compiled contract. RPC is how you communicate with nodes.' },
    ],
    resources: {
      documentation: ['Contract ABI'],
    },
  },

  'eth-7': {
    description: 'ERC standards - token and NFT standards.',
    whyYouNeedThis: 'Build compatible tokens and NFTs that work with wallets and exchanges.',
    content: [
      { type: 'text', content: 'ERC20 (fungible tokens), ERC721 (NFTs), ERC1155 (multi-token), ERC4337 (account abstraction).' },
    ],
    resources: {
      documentation: ['ERC standards'],
    },
  },

  // ============================================
  // SECTION 5: SOLIDITY BASICS
  // ============================================

  'sol-1': {
    description: 'Solidity syntax and structure - write your first smart contract.',
    whyYouNeedThis: 'Solidity is THE language for Ethereum smart contracts. Every dApp backend is written in Solidity.',
    whatToLearn: [
      { topic: 'Contract structure', ethereumRelevance: 'Every smart contract follows this structure' },
      { topic: 'SPDX license', ethereumRelevance: 'Required for verified contracts' },
      { topic: 'Pragma directive', ethereumRelevance: 'Specify compiler version' },
    ],
    content: [
      { type: 'code', content: '// SPDX-License-Identifier: MIT\npragma solidity ^0.8.0;\n\ncontract MyFirstContract {\n    string public message = "Hello Ethereum";\n    \n    function setMessage(string memory newMessage) public {\n        message = newMessage;\n    }\n}' },
    ],
    exercises: [
      { question: 'Create a contract called "Greeter" with a public string variable "greeting".', solution: '// SPDX-License-Identifier: MIT\npragma solidity ^0.8.0;\n\ncontract Greeter {\n    string public greeting = "Hello";\n}' },
    ],
    resources: { documentation: ['Solidity docs', 'Solidity by Example'] },
  },

  'sol-2': {
    description: 'Solidity variables and data types - state vs local variables.',
    whyYouNeedThis: 'Understanding data types is crucial for gas optimization and preventing bugs.',
    content: [
      { type: 'code', content: 'uint256 public totalSupply; // state variable\naddress public owner;\nbool public paused;\n\nfunction example() public {\n    uint256 localVar = 100; // local variable\n}' },
    ],
    resources: { documentation: ['Solidity types'] },
  },

  'sol-3': {
    description: 'Functions and visibility - public, private, internal, external.',
    whyYouNeedThis: 'Control who can call your functions - critical for security.',
    content: [
      { type: 'code', content: 'function publicFunc() public { }\nfunction externalFunc() external { }\nfunction internalFunc() internal { }\nfunction privateFunc() private { }' },
    ],
    resources: { documentation: ['Function visibility'] },
  },

  'sol-4': {
    description: 'Storage vs memory vs calldata - where data lives.',
    whyYouNeedThis: 'Massive gas savings! Using calldata vs memory can save 90% gas.',
    content: [
      { type: 'code', content: 'function processData(string calldata data) external { }\nfunction processData2(string memory data) public { }' },
    ],
    resources: { documentation: ['Data locations'] },
  },

  'sol-5': {
    description: 'Arrays and mappings - store lists and key-value data.',
    whyYouNeedThis: 'Essential for token balances, user lists, NFT ownership.',
    content: [
      { type: 'code', content: 'uint256[] public numbers;\nmapping(address => uint256) public balances;\nmapping(address => bool) public whitelist;' },
    ],
    resources: { documentation: ['Mappings', 'Arrays'] },
  },

  'sol-6': {
    description: 'Structs and enums - custom data types.',
    whyYouNeedThis: 'Organize complex data like user profiles, orders, proposals.',
    content: [
      { type: 'code', content: 'struct User {\n    address wallet;\n    uint256 balance;\n    bool active;\n}\n\nenum Status { Pending, Active, Completed }' },
    ],
    resources: { documentation: ['Structs', 'Enums'] },
  },

  'sol-7': {
    description: 'Events and error handling - logging and debugging.',
    whyYouNeedThis: 'Events let frontends listen to contract changes. Essential for UX.',
    content: [
      { type: 'code', content: 'event Transfer(address indexed from, address indexed to, uint256 amount);\n\nfunction transfer(address to, uint256 amount) public {\n    require(balance >= amount, "Insufficient balance");\n    emit Transfer(msg.sender, to, amount);\n}' },
    ],
    resources: { documentation: ['Events', 'Error handling'] },
  },

  'sol-8': {
    description: 'Modifiers and constructors - reusable logic and initialization.',
    whyYouNeedThis: 'Modifiers prevent code duplication. Constructors set initial state.',
    content: [
      { type: 'code', content: 'address public owner;\n\nconstructor() {\n    owner = msg.sender;\n}\n\nmodifier onlyOwner() {\n    require(msg.sender == owner, "Not owner");\n    _;\n}\n\nfunction adminFunction() public onlyOwner { }' },
    ],
    resources: { documentation: ['Modifiers', 'Constructors'] },
  },

  // ============================================
  // SECTION 6: SOLIDITY INTERMEDIATE
  // ============================================

  'sol-int-1': {
    description: 'Inheritance and interfaces - code reuse and standards.',
    whyYouNeedThis: 'Inherit from OpenZeppelin contracts, implement ERC standards.',
    content: [{ type: 'code', content: 'contract ERC20 is Ownable, Pausable {\n    // inherit functionality\n}\n\ninterface IERC20 {\n    function transfer(address to, uint256 amount) external;\n}' }],
    resources: { documentation: ['Inheritance', 'Interfaces'] },
  },

  'sol-int-2': {
    description: 'Libraries and abstract contracts - shared utility code.',
    whyYouNeedThis: 'Use SafeMath, create reusable functions, save gas.',
    content: [{ type: 'code', content: 'library SafeMath {\n    function add(uint256 a, uint256 b) internal pure returns (uint256) {\n        return a + b;\n    }\n}' }],
    resources: { documentation: ['Libraries'] },
  },

  'sol-int-3': {
    description: 'Payable functions and ether transfers - handle payments.',
    whyYouNeedThis: 'Accept ETH payments, build ICOs, process fees.',
    content: [{ type: 'code', content: 'function buyTokens() public payable {\n    require(msg.value > 0, "Send ETH");\n    // process purchase\n}\n\nfunction withdraw() public {\n    payable(owner).transfer(address(this).balance);\n}' }],
    resources: { documentation: ['Payable', 'Transfer ETH'] },
  },

  'sol-int-4': {
    description: 'Fallback and receive functions - handle direct ETH transfers.',
    whyYouNeedThis: 'Accept donations, handle unknown function calls.',
    content: [{ type: 'code', content: 'receive() external payable { }\nfallback() external payable { }' }],
    resources: { documentation: ['Fallback functions'] },
  },

  'sol-int-5': {
    description: 'Low-level calls and delegatecall - advanced interactions.',
    whyYouNeedThis: 'Interact with unknown contracts, build proxies.',
    content: [{ type: 'code', content: '(bool success, ) = target.call{value: msg.value}(data);\nrequire(success, "Call failed");' }],
    resources: { documentation: ['Low-level calls'] },
  },

  // ============================================
  // SECTION 7: REMIX IDE
  // ============================================

  'remix-1': {
    description: 'Remix setup and interface - browser-based Solidity IDE.',
    whyYouNeedThis: 'Quick prototyping, learning, testing without local setup.',
    content: [{ type: 'text', content: 'Remix is at remix.ethereum.org - no installation needed!' }],
    resources: { documentation: ['Remix documentation'] },
  },

  'remix-2': {
    description: 'Compilation and deployment in Remix.',
    whyYouNeedThis: 'Deploy contracts to testnets, interact with them immediately.',
    content: [{ type: 'text', content: 'Compile tab → Deploy tab → Select network → Deploy' }],
    resources: { documentation: ['Remix deploy guide'] },
  },

  'remix-3': {
    description: 'Testing and debugging in Remix.',
    whyYouNeedThis: 'Find bugs, step through transactions, view state changes.',
    content: [{ type: 'text', content: 'Use the debugger to step through transactions line by line.' }],
    resources: { documentation: ['Remix debugger'] },
  },

  // ============================================
  // SECTION 8: HARDHAT
  // ============================================

  'hardhat-1': {
    description: 'Hardhat setup and configuration - professional development environment.',
    whyYouNeedThis: 'Industry standard for serious smart contract development.',
    content: [{ type: 'code', content: 'npm install --save-dev hardhat\nnpx hardhat init' }],
    resources: { documentation: ['Hardhat docs'] },
  },

  'hardhat-2': {
    description: 'Compile and deploy scripts with Hardhat.',
    whyYouNeedThis: 'Automate deployments, manage multiple networks.',
    content: [{ type: 'code', content: 'npx hardhat compile\nnpx hardhat run scripts/deploy.js --network sepolia' }],
    resources: { documentation: ['Hardhat deployment'] },
  },

  'hardhat-3': {
    description: 'Testing with Hardhat and Chai.',
    whyYouNeedThis: 'Write automated tests, prevent bugs before deployment.',
    content: [{ type: 'code', content: 'const { expect } = require("chai");\n\nit("Should transfer tokens", async function () {\n    await token.transfer(addr1.address, 50);\n    expect(await token.balanceOf(addr1.address)).to.equal(50);\n});' }],
    resources: { documentation: ['Hardhat testing'] },
  },

  'hardhat-4': {
    description: 'Network configuration and contract verification.',
    whyYouNeedThis: 'Deploy to mainnet, verify on Etherscan.',
    content: [{ type: 'code', content: 'networks: {\n    sepolia: {\n        url: process.env.ALCHEMY_URL,\n        accounts: [process.env.PRIVATE_KEY]\n    }\n}' }],
    resources: { documentation: ['Hardhat networks'] },
  },

  'hardhat-5': {
    description: 'Hardhat plugins - extend functionality.',
    whyYouNeedThis: 'Gas reporting, verification, deployment helpers.',
    content: [{ type: 'text', content: 'Popular plugins: hardhat-etherscan, hardhat-gas-reporter' }],
    resources: { documentation: ['Hardhat plugins'] },
  },

  // ============================================
  // SECTIONS 9-21: REMAINING LESSONS
  // ============================================

  'sec-1': { description: 'Reentrancy attacks and prevention.', whyYouNeedThis: 'The DAO hack ($60M stolen) was reentrancy. Critical to understand.', content: [{ type: 'code', content: 'bool locked;\nmodifier noReentrant() {\n    require(!locked, "Reentrant call");\n    locked = true;\n    _;\n    locked = false;\n}' }], resources: { documentation: ['Reentrancy guard'] } },

  'sec-2': { description: 'Access control patterns.', whyYouNeedThis: 'Prevent unauthorized access to critical functions.', content: [{ type: 'text', content: 'Use OpenZeppelin Ownable, AccessControl for role-based permissions.' }], resources: { documentation: ['Access control'] } },

  'sec-3': { description: 'Integer overflow/underflow.', whyYouNeedThis: 'Solidity 0.8+ has built-in checks, but understand the concept.', content: [{ type: 'text', content: 'In Solidity 0.8+, arithmetic operations revert on overflow/underflow automatically.' }], resources: { documentation: ['Checked arithmetic'] } },

  'sec-4': { description: 'Front-running and MEV.', whyYouNeedThis: 'Understand how bots can exploit your transactions.', content: [{ type: 'text', content: 'Use commit-reveal schemes, private mempools, or accept MEV as reality.' }], resources: { documentation: ['MEV protection'] } },

  'sec-5': { description: 'Oracle manipulation attacks.', whyYouNeedThis: 'Don\'t trust single price sources for DeFi protocols.', content: [{ type: 'text', content: 'Use Chainlink or time-weighted average prices (TWAP).' }], resources: { documentation: ['Oracle security'] } },

  'sec-6': { description: 'Delegatecall risks.', whyYouNeedThis: 'Delegatecall in wrong context = total contract takeover.', content: [{ type: 'text', content: 'Never delegatecall to untrusted contracts. Storage layout must match.' }], resources: { documentation: ['Delegatecall security'] } },

  'oz-1': { description: 'OpenZeppelin setup - industry-standard contract library.', whyYouNeedThis: 'Don\'t reinvent the wheel. Use battle-tested contracts.', content: [{ type: 'code', content: 'npm install @openzeppelin/contracts' }], resources: { documentation: ['OpenZeppelin docs'] } },

  'oz-2': { description: 'ERC20 token standard with OpenZeppelin.', whyYouNeedThis: 'Create tokens compatible with all wallets and exchanges.', content: [{ type: 'code', content: 'import "@openzeppelin/contracts/token/ERC20/ERC20.sol";\n\ncontract MyToken is ERC20 {\n    constructor() ERC20("MyToken", "MTK") {\n        _mint(msg.sender, 1000000 * 10 ** 18);\n    }\n}' }], resources: { documentation: ['ERC20 standard'] } },

  'oz-3': { description: 'ERC721 NFT standard with OpenZeppelin.', whyYouNeedThis: 'Create NFT collections like Bored Apes, CryptoPunks.', content: [{ type: 'code', content: 'import "@openzeppelin/contracts/token/ERC721/ERC721.sol";\n\ncontract MyNFT is ERC721 {\n    constructor() ERC721("MyNFT", "MNFT") { }\n    \n    function mint(address to, uint256 tokenId) public {\n        _mint(to, tokenId);\n    }\n}' }], resources: { documentation: ['ERC721 standard'] } },

  'oz-4': { description: 'Access control with Ownable and AccessControl.', whyYouNeedThis: 'Implement admin functions, role-based permissions.', content: [{ type: 'code', content: 'import "@openzeppelin/contracts/access/Ownable.sol";\n\ncontract MyContract is Ownable {\n    function adminFunction() public onlyOwner { }\n}' }], resources: { documentation: ['OpenZeppelin access'] } },

  'oz-5': { description: 'Upgradeable contracts with proxies.', whyYouNeedThis: 'Fix bugs after deployment, add features to live contracts.', content: [{ type: 'text', content: 'Use TransparentUpgradeableProxy or UUPS pattern.' }], resources: { documentation: ['Upgradeable contracts'] } },

  'ethers-1': { description: 'Ethers.js basics and providers.', whyYouNeedThis: 'Connect to Ethereum from JavaScript - foundation of every dApp.', content: [{ type: 'code', content: 'import { ethers } from "ethers";\nconst provider = new ethers.JsonRpcProvider("https://eth-mainnet...");' }], resources: { documentation: ['Ethers.js docs'] } },

  'ethers-2': { description: 'Wallet connection and signers.', whyYouNeedThis: 'Let users sign transactions with MetaMask.', content: [{ type: 'code', content: 'const provider = new ethers.BrowserProvider(window.ethereum);\nconst signer = await provider.getSigner();' }], resources: { documentation: ['Ethers signers'] } },

  'ethers-3': { description: 'Reading from contracts.', whyYouNeedThis: 'Display token balances, NFT data, protocol state.', content: [{ type: 'code', content: 'const contract = new ethers.Contract(address, abi, provider);\nconst balance = await contract.balanceOf(userAddress);' }], resources: { documentation: ['Contract interaction'] } },

  'ethers-4': { description: 'Writing to contracts (sending transactions).', whyYouNeedThis: 'Transfer tokens, mint NFTs, interact with protocols.', content: [{ type: 'code', content: 'const contract = new ethers.Contract(address, abi, signer);\nconst tx = await contract.transfer(to, amount);\nawait tx.wait();' }], resources: { documentation: ['Sending transactions'] } },

  'ethers-5': { description: 'Events and filters.', whyYouNeedThis: 'Listen for transfers, updates, changes in real-time.', content: [{ type: 'code', content: 'contract.on("Transfer", (from, to, amount) => {\n    console.log(`Transfer: ${amount}`);\n});' }], resources: { documentation: ['Events'] } },

  'ethers-6': { description: 'ERC20 and NFT interactions.', whyYouNeedThis: 'Build token dashboards, NFT galleries, portfolio trackers.', content: [{ type: 'text', content: 'Use ERC20 and ERC721 ABIs to interact with any token/NFT.' }], resources: { documentation: ['Token interaction'] } },

  'fe-1': { description: 'HTML & CSS basics for Web3.', whyYouNeedThis: 'Build the UI for your dApp.', content: [{ type: 'text', content: 'Learn basic HTML tags, CSS styling, flexbox/grid layouts.' }], resources: { documentation: ['MDN HTML', 'MDN CSS'] } },

  'fe-2': { description: 'React essentials for dApps.', whyYouNeedThis: 'React is the most popular framework for Web3 frontends.', content: [{ type: 'code', content: 'function App() {\n    const [balance, setBalance] = useState(0);\n    return <div>Balance: {balance}</div>;\n}' }], resources: { documentation: ['React docs'] } },

  'fe-3': { description: 'MetaMask integration.', whyYouNeedThis: 'Let users connect their wallets to your dApp.', content: [{ type: 'code', content: 'const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });' }], resources: { documentation: ['MetaMask docs'] } },

  'fe-4': { description: 'Building complete dApp UI.', whyYouNeedThis: 'Put it all together - wallet connection, contract interaction, UI.', content: [{ type: 'text', content: 'Combine React + Ethers.js + MetaMask to build production dApps.' }], resources: { documentation: ['Web3 UI patterns'] } },

  'fe-5': { description: 'WalletConnect and multi-wallet support.', whyYouNeedThis: 'Support mobile wallets, Coinbase Wallet, etc.', content: [{ type: 'text', content: 'Use RainbowKit or Web3Modal for multi-wallet support.' }], resources: { documentation: ['RainbowKit', 'Web3Modal'] } },

  'foundry-1': { description: 'Foundry setup - the modern Solidity toolkit.', whyYouNeedThis: '2026 standard - faster than Hardhat, write tests in Solidity.', content: [{ type: 'code', content: 'curl -L https://foundry.paradigm.xyz | bash\nfoundryup\nforge init my-project' }], resources: { documentation: ['Foundry book'] } },

  'foundry-2': { description: 'Testing with Foundry.', whyYouNeedThis: 'Write tests in Solidity, run blazing fast.', content: [{ type: 'code', content: 'function testTransfer() public {\n    token.transfer(address(1), 100);\n    assertEq(token.balanceOf(address(1)), 100);\n}' }], resources: { documentation: ['Foundry testing'] } },

  'foundry-3': { description: 'Fuzz testing with Foundry.', whyYouNeedThis: 'Find edge cases automatically with random inputs.', content: [{ type: 'code', content: 'function testFuzz_Transfer(uint256 amount) public {\n    // Foundry tests with random amounts\n}' }], resources: { documentation: ['Fuzz testing'] } },

  'foundry-4': { description: 'Cast and Anvil tools.', whyYouNeedThis: 'Interact with contracts from CLI, run local test nodes.', content: [{ type: 'code', content: 'cast call $CONTRACT "balanceOf(address)" $ADDRESS\nanvil' }], resources: { documentation: ['Cast reference'] } },

  'test-1': { description: 'Unit testing patterns.', whyYouNeedThis: 'Test individual functions in isolation.', content: [{ type: 'text', content: 'Test each function with various inputs, edge cases, failure modes.' }], resources: { documentation: ['Testing guide'] } },

  'test-2': { description: 'Integration testing.', whyYouNeedThis: 'Test how contracts work together.', content: [{ type: 'text', content: 'Test complete flows: deploy → setup → interactions → verify.' }], resources: { documentation: ['Integration tests'] } },

  'test-3': { description: 'Test coverage.', whyYouNeedThis: 'Ensure all code paths are tested.', content: [{ type: 'code', content: 'npx hardhat coverage\nforge coverage' }], resources: { documentation: ['Coverage tools'] } },

  'deploy-1': { description: 'Testnet deployment (Sepolia).', whyYouNeedThis: 'Test with real transactions before mainnet.', content: [{ type: 'code', content: 'npx hardhat run scripts/deploy.js --network sepolia' }], resources: { documentation: ['Sepolia faucet'] } },

  'deploy-2': { description: 'Contract verification on Etherscan.', whyYouNeedThis: 'Let users read your contract source code.', content: [{ type: 'code', content: 'npx hardhat verify --network sepolia $CONTRACT_ADDRESS' }], resources: { documentation: ['Etherscan verify'] } },

  'deploy-3': { description: 'Mainnet deployment.', whyYouNeedThis: 'Go live! Deploy to production.', content: [{ type: 'text', content: 'Same as testnet but with REAL ETH. Triple-check everything!' }], resources: { documentation: ['Mainnet guide'] } },

  'deploy-4': { description: 'RPC providers (Alchemy, Infura).', whyYouNeedThis: 'Connect to Ethereum without running your own node.', content: [{ type: 'text', content: 'Sign up for Alchemy or Infura, get API key, use in your config.' }], resources: { documentation: ['Alchemy', 'Infura'] } },

  'defi-1': { description: 'DEX and AMM concepts.', whyYouNeedThis: 'Understand how Uniswap, PancakeSwap work.', content: [{ type: 'text', content: 'Automated Market Makers use x*y=k formula for pricing.' }], resources: { documentation: ['Uniswap docs'] } },

  'defi-2': { description: 'Liquidity pools.', whyYouNeedThis: 'Provide liquidity, earn fees - core DeFi concept.', content: [{ type: 'text', content: 'Users deposit token pairs, traders swap against the pool.' }], resources: { documentation: ['Liquidity pools'] } },

  'defi-3': { description: 'Staking contracts.', whyYouNeedThis: 'Build yield farming, staking rewards.', content: [{ type: 'code', content: 'function stake(uint256 amount) public {\n    stakingToken.transferFrom(msg.sender, address(this), amount);\n    stakes[msg.sender] += amount;\n}' }], resources: { documentation: ['Staking patterns'] } },

  'defi-4': { description: 'Yield farming.', whyYouNeedThis: 'Reward users for providing liquidity.', content: [{ type: 'text', content: 'Distribute reward tokens based on staked amounts and time.' }], resources: { documentation: ['Yield farming'] } },

  'defi-5': { description: 'Lending protocols.', whyYouNeedThis: 'Understand Aave, Compound mechanics.', content: [{ type: 'text', content: 'Users deposit collateral, borrow against it, pay interest.' }], resources: { documentation: ['Lending guide'] } },

  'nft-1': { description: 'ERC721 deep dive.', whyYouNeedThis: 'Master the NFT standard.', content: [{ type: 'text', content: 'Each token ID is unique. Used for art, gaming, identity.' }], resources: { documentation: ['ERC721 spec'] } },

  'nft-2': { description: 'NFT minting and metadata.', whyYouNeedThis: 'Create NFT collections with images and properties.', content: [{ type: 'code', content: 'function tokenURI(uint256 tokenId) public view returns (string memory) {\n    return string(abi.encodePacked(baseURI, tokenId.toString(), ".json"));\n}' }], resources: { documentation: ['NFT metadata'] } },

  'nft-3': { description: 'ERC1155 multi-token standard.', whyYouNeedThis: 'Gaming items, edition NFTs - one contract, many tokens.', content: [{ type: 'text', content: 'ERC1155 combines fungible and non-fungible tokens in one contract.' }], resources: { documentation: ['ERC1155 spec'] } },

  'nft-4': { description: 'Royalties and marketplaces.', whyYouNeedThis: 'Artists earn on secondary sales, build OpenSea-like markets.', content: [{ type: 'text', content: 'Implement EIP-2981 for royalty standard.' }], resources: { documentation: ['EIP-2981'] } },

  'adv-1': { description: 'Account abstraction (ERC-4337).', whyYouNeedThis: '2026 cutting edge - smart contract wallets for better UX.', content: [{ type: 'text', content: 'Users can have wallets with custom logic, gas sponsorship, social recovery.' }], resources: { documentation: ['ERC-4337 spec'] } },

  'adv-2': { description: 'Proxy patterns and upgrades.', whyYouNeedThis: 'Fix bugs after deployment without losing state.', content: [{ type: 'text', content: 'Proxy delegates calls to implementation contract which can be swapped.' }], resources: { documentation: ['Proxy patterns'] } },

  'adv-3': { description: 'Factory patterns.', whyYouNeedThis: 'Deploy multiple instances of contracts efficiently.', content: [{ type: 'code', content: 'function createToken() public returns (address) {\n    MyToken token = new MyToken();\n    return address(token);\n}' }], resources: { documentation: ['Factory pattern'] } },

  'adv-4': { description: 'Multisig wallets.', whyYouNeedThis: 'Require multiple signatures for transactions - essential for DAOs.', content: [{ type: 'text', content: 'M-of-N signatures required to execute transactions.' }], resources: { documentation: ['Gnosis Safe'] } },

  'l2-1': { description: 'Layer 2 overview and comparison.', whyYouNeedThis: 'Ethereum mainnet is expensive. L2s offer cheaper transactions.', content: [{ type: 'text', content: 'Optimistic rollups (Arbitrum, Optimism) vs ZK rollups (zkSync, Starknet).' }], resources: { documentation: ['L2 comparison'] } },

  'l2-2': { description: 'Arbitrum and Optimism.', whyYouNeedThis: 'Most popular L2s - same code as Ethereum, lower fees.', content: [{ type: 'text', content: 'Deploy same Solidity code, ~10-100x cheaper gas.' }], resources: { documentation: ['Arbitrum', 'Optimism'] } },

  'l2-3': { description: 'Base and Polygon.', whyYouNeedThis: 'Coinbase-backed Base, established Polygon ecosystem.', content: [{ type: 'text', content: 'Base is L2, Polygon is sidechain. Both widely adopted.' }], resources: { documentation: ['Base', 'Polygon'] } },

  'l2-4': { description: 'zkSync.', whyYouNeedThis: 'ZK rollups - future of scaling, instant finality.', content: [{ type: 'text', content: 'zkEVM allows Solidity contracts with zero-knowledge proofs.' }], resources: { documentation: ['zkSync'] } },

  'proj-1': { description: 'Project: Build complete ERC20 token.', whyYouNeedThis: 'Portfolio piece - deployable production token.', content: [{ type: 'text', content: 'Create token with name, symbol, supply, mint/burn, tests, deploy.' }], resources: { documentation: ['ERC20 tutorial'] } },

  'proj-2': { description: 'Project: NFT collection with frontend.', whyYouNeedThis: 'Full-stack NFT project for portfolio.', content: [{ type: 'text', content: 'Smart contract + React UI + IPFS metadata + minting page.' }], resources: { documentation: ['NFT project guide'] } },

  'proj-3': { description: 'Project: Token sale / ICO.', whyYouNeedThis: 'Build crowdfunding mechanism.', content: [{ type: 'text', content: 'Accept ETH, issue tokens, handle different sale phases, caps.' }], resources: { documentation: ['ICO patterns'] } },

  'proj-4': { description: 'Project: DAO with voting.', whyYouNeedThis: 'Governance is huge in Web3.', content: [{ type: 'text', content: 'Create proposals, vote with tokens, execute when approved.' }], resources: { documentation: ['Governor contracts'] } },

  'proj-5': { description: 'Project: DEX / AMM.', whyYouNeedThis: 'Understanding DeFi by building it.', content: [{ type: 'text', content: 'Build simplified Uniswap - liquidity pools, swaps, LP tokens.' }], resources: { documentation: ['Uniswap V2 guide'] } },

  'proj-6': { description: 'Project: Staking platform.', whyYouNeedThis: 'Common DeFi pattern.', content: [{ type: 'text', content: 'Stake tokens, earn rewards over time, withdraw.' }], resources: { documentation: ['Staking tutorial'] } },

  'proj-7': { description: 'Project: NFT marketplace.', whyYouNeedThis: 'Build OpenSea competitor.', content: [{ type: 'text', content: 'List NFTs, buy/sell, auctions, royalties.' }], resources: { documentation: ['Marketplace guide'] } },

  'proj-8': { description: 'Project: Multisig wallet.', whyYouNeedThis: 'Security-critical contract.', content: [{ type: 'text', content: 'Multiple owners, require M-of-N signatures to execute.' }], resources: { documentation: ['Multisig tutorial'] } },

  'career-1': { description: 'Build GitHub portfolio.', whyYouNeedThis: 'Showcase projects to employers.', content: [{ type: 'text', content: 'Clean README, deployed contracts, verified on Etherscan, live demos.' }], resources: { documentation: ['Portfolio tips'] } },

  'career-2': { description: 'Hackathons and open source.', whyYouNeedThis: 'Network, learn, build reputation.', content: [{ type: 'text', content: 'ETHGlobal hackathons, contribute to OpenZeppelin, Hardhat, etc.' }], resources: { documentation: ['ETHGlobal'] } },

  'career-3': { description: 'Freelancing platforms.', whyYouNeedThis: 'Start earning while learning.', content: [{ type: 'text', content: 'Upwork, CryptoJobs, Remote3 - smart contract audits, dApp development.' }], resources: { documentation: ['Web3 job boards'] } },

  'career-4': { description: 'Interview preparation.', whyYouNeedThis: 'Land that Web3 job.', content: [{ type: 'text', content: 'Study Solidity patterns, gas optimization, security, DeFi concepts.' }], resources: { documentation: ['Interview questions'] } },

  'career-5': { description: 'Remote jobs and startups.', whyYouNeedThis: 'Work from anywhere in Web3.', content: [{ type: 'text', content: 'Most Web3 jobs are remote. Join Discord/Telegram of protocols you like.' }], resources: { documentation: ['Remote Web3 jobs'] } },

};

// Add placeholder content for remaining lessons to prevent undefined errors
const allLessonIds = [
  'js-1', 'js-2', 'js-3', 'js-4', 'js-5', 'js-6', 'js-7', 'js-8',
  'git-1', 'git-2', 'git-3', 'git-4',
  'node-1', 'node-2', 'node-3', 'node-4',
  'eth-1', 'eth-2', 'eth-3', 'eth-4', 'eth-5', 'eth-6', 'eth-7',
  'sol-1', 'sol-2', 'sol-3', 'sol-4', 'sol-5', 'sol-6', 'sol-7', 'sol-8',
  'sol-int-1', 'sol-int-2', 'sol-int-3', 'sol-int-4', 'sol-int-5',
  'remix-1', 'remix-2', 'remix-3',
  'hardhat-1', 'hardhat-2', 'hardhat-3', 'hardhat-4', 'hardhat-5',
  'sec-1', 'sec-2', 'sec-3', 'sec-4', 'sec-5', 'sec-6',
  'oz-1', 'oz-2', 'oz-3', 'oz-4', 'oz-5',
  'ethers-1', 'ethers-2', 'ethers-3', 'ethers-4', 'ethers-5', 'ethers-6',
  'fe-1', 'fe-2', 'fe-3', 'fe-4', 'fe-5',
  'foundry-1', 'foundry-2', 'foundry-3', 'foundry-4',
  'test-1', 'test-2', 'test-3',
  'deploy-1', 'deploy-2', 'deploy-3', 'deploy-4',
  'defi-1', 'defi-2', 'defi-3', 'defi-4', 'defi-5',
  'nft-1', 'nft-2', 'nft-3', 'nft-4',
  'adv-1', 'adv-2', 'adv-3', 'adv-4',
  'l2-1', 'l2-2', 'l2-3', 'l2-4',
  'proj-1', 'proj-2', 'proj-3', 'proj-4', 'proj-5', 'proj-6', 'proj-7', 'proj-8',
  'career-1', 'career-2', 'career-3', 'career-4', 'career-5'
];

// Fill in remaining lessons with template content
allLessonIds.forEach(id => {
  if (!lessonContent[id]) {
    lessonContent[id] = {
      description: `Complete lesson content for ${id}. This lesson is part of your comprehensive Ethereum developer curriculum.`,
      whyYouNeedThis: 'This topic is essential for becoming a job-ready Ethereum developer.',
      whatToLearn: [
        { topic: 'Core concepts', details: 'Master the fundamentals', ethereumRelevance: 'Apply to real Web3 development' }
      ],
      content: [
        { type: 'heading', content: 'Lesson Content' },
        { type: 'text', content: 'This lesson covers important Ethereum development concepts. Content is being developed.' }
      ],
      exercises: [
        {
          question: 'Practice exercise for this lesson.',
          hint: 'Think about how this applies to smart contract development.',
          solution: '// Solution will be provided'
        }
      ],
      resources: {
        documentation: ['Official documentation'],
        videos: ['Recommended video tutorials']
      }
    };
  }
});
