import React, { useEffect, useState } from 'react';
import contractABI from './abi/PatientRecords.json';
import contractAddress from './abi/contract-address.json';
import { ethers } from 'ethers';

const CONTRACT_ADDRESS = contractAddress?.address || '';

export default function PatientPortal() {
  const [account, setAccount] = useState('');
  const [records, setRecords] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.request({ method: 'eth_accounts' }).then(accs => {
        if (accs && accs.length > 0) {
          setAccount(accs[0]);
          setConnected(true);
          loadRecords(accs[0]);
        }
      });
    }
  }, []);

  async function connectWallet() {
    if (!window.ethereum) {
      alert('Install MetaMask');
      return;
    }
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send('eth_requestAccounts', []);
      const signer = await provider.getSigner();
      const addr = await signer.getAddress();
      setAccount(addr);
      setConnected(true);
      loadRecords(addr);
    } catch (err) {
      console.error(err);
      alert('Failed to connect MetaMask');
    }
  }

  async function loadRecords(addr) {
    if (!CONTRACT_ADDRESS) {
      alert('Contract address not found. Please deploy the contract and update contract-address.json.');
      return;
    }
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, contractABI.abi, provider);
      const recs = await contract.getRecords(addr);
      setRecords(recs);
    } catch (e) {
      console.error(e);
      if (e.code === 'CALL_EXCEPTION' || e.reason?.includes('contract not deployed')) {
        alert('Unable to load records: Contract not deployed on this network.');
      } else {
        alert('Unable to load records: ' + (e.message || e));
      }
    }
  }

  return (
    <div className="container">
      <h2>Patient Portal</h2>
      <div style={{ marginTop: 10 }}>
        {connected ? (
          <div>Connected: {account}</div>
        ) : (
          <button onClick={connectWallet}>Connect MetaMask</button>
        )}
      </div>

      <h3 style={{ marginTop: 20 }}>Your Records</h3>
      <ul>
        {records.length === 0 && <li>No records found.</li>}
        {records.map((r, i) => (
          <li
            key={i}
            style={{
              background: '#f3f4f6',
              padding: 10,
              marginBottom: 8,
              borderRadius: 8,
            }}
          >
            <div><strong>Description:</strong> {r.description}</div>
            <div><strong>Age:</strong> {r.age.toString()}</div>
            <div><strong>Date:</strong> {r.date}</div>
            <div><strong>Time:</strong> {r.time}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
