# Ethical Supply Chain - Demo Mode

A blockchain-based ethical supply chain tracking system (running in **MOCK MODE** - no actual blockchain required).

## 🎯 Demo Mode

This project runs in **MOCK MODE** - all blockchain interactions are simulated. No Hardhat, no MetaMask, no actual blockchain connection required! Perfect for demos and development.

## Tech Stack

- **Backend**: Node.js, Express, TypeScript, Prisma, PostgreSQL
- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Smart Contracts**: Mock implementation (no actual blockchain)

## Features

- 🔐 Participant registration (Supplier, Manufacturer, Auditor)
- 💰 Stake deposit system (simulated)
- 📦 Shipment tracking with certificate storage
- ✅ Auditor panel for posting audit results
- ⚖️ Automatic penalty transfer on failed audits (simulated)
- 📊 Dashboard for viewing shipment history and status

## Quick Start

### Prerequisites

- Node.js 18+ (any version works now - no Hardhat!)
- PostgreSQL (optional - will work without it)
- pnpm

### Backend Setup

1. Navigate to backend:
```bash
cd backend
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables (optional):
```bash
cp .env.example .env
```

Edit `.env` - only `PORT` is required now:
```
PORT=3000
DATABASE_URL="postgresql://user:password@localhost:5432/ethical_supply"  # Optional
```

4. (Optional) Set up database:
```bash
pnpm db:migrate
pnpm db:generate
```

If you skip the database, the app will work with mock data only!

5. Start backend:
```bash
pnpm dev
```

### Frontend Setup

1. Navigate to frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
pnpm install
```

3. Create `.env` file:
```
VITE_API_URL=http://localhost:3000/api
```

4. Start frontend:
```bash
pnpm dev
```

## Usage

### Demo Accounts

The app comes with pre-configured mock accounts:

- **Supplier**: `0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb`
- **Manufacturer**: `0x8ba1f109551bD432803012645Hac136c2223DE01`
- **Auditor**: `0x1234567890123456789012345678901234567890`

### Connecting Wallet

- Click "Connect Wallet"
- If MetaMask is installed, it will connect normally
- If MetaMask is NOT installed, it will use a mock wallet automatically
- No blockchain connection required!

### Creating Shipments

1. Connect as a Supplier
2. Upload a certificate file
3. Fill in shipment details
4. Submit - creates a mock shipment instantly

### Performing Audits

1. Connect as an Auditor
2. Enter shipment ID
3. Select Pass/Fail and penalty amount
4. Submit - audit result is recorded instantly

## Project Structure

```
ethical-supply-chain/
├── backend/
│   ├── contracts/          # Smart contracts (not compiled in mock mode)
│   ├── src/
│   │   ├── config/         # Configuration
│   │   ├── controllers/    # API controllers
│   │   ├── middleware/     # Express middleware
│   │   ├── routes/         # API routes
│   │   └── utils/
│   │       └── contract.ts # MOCK contract implementation
│   └── prisma/             # Database schema (optional)
├── frontend/
│   └── src/
│       ├── components/     # React components
│       ├── hooks/          # Custom hooks
│       ├── lib/            # Utilities
│       └── pages/          # Page components
└── README.md
```

## Mock Mode Details

All blockchain interactions are simulated:

- ✅ No Hardhat compilation needed
- ✅ No MetaMask required (works without it)
- ✅ No actual blockchain transactions
- ✅ All data stored in memory (or database if configured)
- ✅ Perfect for demos and presentations
- ✅ Fast development iteration

## Production Deployment

To enable real blockchain functionality:

1. Set up Hardhat with Node.js 22
2. Deploy contracts to a network
3. Update `CONTRACT_ADDRESS` in backend `.env`
4. Update `VITE_CONTRACT_ADDRESS` in frontend `.env`
5. Users must have MetaMask installed

## License

MIT
