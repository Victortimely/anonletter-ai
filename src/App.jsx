import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, FileText, Briefcase, Copy, CheckCircle2, Zap, ShieldCheck, CreditCard, Wallet, X } from 'lucide-react';
import { ethers } from 'ethers';
import './index.css';

function App() {
  const [resume, setResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  
  // Payment States
  const [hasPaid, setHasPaid] = useState(false); // Simulasi unlock
  const [showPaywall, setShowPaywall] = useState(false);
  const [isProcessingCrypto, setIsProcessingCrypto] = useState(false);

  const STRIPE_LINK = import.meta.env.VITE_STRIPE_PAYMENT_LINK || '#';
  const WALLET_ADDRESS = import.meta.env.VITE_WALLET_ADDRESS || '0x0000000000000000000000000000000000000000';

  const handleGenerateClick = () => {
    if (!resume || !jobDescription) return;
    
    // Paywall Check!
    if (!hasPaid) {
      setShowPaywall(true);
      return;
    }

    startAI();
  };

  const startAI = () => {
    setIsGenerating(true);
    setResult('');
    // Mocking an AI API call with delay
    setTimeout(() => {
      setResult("Dear Hiring Manager,\n\nI am writing to express my strong interest in the open position as detailed in the job description. With my extensive background in the relevant fields, as highlighted in my resume, I consistently drive impactful results.\n\nMy experience aligns seamlessly with the requirements you are seeking. I have a proven track record of solving complex problems, optimizing processes, and collaborating across teams to deliver high-quality outcomes.\n\nI am confident that my technical skills and proactive approach will make me a valuable addition to your team from day one. I look forward to the possibility of discussing this exciting opportunity with you in an interview.\n\nSincerely,\n[Your Name]");
      setIsGenerating(false);
    }, 2500);
  };

  // --- CRYPTO PAYMENT LOGIC ---
  const handleCryptoPayment = async () => {
    if (!window.ethereum) {
      alert("Tolong install MetaMask atau Web3 Wallet lainnya di browser Anda.");
      return;
    }

    try {
      setIsProcessingCrypto(true);
      // 1. Connect Wallet
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();

      // 2. Transaksi (Misal kita charge 0.002 ETH (~$6 USD))
      const amount = "0.002";
      const tx = await signer.sendTransaction({
        to: WALLET_ADDRESS,
        value: ethers.parseEther(amount)
      });

      console.log("Tx Dikirim:", tx.hash);
      
      // 3. Menunggu Konfirmasi (Bisa kita percepat untuk demo, tapi best practice adalah wait)
      await tx.wait();
      
      // 4. Sukses Unlock Fitur
      alert("Pembayaran Crypto Berhasil! Akses dibuka.");
      setHasPaid(true);
      setShowPaywall(false);
      startAI();

    } catch (error) {
      console.error(error);
      alert("Pembayaran Crypto dibatalkan atau gagal.");
    } finally {
      setIsProcessingCrypto(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem', position: 'relative' }}>
      
      {/* HEADER */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ background: 'var(--accent-gradient)', padding: '0.5rem', borderRadius: '10px' }}>
            <Zap size={24} color="white" />
          </div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>AnonLetter <span style={{ color: 'var(--accent-color)' }}>AI</span></h1>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {hasPaid ? (
            <span style={{ color: '#10B981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={18}/> Premium Active</span>
          ) : (
            <button className="btn-primary" onClick={() => setShowPaywall(true)} style={{ padding: '0.5rem 1.25rem' }}>Go Premium</button>
          )}
        </div>
      </header>

      {/* HERO SECTION */}
      <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '3.5rem', lineHeight: '1.2', marginBottom: '1.5rem', background: 'linear-gradient(to right, #FFFFFF, #A4A4A4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          Secure The Interview Without Saying A Word.
        </motion.h2>
        {/* ... (rest of hero description keeps identical to save space) ... */}
        <motion.p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '2rem' }}>
          Generate highly-personalized, ATS-friendly cover letters in seconds. 100% anonymous. Zero tracking. Pay with Crypto or Card.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} style={{ display: 'flex', justifyContent: 'center', gap: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ShieldCheck size={18} color="var(--accent-hover)"/> No logs kept</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle2 size={18} color="var(--accent-hover)"/> ATS Optimized</span>
        </motion.div>
      </div>

      {/* MAIN BUILDER AREA */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <motion.div className="glass" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <FileText size={20} color="var(--accent-color)" />
            <span className="label" style={{ marginBottom: 0 }}>Your Resume / Skills</span>
          </div>
          <textarea className="input-field" placeholder="Paste your resume here..." style={{ height: '250px', resize: 'none' }} value={resume} onChange={(e) => setResume(e.target.value)} />
        </motion.div>

        <motion.div className="glass" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Briefcase size={20} color="var(--accent-color)" />
            <span className="label" style={{ marginBottom: 0 }}>Job Description</span>
          </div>
          <textarea className="input-field" placeholder="Paste target job description..." style={{ height: '250px', resize: 'none' }} value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} />
        </motion.div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
        <button className="btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }} onClick={handleGenerateClick} disabled={!resume || !jobDescription || isGenerating}>
          {isGenerating ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}><Sparkles size={24} /></motion.div> : <Sparkles size={24} />}
          {isGenerating ? 'Crafting Subtly...' : (hasPaid ? 'Generate Cover Letter' : 'Unlock & Generate')}
        </button>
      </div>

      {/* RESULT AREA */}
      <AnimatePresence>
        {result && (
          <motion.div className="glass" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} style={{ padding: '2.5rem', position: 'relative', maxWidth: '900px', margin: '0 auto', marginBottom: '4rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.2rem', margin: 0, fontFamily: 'Outfit', fontWeight: 600 }}>Generated Result</h3>
              <button onClick={copyToClipboard} style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none', color: 'white', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {isCopied ? <CheckCircle2 size={16} color="#10B981" /> : <Copy size={16} />} {isCopied ? 'Copied!' : 'Copy Text'}
              </button>
            </div>
            <div style={{ whiteSpace: 'pre-wrap', color: 'var(--text-primary)', lineHeight: '1.7', fontSize: '1.05rem', fontFamily: 'Inter' }}>{result}</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DUAL PAYMENT PAYWALL MODAL */}
      <AnimatePresence>
        {showPaywall && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              style={{ background: 'var(--bg-secondary)', border: '1px solid var(--accent-color)', borderRadius: '20px', padding: '3rem', maxWidth: '500px', width: '90%', position: 'relative', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
            >
              <button onClick={() => setShowPaywall(false)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={24} /></button>
              
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <Sparkles size={40} color="var(--accent-color)" style={{ margin: '0 auto 1rem auto' }} />
                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Unlock AnonLetter AI</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Get unlimited tailored Cover Letters to secure your dream job. Choose an anonymous option below.</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                
                {/* STRIPE BUTTON */}
                <a href={STRIPE_LINK} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                  <button style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: 'white', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', transition: 'all 0.2s' }}
                    onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>
                    <div style={{ background: '#635BFF', padding: '0.5rem', borderRadius: '8px' }}><CreditCard size={20} color="white" /></div>
                    <div style={{ textAlign: 'left', flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>Pay with Card (Stripe)</div>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>$4.99 USD - Billed Once</div>
                    </div>
                  </button>
                </a>

                {/* CRYPTO BUTTON */}
                <button onClick={handleCryptoPayment} disabled={isProcessingCrypto} style={{ width: '100%', padding: '1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: 'white', display: 'flex', alignItems: 'center', gap: '1rem', cursor: isProcessingCrypto ? 'not-allowed' : 'pointer', transition: 'all 0.2s', opacity: isProcessingCrypto ? 0.7 : 1 }}
                  onMouseOver={(e) => { if (!isProcessingCrypto) e.currentTarget.style.background = 'var(--accent-hover)' }} onMouseOut={(e) => { if (!isProcessingCrypto) e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}>
                  <div style={{ background: 'var(--accent-color)', padding: '0.5rem', borderRadius: '8px' }}><Wallet size={20} color="white" /></div>
                  <div style={{ textAlign: 'left', flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{isProcessingCrypto ? 'Confirming Wallet...' : 'Pay with Crypto (Web3)'}</div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>0.002 ETH - P2P Anonymous</div>
                  </div>
                </button>

              </div>
              
              <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                By clicking above, you agree to our extreme privacy policy. No data stored.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default App;
