import React, { useState } from 'react';
import contractABI from './abi/PatientRecords.json';
import contractAddress from './abi/contract-address.json';
import { ethers } from 'ethers';

const CONTRACT_ADDRESS = contractAddress?.address || '';

export default function DoctorPortal() {
  const [account, setAccount] = useState('');
  const [connected, setConnected] = useState(false);
  const [patientId, setPatientId] = useState('');
  const [records, setRecords] = useState([]);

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
    } catch (err) {
      console.error(err);
      alert('Failed to connect MetaMask');
    }
  }

  async function searchPatient() {
    if (!CONTRACT_ADDRESS) {
      alert('Contract address not found. Please deploy the contract.');
      return;
    }
    if (!patientId) {
      alert('Enter a patient ID first.');
      return;
    }
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, contractABI.abi, provider);
      const recs = await contract.getRecords(patientId);
      setRecords(recs);
    } catch (e) {
      console.error(e);
      alert('Unable to load patient records: ' + (e.message || e));
    }
  }

  return (
    <div className="container">
      <h2>Doctor Portal</h2>
      <div style={{ marginTop: 10 }}>
        {connected ? (
          <div>Connected: {account}</div>
        ) : (
          <button onClick={connectWallet}>Connect MetaMask</button>
        )}
      </div>

      <div style={{ marginTop: 20 }}>
        <input
          type="text"
          placeholder="Enter Patient ID (e.g., P001)"
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
          style={{ padding: 8, border: '1px solid #ccc', borderRadius: 6, marginRight: 10 }}
        />
        <button onClick={searchPatient}>Search</button>
      </div>

      <h3 style={{ marginTop: 20 }}>Patient Records</h3>
      <ul>
        {records.length === 0 && <li>No records found.</li>}
        {records.map((r, i) => (
          <li
            key={i}
            style={{
              background: '#e0f2fe',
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
