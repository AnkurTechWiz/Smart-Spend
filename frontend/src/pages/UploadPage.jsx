import React, { useState, useRef } from "react";
import { uploadService } from "../services/api";
import { useExpenses } from "../context/ExpenseContext";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const UploadPage = () => {
  const { uploadReceipt } = useExpenses();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      if (!selected.type.startsWith("image/")) {
        setError("Please upload a valid image file.");
        return;
      }
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
      setError("");
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const savedExpense = await uploadReceipt(file);
      setResult(savedExpense);
      // Optional: automatically redirect after 2s
      // setTimeout(() => navigate("/expenses"), 2000);
    } catch (err) {
      setError("Failed to extract data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-white tracking-tight">Scanner</h1>
        <p className="text-slate-muted mt-1 text-sm">Upload your receipt and let AI extract the details.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Section */}
        <div className="glass-panel p-6 flex flex-col items-center justify-center min-h-[400px]">
          {!preview ? (
            <div 
              className="w-full h-full border-2 border-dashed border-white/20 rounded-2xl flex flex-col items-center justify-center p-8 text-center cursor-pointer hover:border-aurora-purple/50 hover:bg-white/5 transition-all group"
              onClick={() => fileInputRef.current.click()}
            >
              <div className="w-16 h-16 rounded-full bg-aurora-purple/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-aurora-purple/20 transition-all">
                <svg className="w-8 h-8 text-aurora-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h3 className="text-white font-display font-medium text-lg mb-1">Click to upload</h3>
              <p className="text-slate-muted text-sm max-w-[200px]">Supports JPG, PNG, and HEIC up to 5MB</p>
            </div>
          ) : (
            <div className="w-full flex-1 flex flex-col items-center relative group">
              <div className="w-full h-[300px] rounded-xl overflow-hidden relative border border-white/10 shadow-lg mb-4">
                <img src={preview} alt="Receipt preview" className="w-full h-full object-contain bg-black/20 backdrop-blur-md" />
                {loading && (
                  <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex flex-col items-center justify-center">
                    <div className="relative">
                      <div className="w-16 h-16 border-4 border-aurora-blue/20 rounded-full border-t-aurora-blue animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-6 h-6 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                        </svg>
                      </div>
                    </div>
                    <span className="text-white font-medium mt-4 animate-pulse">Running OCR...</span>
                  </div>
                )}
                {/* Scanner laser effect */}
                {loading && (
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-aurora-pink shadow-[0_0_15px_rgba(255,93,143,1)] animate-[scan_2s_ease-in-out_infinite_alternate]"></div>
                )}
              </div>
              <div className="flex gap-3 w-full">
                <Button variant="secondary" fullWidth onClick={() => { setFile(null); setPreview(null); setResult(null); }}>
                  Clear
                </Button>
                <Button variant="primary" fullWidth onClick={handleUpload} loading={loading}>
                  Extract Data
                </Button>
              </div>
            </div>
          )}
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
          />
        </div>

        {/* Results Section */}
        <div className="glass-panel p-6 flex flex-col h-full bg-gradient-to-b from-white/5 to-transparent">
          <h2 className="text-xl font-display font-medium text-white mb-4">Extracted Data</h2>
          
          {error && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm animate-fade-in">
              {error}
            </div>
          )}

          {!result && !error ? (
             <div className="flex-1 flex flex-col items-center justify-center text-slate-muted opacity-50">
               <svg className="w-12 h-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
               </svg>
               <p className="text-sm">Data will appear here</p>
             </div>
          ) : result ? (
             <div className="flex-1 space-y-4 overflow-y-auto pr-2 animate-fade-up">
               {/* Duplicate Alert */}
               {result.duplicate_warning && result.duplicate_warning.is_duplicate && (
                 <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 relative overflow-hidden">
                   <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
                   <div className="flex items-start gap-3">
                     <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                     </svg>
                     <div>
                       <p className="font-semibold text-sm text-amber-400">Potential Duplicate Detected ({result.duplicate_warning.confidence}%)</p>
                       <p className="text-xs text-amber-300/80 mt-1">{result.duplicate_warning.reason}</p>
                       <button onClick={() => navigate('/expenses')} className="text-xs font-medium underline mt-2 text-amber-200 hover:text-amber-100">
                         View Similar Expense
                       </button>
                     </div>
                   </div>
                 </div>
               )}

               <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                 <p className="text-xs text-slate-muted uppercase tracking-wider font-semibold mb-1">Vendor</p>
                 <p className="text-lg font-medium text-white">{result.vendor}</p>
               </div>
               <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                   <p className="text-xs text-slate-muted uppercase tracking-wider font-semibold mb-1">Date</p>
                   <p className="text-sm font-medium text-white">{result.date || "N/A"}</p>
                 </div>
                 <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                   <p className="text-xs text-slate-muted uppercase tracking-wider font-semibold mb-1">Total</p>
                   <p className="text-lg font-mono font-bold text-aurora-teal">₹{result.amount}</p>
                 </div>
               </div>

               {/* GST Breakdown Card */}
               {result.gst_breakdown && result.gst_breakdown.total_gst != null && (
                 <div className="p-4 rounded-xl bg-aurora-purple/10 border border-aurora-purple/20">
                   <div className="flex items-center justify-between mb-3">
                     <h3 className="text-sm font-medium text-white flex items-center gap-2">
                       <svg className="w-4 h-4 text-aurora-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
                       </svg>
                       India GST Breakdown
                     </h3>
                     {result.gst_breakdown.gst_type && (
                       <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-aurora-purple/30 text-aurora-pink">
                         {result.gst_breakdown.gst_type}
                       </span>
                     )}
                   </div>
                   
                   {result.gst_breakdown.gstin && (
                     <div className="mb-3 p-2 bg-black/20 rounded text-xs text-slate-300 font-mono flex items-center justify-between border border-white/5">
                       <span>GSTIN:</span>
                       <span className="text-white">{result.gst_breakdown.gstin}</span>
                     </div>
                   )}

                   <div className="space-y-2 text-sm">
                     {result.gst_breakdown.cgst != null && (
                       <div className="flex justify-between text-slate-300">
                         <span>CGST</span><span className="font-mono">₹{result.gst_breakdown.cgst}</span>
                       </div>
                     )}
                     {result.gst_breakdown.sgst != null && (
                       <div className="flex justify-between text-slate-300">
                         <span>SGST</span><span className="font-mono">₹{result.gst_breakdown.sgst}</span>
                       </div>
                     )}
                     {result.gst_breakdown.igst != null && (
                       <div className="flex justify-between text-slate-300">
                         <span>IGST</span><span className="font-mono">₹{result.gst_breakdown.igst}</span>
                       </div>
                     )}
                     {result.gst_breakdown.cess != null && (
                       <div className="flex justify-between text-slate-300">
                         <span>Cess</span><span className="font-mono">₹{result.gst_breakdown.cess}</span>
                       </div>
                     )}
                     <div className="pt-2 mt-2 border-t border-aurora-purple/20 flex justify-between font-medium text-white">
                       <span>Total Tax</span>
                       <span className="text-aurora-pink font-mono">₹{result.gst_breakdown.total_gst}</span>
                     </div>
                   </div>
                 </div>
               )}
               
               {result.items && result.items.length > 0 && (
                 <div className="mt-6">
                   <h3 className="text-sm font-medium text-white mb-2">Line Items</h3>
                   <div className="space-y-2">
                     {result.items.map((item, i) => (
                       <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5 text-sm">
                         <span className="text-white">{item.description}</span>
                         <span className="text-aurora-blue font-mono font-medium">₹{item.price}</span>
                       </div>
                     ))}
                   </div>
                 </div>
               )}

               <Button fullWidth className="mt-4" onClick={() => navigate("/expenses")} icon={
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                   <polyline points="20 6 9 17 4 12" />
                 </svg>
               }>
                 View in Expenses
               </Button>
             </div>
          ) : null}
        </div>
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  );
};

export default UploadPage;
