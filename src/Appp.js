import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import axios from 'axios';

// ================== CONFIGURATION ==================
const CONTRACT_ADDRESS = "0x2a548dfbd93a6B2C034721E4AC324838594BEF18"; 
const PINATA_JWT = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiJjODM0NzExZS1kYTMyLTQzYzMtYjUzNy03MWVhZjcwYzZiNWIiLCJlbWFpbCI6ImltYW5pcnVtdmFvbGl2aWVyMjBAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBpbl9wb2xpY3kiOnsicmVnaW9ucyI6W3siZGVzaXJlZFJlcGxpY2F0aW9uQ291bnQiOjEsImlkIjoiRlJBMSJ9LHsiZGVzaXJlZFJlcGxpY2F0aW9uQ291bnQiOjEsImlkIjoiTllDMSJ9XSwidmVyc2lvbiI6MX0sIm1mYV9lbmFibGVkIjpmYWxzZSwic3RhdHVzIjoiQUNUSVZFIn0sImF1dGhlbnRpY2F0aW9uVHlwZSI6InNjb3BlZEtleSIsInNjb3BlZEtleUtleSI6IjY1YmZhYzM0NDhhYWNiOGJjNDQzIiwic2NvcGVkS2V5U2VjcmV0IjoiZWFhNjkxYjVlMTI4OWM0NjQyYzk2MzQ5NzNkZjMwNzI3YzllYTM3NDU3OTE3NTY1NmIyMjMzM2I0ZmI1ZWYwZiIsImV4cCI6MTgwOTA4MDk4OX0.t9JX6Na44UNdzMPGkPU-jIOD73ylLcSO8rT_hMLqcFQ";
const ABI = [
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

  // 1. Listen for Account Changes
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

  // 2. IPFS Upload logic
  const uploadToIPFS = async () => {
    const formData = new FormData();
    formData.append('file', form.file);
    const res = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", formData, {
      headers: { Authorization: `Bearer ${PINATA_JWT}` }
    });
    return res.data.IpfsHash;
  };

  // 3. Contract Interactions
  const registerLand = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
      const hash = await uploadToIPFS();
      const tx = await contract.registerLand(form.id, form.owner, form.loc, hash);
      await tx.wait();
      alert("Registration Successful!");
    } catch (err) { alert(err.reason || "Error occurred"); }
  };

  const transferLand = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
      const tx = await contract.transferOwnership(transfer.id, transfer.newOwner);
      await tx.wait();
      alert("Transfer Successful!");
    } catch (err) { alert(err.reason || "Error occurred"); }
  };

  const searchLand = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
      const data = await contract.getLand(searchId);
      const history = await contract.getHistory(searchId);
      setResult({ ...data, history });
    } catch (err) { alert("Land not found"); }
  };

  return (
    <div style={{ padding: '30px', maxWidth: '800px', margin: 'auto', fontFamily: 'Arial' }}>
      <h1>🌍 Land Registry System</h1>
      <div style={{ background: '#eee', padding: '10px', marginBottom: '20px' }}>
        <strong>Status:</strong> {account ? `Connected: ${account}` : "Not Connected"} <br/>
        <strong>Role:</strong> {isAdmin ? "ADMIN" : "USER"}
      </div>

      {isAdmin && (
        <section style={{ border: '1px solid #4CAF50', padding: '20px', marginBottom: '20px' }}>
          <h3>Step 1: Register Land (Admin Only)</h3>
          <input placeholder="ID" onChange={e => setForm({...form, id: e.target.value})} />
          <input placeholder="Owner Address" onChange={e => setForm({...form, owner: e.target.value})} />
          <input placeholder="Location" onChange={e => setForm({...form, loc: e.target.value})} />
          <input type="file" onChange={e => setForm({...form, file: e.target.files[0]})} />
          <button onClick={registerLand}>Submit to Blockchain</button>
        </section>
      )}

      <section style={{ border: '1px solid #2196F3', padding: '20px', marginBottom: '20px' }}>
        <h3>Step 2: Transfer Ownership (Owners Only)</h3>
        <input placeholder="Land ID" onChange={e => setTransfer({...transfer, id: e.target.value})} />
        <input placeholder="New Owner Address" onChange={e => setTransfer({...transfer, newOwner: e.target.value})} />
        <button onClick={transferLand}>Transfer</button>
      </section>

      <section style={{ border: '1px solid #333', padding: '20px' }}>
        <h3>Step 3: Verify & Search</h3>
        <input placeholder="Land ID" onChange={e => setSearchId(e.target.value)} />
        <button onClick={searchLand}>Search</button>
        {result && (
          <div style={{ marginTop: '20px', padding: '10px', background: '#f9f9f9' }}>
            <p><strong>Owner:</strong> {result[1]}</p>
            <p><strong>Location:</strong> {result[2]}</p>
            <p><strong>Deed:</strong> <a href={`https://gateway.pinata.cloud/ipfs/${result[3]}`} target="_blank" rel="noreferrer">Open Document</a></p>
            <p><strong>History:</strong> {result.history.join(" -> ")}</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;