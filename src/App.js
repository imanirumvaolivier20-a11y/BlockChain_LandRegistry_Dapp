import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import axios from 'axios';

// ================== CONFIGURATION ==================
const CONTRACT_ADDRESS = "0x2a548dfbd93a6B2C034721E4AC324838594BEF18"; 
const PINATA_JWT = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiJjODM0NzExZS1kYTMyLTQzYzMtYjUzNy03MWVhZjcwYzZiNWIiLCJlbWFpbCI6ImltYW5pcnVtdmFvbGl2aWVyMjBAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBpbl9wb2xpY3kiOnsicmVnaW9ucyI6W3siZGVzaXJlZFJlcGxpY2F0aW9uQ291bnQiOjEsImlkIjoiRlJBMSJ9LHsiZGVzaXJlZFJlcGxpY2F0aW9uQ291bnQiOjEsImlkIjoiTllDMSJ9XSwidmVyc2lvbiI6MX0sIm1mYV9lbmFibGVkIjpmYWxzZSwic3RhdHVzIjoiQUNUSVZFIn0sImF1dGhlbnRpY2F0aW9uVHlwZSI6InNjb3BlZEtleSIsInNjb3BlZEtleUtleSI6IjY1YmZhYzM0NDhhYWNiOGJjNDQzIiwic2NvcGVkS2V5U2VjcmV0IjoiZWFhNjkxYjVlMTI4OWM0NjQyYzk2MzQ5NzNkZjMwNzI3YzllYTM3NDU3OTE3NTY1NmIyMjMzM2I0ZmI1ZWYwZiIsImV4cCI6MTgwOTA4MDk4OX0.t9JX6Na44UNdzMPGkPU-jIOD73ylLcSO8rT_hMLqcFQ";
const ABI =[
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "ipfsHash",
				"type": "string"
			}
		],
		"name": "LandRegistered",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "oldOwner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "_owner",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "_location",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "_ipfsHash",
				"type": "string"
			}
		],
		"name": "registerLand",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "_newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "admin",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "getHistory",
		"outputs": [
			{
				"internalType": "address[]",
				"name": "",
				"type": "address[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_id",
				"type": "uint256"
			}
		],
		"name": "getLand",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "id",
						"type": "uint256"
					},
					{
						"internalType": "address",
						"name": "owner",
						"type": "address"
					},
					{
						"internalType": "string",
						"name": "location",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "ipfsHash",
						"type": "string"
					},
					{
						"internalType": "uint256",
						"name": "timestamp",
						"type": "uint256"
					},
					{
						"internalType": "bool",
						"name": "isRegistered",
						"type": "bool"
					}
				],
				"internalType": "struct LandRegistry.Land",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "lands",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "string",
				"name": "location",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "ipfsHash",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isRegistered",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "ownershipHistory",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];
// ===================================================

