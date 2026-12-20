# 🗳️ Blockchain-Based Voting System

A decentralized e-voting web application built with **Flask**, **Solidity** smart contracts, **Ethereum Web3.py**, and **MetaMask** authentication, backed by a custom local blockchain ledger and SQLite database.

---

## ✨ Features

- **MetaMask Wallet Authentication**: Voter and admin authentication via Ethereum wallet addresses.
- **Immutable Blockchain Ledger**: Custom block hashing & chain validation (`blockchain.py`) alongside Ethereum smart contract integration (`eth_integration.py`).
- **Admin & Voter Portals**: Separate dashboards for election management (`/admin`) and casting votes (`/dashboard`).
- **Smart Contract Integration**: Solidity contract (`contracts/`) with compiled ABI (`contract_abi.json`) and deployed contract address tracking (`contract_address.txt`).
- **Tamper-Evident Storage**: SQLite persistence (`database.py`) synchronized with blockchain block verification.

---

## 🛠️ Tech Stack

- **Backend**: Python, Flask 3.0, Werkzeug
- **Blockchain / Web3**: Web3.py (`6.15.1`), `py-solc-x`, Solidity, MetaMask
- **Database**: SQLite
- **Frontend**: HTML, CSS, JavaScript (`templates/`, `static/`)

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/om-jena27/voting_system.git
cd voting_system
```

### 2. Install dependencies
```bash
pip install -r requirements.txt
```

### 3. Configure environment variables
Copy `.env.example` to `.env` and fill in your configuration (e.g., `ADMIN_WALLET`, RPC URL, private key if deploying/interacting on-chain).

### 4. Run the application
```bash
python app.py
```
Or on Windows:
```bash
start_voting_app.bat
```

---

## 📁 Project Structure

```text
voting_system/
├── app.py                 # Flask routes, MetaMask auth & voting endpoints
├── blockchain.py          # Custom Blockchain & Block classes
├── eth_integration.py     # Web3.py Ethereum smart contract integration
├── database.py            # SQLite initialization and chain persistence
├── contracts/             # Solidity smart contracts
├── contract_abi.json      # Compiled contract ABI
├── contract_address.txt   # Deployed contract address
├── templates/             # Jinja2 HTML templates (login, register, dashboard, admin)
├── static/                # CSS, JS, and frontend assets
├── requirements.txt       # Python dependencies
└── start_voting_app.bat   # Windows startup script
```
