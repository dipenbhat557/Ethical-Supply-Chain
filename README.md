# Ethical Supply Chain

A blockchain-based ethical supply chain tracking system that tracks materials from supplier → manufacturer → product with on-chain audits and automatic penalty enforcement.

## Tech Stack

- **Smart Contracts**: Solidity 0.8.19, Hardhat, OpenZeppelin
- **Backend**: Node.js, Express, TypeScript, Prisma, PostgreSQL
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, ethers.js

## Features

- 🔐 On-chain participant registration (Supplier, Manufacturer, Auditor)
- 💰 Stake deposit system for suppliers
- 📦 Shipment tracking with IPFS certificate storage
- ✅ Auditor panel for posting audit results
- ⚖️ Automatic penalty transfer on failed audits
- 📊 Dashboard for viewing shipment history and status

## Setup Instructions

### Prerequisites

- Node.js 18+
- PostgreSQL
- pnpm
- MetaMask (for frontend)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```
PORT=3000
DATABASE_URL="postgresql://user:password@localhost:5432/ethical_supply"
CONTRACT_ADDRESS=""
RPC_URL="http://127.0.0.1:8545"
PRIVATE_KEY=""
UPLOAD_DIR="./uploads"
IPFS_GATEWAY="https://ipfs.io/ipfs/"
```

4. Set up database:
```bash
pnpm prisma migrate dev
pnpm prisma generate
```

5. Compile smart contracts:
```bash
pnpm compile
```

6. Start local Hardhat node (in a separate terminal):
```bash
pnpm node
```

7. Deploy contract (in another terminal):
```bash
pnpm deploy:local
```

Copy the deployed contract address and update `CONTRACT_ADDRESS` in `.env`.

8. Start backend server:
```bash
pnpm dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_CONTRACT_ADDRESS=<your_contract_address>
VITE_API_URL=http://localhost:3000/api
```

4. Start development server:
```bash
pnpm dev
```

## Usage

### For Suppliers

1. Connect wallet with MetaMask
2. Ensure you're registered as a Supplier (contact admin)
3. Add stake using the "Add Stake" section
4. Create shipments by uploading certificates and filling shipment details

### For Manufacturers

1. Connect wallet with MetaMask
2. View shipments assigned to you in the Dashboard
3. Monitor audit status and receive penalty payments if audits fail

### For Auditors

1. Connect wallet with MetaMask
2. Use the Auditor Panel to perform audits on shipments
3. Select Pass or Fail and optionally set penalty amount
4. Penalties are automatically transferred on failed audits

## Testing

Run smart contract tests:
```bash
cd backend
pnpm test
```

## Deployment

### Smart Contracts

Deploy to Sepolia testnet:
```bash
cd backend
pnpm deploy:local --network sepolia
```

### Backend

Deploy to your preferred hosting (Render, Heroku, etc.)

### Frontend

Deploy to Vercel/Netlify:
```bash
cd frontend
pnpm build
# Deploy dist/ directory
```

## Project Structure

```
ethical-supply-chain/
├── backend/
│   ├── contracts/          # Solidity smart contracts
│   ├── scripts/            # Deployment scripts
│   ├── test/               # Hardhat tests
│   └── src/
│       ├── config/         # Configuration
│       ├── controllers/    # API controllers
│       ├── middleware/     # Express middleware
│       ├── routes/         # API routes
│       └── utils/          # Utilities
├── frontend/
│   └── src/
│       ├── components/     # React components
│       ├── hooks/          # Custom hooks
│       ├── lib/            # Contract utilities
│       ├── pages/          # Page components
│       └── utils/          # Utilities
└── prisma/
    └── schema.prisma       # Database schema
```

## Security Notes

- Never commit private keys or `.env` files
- Use environment variables for sensitive configuration
- In production, use actual IPFS service (Pinata, web3.storage)
- Test thoroughly on testnets before mainnet deployment

## License

MIT

