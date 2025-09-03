# blockchain-health-final

Local full-stack example (Hardhat + React + MetaMask)

## Quick start (Windows / macOS / Linux)

1. Install dependencies (root)
```bash
cd blockchain-health-final
npm install
```

2. Install frontend deps
```bash
cd frontend
npm install
```

3. Start local Hardhat node (new terminal)
```bash
cd blockchain-health-final
npx hardhat node
```

4. Deploy contract to local node (new terminal)
```bash
cd blockchain-health-final
npx hardhat run scripts/deploy.js --network localhost
```

This will copy ABI and contract address to `frontend/src/abi/contract-address.json` and `PatientRecords.json`.

5. Run frontend
```bash
cd frontend
npm run dev
```

6. Open browser at the Vite URL (usually http://localhost:5173).  
Connect MetaMask to `http://127.0.0.1:8545` network (import one of the private keys printed by `npx hardhat node`).

- Use MetaMask account to connect as patient or doctor.
- To register a doctor, use a script or use Hardhat console to call `registerDoctor(address)` from the deployer account.

