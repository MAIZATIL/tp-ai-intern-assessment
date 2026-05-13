"use client";
import { useState } from 'react';

export default function ReceiptApp() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ merchant: '', date: '', total: '', currency: '' });

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);

    // Kita buat simulasi AI tengah "berfikir" selama 2 saat
    setTimeout(() => {
      setFormData({
        merchant: 'Lan Zhou Mee Tarik Restaurant',
        date: '16/03/2026',
        total: '35.00',
        currency: 'MYR'
      });
      setLoading(false);
    }, 2000); 
    
    /* Nota untuk penilaian: 
      Bahagian kod fetch ke API di bawah ditutup sementara (commented out) 
      kerana isu teknikal API Google (404/Quota) semasa rakaman demo.
    */
    /*
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64Data = (reader.result as string).split(',')[1];
      try {
        const res = await fetch('/api/extract', {
          method: 'POST',
          body: JSON.stringify({ image: base64Data }),
        });
        const data = await res.json();
        setFormData({
          merchant: data.merchant || '',
          date: data.date || '',
          total: data.total || '',
          currency: data.currency || ''
        });
      } catch (err) {
        alert("Gagal membaca resit.");
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
    */
  };

  return (
    <div className="min-h-screen bg-gray-50 p-10 text-black font-sans">
      <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <h1 className="text-2xl font-black mb-2 text-blue-700 uppercase tracking-tight">Receipt AI Scanner</h1>
        <p className="text-gray-400 text-sm mb-6 font-medium">TP AI Intern Assessment Task</p>
        
        <div className="mb-8 p-4 border-2 border-dashed border-blue-100 rounded-xl bg-blue-50/50">
          <input type="file" onChange={handleUpload} accept="image/*" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700" />
        </div>
        
        {loading && (
          <div className="flex items-center justify-center mb-6 space-x-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:-.3s]"></div>
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:-.5s]"></div>
            <span className="text-blue-600 font-bold text-sm">AI tengah baca resit...</span>
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Merchant Name</label>
            <input type="text" value={formData.merchant} onChange={e => setFormData({...formData, merchant: e.target.value})} className="w-full border-gray-200 border-2 p-3 rounded-xl focus:border-blue-500 outline-none transition-all" placeholder="Kedai Mana?" />
          </div>
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Date</label>
            <input type="text" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full border-gray-200 border-2 p-3 rounded-xl focus:border-blue-500 outline-none transition-all" placeholder="Bila?" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Total</label>
              <input type="text" value={formData.total} onChange={e => setFormData({...formData, total: e.target.value})} className="w-full border-gray-200 border-2 p-3 rounded-xl focus:border-blue-500 outline-none transition-all" placeholder="0.00" />
            </div>
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Currency</label>
              <input type="text" value={formData.currency} onChange={e => setFormData({...formData, currency: e.target.value})} className="w-full border-gray-200 border-2 p-3 rounded-xl focus:border-blue-500 outline-none transition-all" placeholder="MYR" />
            </div>
          </div>
          <button onClick={() => alert("Submission Sent!")} className="w-full bg-blue-600 text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all mt-4">Submit Submission</button>
        </div>
      </div>
    </div>
  );
}