function App() {
  const [account, setAccount] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [form, setForm] = useState({ id: '', owner: '', loc: '', file: null });
  const [transfer, setTransfer] = useState({ id: '', newOwner: '' });
  const [searchId, setSearchId] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.request({ method: 'eth_accounts' }).then(handleAccounts);
      window.ethereum.on('accountsChanged', handleAccounts);
    }
  }, []);

  const handleAccounts = async (accounts) => {
    if (accounts.length > 0) {
      setAccount(accounts[0]);
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
      const adminAddr = await contract.admin();
      setIsAdmin(adminAddr.toLowerCase() === accounts[0].toLowerCase());
    }
  };

  const uploadToIPFS = async () => {
    const formData = new FormData();
    formData.append('file', form.file);
    const res = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", formData, {
      headers: { Authorization: `Bearer ${PINATA_JWT}` }
    });
    return res.data.IpfsHash;
  };

  const registerLand = async () => {
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
      const hash = await uploadToIPFS();
      const tx = await contract.registerLand(form.id, form.owner, form.loc, hash);
      await tx.wait();
      alert("✅ Land Registered Successfully!");
    } catch (err) { alert(err.reason || "Error"); }
    setLoading(false);
  };

  const transferLand = async () => {
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
      const tx = await contract.transferOwnership(transfer.id, transfer.newOwner);
      await tx.wait();
      alert("✅ Ownership Transferred!");
    } catch (err) { alert(err.reason || "Error"); }
    setLoading(false);
  };

  const searchLand = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
      const data = await contract.getLand(searchId);
      const history = await contract.getHistory(searchId);
      setResult({ ...data, history });
    } catch (err) { alert("❌ Land record not found"); }
  };

  // --- STYLES ---
  const styles = {
    container: { backgroundColor: '#f4f7f6', minHeight: '100vh', padding: '40px', fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif', color: '#333' },
    nav: { backgroundColor: '#1a2a6c', color: 'white', padding: '20px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
    card: { backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 8px 20px rgba(0,0,0,0.05)', marginBottom: '30px' },
    input: { width: '100%', padding: '12px', margin: '10px 0', borderRadius: '6px', border: '1px solid #ddd', boxSizing: 'border-box' },
    button: { width: '100%', padding: '12px', backgroundColor: '#0052cc', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', transition: '0.3s' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
    historyItem: { fontSize: '12px', background: '#eef2ff', padding: '5px 10px', borderRadius: '4px', display: 'inline-block', margin: '5px' }
  };

  return (
    <div style={styles.container}>
      {/* Header Section */}
      <div style={styles.nav}>
        <h2 style={{ margin: 0 }}>🛡️ TrustLand Ledger</h2>
        <div style={{ textAlign: 'right' }}>
          <small>{account ? `Connected: ${account.substring(0,6)}...${account.substring(38)}` : "Connect Wallet"}</small>
          <div style={{ fontSize: '12px', fontWeight: 'bold', color: isAdmin ? '#00d4ff' : '#ddd' }}>{isAdmin ? "ADMIN PORTAL" : "USER PORTAL"}</div>
        </div>
      </div>

      <div style={styles.grid}>
        {/* Registration Section - ONLY FOR ADMIN */}
        {isAdmin && (
          <div style={styles.card}>
            <h3 style={{ color: '#1a2a6c', borderBottom: '2px solid #0052cc', paddingBottom: '10px' }}>Register Land</h3>
            <input placeholder="Parcel ID (Numeric)" style={styles.input} onChange={e => setForm({...form, id: e.target.value})} />
            <input placeholder="Initial Owner Wallet Address" style={styles.input} onChange={e => setForm({...form, owner: e.target.value})} />
            <input placeholder="Physical Location / Address" style={styles.input} onChange={e => setForm({...form, loc: e.target.value})} />
            <label style={{ fontSize: '12px', display: 'block', marginTop: '10px' }}>Upload Title Deed (PDF/JPG)</label>
            <input type="file" style={styles.input} onChange={e => setForm({...form, file: e.target.files[0]})} />
            <button 
              style={{ ...styles.button, backgroundColor: loading ? '#888' : '#0052cc' }} 
              onClick={registerLand} 
              disabled={loading}
            >
              {loading ? "Processing..." : "Authorize Registration"}
            </button>
          </div>
        )}

        {/* Transfer Section */}
        <div style={styles.card}>
          <h3 style={{ color: '#1a2a6c', borderBottom: '2px solid #0052cc', paddingBottom: '10px' }}>Transfer Ownership</h3>
          <p style={{ fontSize: '13px', color: '#666' }}>Note: Only the current registered owner can initiate this action.</p>
          <input placeholder="Parcel ID" style={styles.input} onChange={e => setTransfer({...transfer, id: e.target.value})} />
          <input placeholder="Recipient Wallet Address" style={styles.input} onChange={e => setTransfer({...transfer, newOwner: e.target.value})} />
          <button 
            style={{ ...styles.button, backgroundColor: loading ? '#888' : '#1a2a6c' }} 
            onClick={transferLand}
            disabled={loading}
          >
            {loading ? "Verifying..." : "Execute Transfer"}
          </button>
        </div>
      </div>

      {/* Search Section */}
      <div style={styles.card}>
        <h3 style={{ color: '#1a2a6c', marginBottom: '20px' }}>Public Registry Verification</h3>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input placeholder="Enter Parcel ID to Search" style={styles.input} onChange={e => setSearchId(e.target.value)} />
          <button style={{ ...styles.button, width: '150px' }} onClick={searchLand}>Search</button>
        </div>

        {result && (
          <div style={{ marginTop: '30px', padding: '20px', border: '1px solid #eee', borderRadius: '10px', background: '#fff' }}>
            <div style={styles.grid}>
              <div>
                <p><strong>Current Owner:</strong><br/> <span style={{ fontSize: '13px', color: '#0052cc' }}>{result[1]}</span></p>
                <p><strong>Location:</strong> {result[2]}</p>
                <p><strong>Registration Date:</strong> {new Date(Number(result[4]) * 1000).toLocaleDateString()}</p>
              </div>
              <div style={{ textAlign: 'center', borderLeft: '1px solid #eee' }}>
                <p><strong>Legal Document</strong></p>
                <a href={`https://gateway.pinata.cloud/ipfs/${result[3]}`} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: '#0052cc', fontWeight: 'bold' }}>
                  📁 View IPFS Document
                </a>
              </div>
            </div>
            <div style={{ marginTop: '20px' }}>
              <strong>Ownership Chain:</strong><br/>
              {result.history.map((addr, i) => (
                <span key={i} style={styles.historyItem}>{i === 0 ? "Origin" : `Transfer ${i}`}: {addr.substring(0,10)}...</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;