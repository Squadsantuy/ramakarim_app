import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import { Student, PrayerTimes } from './types';
import { MATERI_KELAS_BAWAH, MATERI_KELAS_ATAS, QUIZ_KELAS_BAWAH, QUIZ_KELAS_ATAS, JUZ_LIST, SURAH_LIST } from './constants';
import { Navigation } from './components/Navigation';
import { Clock, MapPin, ChevronLeft, Save, Star, CheckCircle, Lock, PlayCircle, Trophy, BookOpen, LogIn, User, Key } from 'lucide-react';

// --- HELPER COMPONENTS ---

const Header = ({ student, date }: { student: Student | null, date: Date }) => {
  const hijriDate = new Intl.DateTimeFormat('id-ID-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  const dayName = date.toLocaleDateString('id-ID', { weekday: 'long' });
  const fullDate = date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  
  return (
    <header className="bg-gradient-to-r from-primary-dark to-primary text-white p-4 shadow-lg sticky top-0 z-40">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold font-serif tracking-wide">Ramadhan Karim</h1>
          <p className="text-xs text-primary-light opacity-90">Bisma Management System</p>
        </div>
        <div className="text-right">
          <p className="font-bold text-lg">{student ? student.name : 'Tamu'}</p>
          <div className="flex flex-col text-xs opacity-90">
             <span className="font-semibold text-yellow-100">{dayName}</span>
             <span>{fullDate}</span>
          </div>
          <p className="text-[10px] text-yellow-300 font-serif mt-1">{hijriDate}</p>
        </div>
      </div>
    </header>
  );
};

const LoginModal = ({ isOpen, onLogin, loading }: { isOpen: boolean, onLogin: (nisn: string) => void, loading: boolean }) => {
  const [nisnInput, setNisnInput] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nisnInput.trim()) {
      setError('Mohon isi NISN/NIS Anda');
      return;
    }
    setError('');
    onLogin(nisnInput.trim());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100">
        <div className="bg-emerald-600 p-6 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white opacity-10"></div>
          <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full bg-white opacity-10"></div>
          <LogIn className="mx-auto mb-3" size={48} />
          <h2 className="text-2xl font-bold font-serif">Selamat Datang</h2>
          <p className="text-emerald-100 text-sm">Silakan login untuk mengisi Jurnal Ramadhan</p>
        </div>
        
        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">NISN / NIS</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <User size={20} />
                </div>
                <input 
                  type="text" 
                  value={nisnInput}
                  onChange={(e) => setNisnInput(e.target.value)}
                  placeholder="Masukkan Nomor Induk Siswa"
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring focus:ring-emerald-200 transition-all outline-none font-medium text-gray-700 placeholder:font-normal"
                />
              </div>
              {error && <p className="text-red-500 text-sm mt-2 flex items-center gap-1"><Key size={14}/> {error}</p>}
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Memproses...
                </>
              ) : (
                'Masuk Sekarang'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-gray-400">
              Pastikan NISN sesuai dengan data Bisma.<br/>
              Jika belum punya akun, hubungi Guru.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const PrayerWidget = ({ times, locationName }: { times: PrayerTimes | null, locationName: string }) => {
  if (!times) return <div className="p-4 text-center text-gray-500 animate-pulse">Memuat jadwal sholat...</div>;
  
  const schedule = [
    { name: 'Subuh', time: times.Fajr },
    { name: 'Dzuhur', time: times.Dhuhr },
    { name: 'Ashar', time: times.Asr },
    { name: 'Maghrib', time: times.Maghrib },
    { name: 'Isya', time: times.Isha },
  ];

  return (
    <div className="bg-white shadow-md border-b border-gray-100 overflow-x-auto scrollbar-hide">
      <div className="max-w-4xl mx-auto flex justify-between min-w-max p-2 md:p-4 gap-2">
         <div className="flex flex-col items-center justify-center bg-green-50 px-3 py-1 rounded-lg border border-green-100 min-w-[70px]">
            <span className="text-xs text-green-600 font-bold">Imsak</span>
            <span className="font-mono font-bold text-gray-700">{times.Imsak.split(' ')[0]}</span>
         </div>
         {schedule.map((s, idx) => (
           <div key={idx} className="flex flex-col items-center justify-center px-3 py-1 rounded-lg hover:bg-gray-50 min-w-[70px]">
             <span className="text-xs text-gray-500 font-bold uppercase">{s.name}</span>
             <span className="font-mono font-bold text-primary-dark">{s.time.split(' ')[0]}</span>
           </div>
         ))}
         <div className="flex flex-col items-center justify-center ml-2 pl-2 border-l">
            <MapPin size={16} className="text-red-500 mb-1" />
            <span className="text-[10px] text-gray-500 font-bold truncate max-w-[60px]">{locationName}</span>
         </div>
      </div>
    </div>
  );
};

const StatsCard = ({ points, times }: { points: number, times: PrayerTimes | null }) => {
  const [timeLeft, setTimeLeft] = useState('');
  const [nextEvent, setNextEvent] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      
      if (times) {
        // Parse Maghrib Time safely (handle formats like "18:05 (WIB)")
        const maghribRaw = times.Maghrib.replace(/\s*\(.*?\)\s*/g, ''); 
        const maghribParts = maghribRaw.split(':');
        
        const maghribDate = new Date();
        maghribDate.setHours(parseInt(maghribParts[0]), parseInt(maghribParts[1]), 0);
        
        if (now < maghribDate) {
           const diff = maghribDate.getTime() - now.getTime();
           const hours = Math.floor(diff / (1000 * 60 * 60));
           const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
           const seconds = Math.floor((diff % (1000 * 60)) / 1000);
           setNextEvent('Menuju Berbuka');
           setTimeLeft(`${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
        } else {
           // Jika sudah lewat maghrib tapi belum tengah malam
           setNextEvent('Selamat Berbuka');
           setTimeLeft(now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }));
        }
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [times]);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white opacity-10"></div>
        <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full bg-white opacity-10"></div>
        
        <div className="grid grid-cols-2 gap-4 relative z-10">
          <div>
            <p className="text-indigo-200 text-sm font-bold uppercase tracking-wider mb-1">Total Poin</p>
            <div className="flex items-center gap-2">
              <Star className="text-yellow-400 fill-yellow-400" size={28} />
              <span className="text-4xl font-extrabold">{points}</span>
            </div>
            <p className="text-xs text-indigo-200 mt-2">Terus tingkatkan ibadahmu!</p>
          </div>
          <div className="text-right">
             <div className="flex flex-col items-end">
                <Clock className="text-purple-200 mb-1" size={20} />
                <p className="text-3xl font-mono font-bold">{currentTime.toLocaleTimeString('id-ID', {hour: '2-digit', minute:'2-digit'})}</p>
                <div className="mt-2 bg-black/20 px-3 py-1 rounded-full inline-block">
                  <span className="text-xs font-bold text-yellow-300 mr-2">{nextEvent}</span>
                  <span className="font-mono text-sm">{timeLeft}</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN CONTENT COMPONENTS ---

const JournalForm = ({ studentId, onComplete, onBack }: { studentId: number, onComplete: () => void, onBack: () => void }) => {
  const [formData, setFormData] = useState({
    fastingStatus: 'Penuh',
    sahur: true,
    iftar: true,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Upsert Journal
      const date = new Date().toISOString().split('T')[0];
      
      // Check existing
      const { data: existing } = await supabase.from('ramadhan_journals')
        .select('id, points_earned')
        .eq('student_id', studentId)
        .eq('date', date)
        .single();

      let pointsToAdd = 3;
      if (existing) pointsToAdd = 0; // Already claimed daily journal points

      const payload = {
         student_id: studentId,
         date: date,
         fasting_status: formData.fastingStatus,
         sahur: formData.sahur,
         iftar: formData.iftar,
         points_earned: (existing?.points_earned || 0) + pointsToAdd
      };

      const { error } = await supabase.from('ramadhan_journals').upsert(payload, { onConflict: 'student_id, date' });
      if (error) throw error;

      if (pointsToAdd > 0) {
        // Safe update for points
        await supabase.rpc('increment_points', { row_id: studentId, amount: pointsToAdd }).catch(async () => {
           // Fallback if rpc doesn't exist (manual update)
           const { data: s } = await supabase.from('students').select('points').eq('id', studentId).single();
           if(s) await supabase.from('students').update({ points: s.points + pointsToAdd }).eq('id', studentId);
        });
      }

      alert(`Data tersimpan! ${pointsToAdd > 0 ? `+${pointsToAdd} Poin` : 'Data diperbarui.'}`);
      onComplete();
    } catch (err: any) {
      console.error(err);
      alert("Gagal menyimpan: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <button onClick={onBack} className="flex items-center text-gray-600 mb-4 font-bold"><ChevronLeft /> Kembali</button>
      <div className="bg-white rounded-2xl shadow-lg p-6 border-b-4 border-emerald-600">
        <h2 className="text-2xl font-bold text-emerald-800 mb-6 flex items-center gap-2">
          <BookOpen className="text-emerald-500" /> Input Jurnal Puasa
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-xl">
             <label className="block text-sm font-bold text-gray-700 mb-2">Info Waktu</label>
             <input type="text" disabled value={new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} className="w-full bg-gray-200 text-gray-500 rounded p-2" />
          </div>

          <div>
            <label className="block text-lg font-bold text-gray-800 mb-3">Status Puasa Hari Ini</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {['Penuh', 'Setengah Hari', 'Tidak Puasa'].map((status) => (
                <label key={status} className={`flex items-center justify-center p-3 rounded-xl border-2 cursor-pointer transition-all ${formData.fastingStatus === status ? 'border-emerald-500 bg-emerald-50 text-emerald-700 font-bold' : 'border-gray-200 text-gray-500'}`}>
                  <input 
                    type="radio" 
                    name="fastingStatus" 
                    value={status} 
                    checked={formData.fastingStatus === status} 
                    onChange={(e) => setFormData({...formData, fastingStatus: e.target.value})}
                    className="hidden" 
                  />
                  {status}
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border-2 border-orange-100 bg-orange-50">
              <label className="block font-bold text-orange-800 mb-2">Makan Sahur?</label>
              <div className="flex gap-4">
                 <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="sahur" checked={formData.sahur === true} onChange={() => setFormData({...formData, sahur: true})} className="accent-orange-500 w-5 h-5" /> Ya
                 </label>
                 <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="sahur" checked={formData.sahur === false} onChange={() => setFormData({...formData, sahur: false})} className="accent-orange-500 w-5 h-5" /> Tidak
                 </label>
              </div>
            </div>
            <div className="p-4 rounded-xl border-2 border-purple-100 bg-purple-50">
              <label className="block font-bold text-purple-800 mb-2">Sudah Berbuka?</label>
              <div className="flex gap-4">
                 <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="iftar" checked={formData.iftar === true} onChange={() => setFormData({...formData, iftar: true})} className="accent-purple-500 w-5 h-5" /> Ya
                 </label>
                 <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="iftar" checked={formData.iftar === false} onChange={() => setFormData({...formData, iftar: false})} className="accent-purple-500 w-5 h-5" /> Belum
                 </label>
              </div>
            </div>
          </div>

          <button disabled={loading} type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-200 active:scale-95 transition-transform flex items-center justify-center gap-2">
            {loading ? 'Menyimpan...' : <><Save /> Simpan & Dapat Poin (+3)</>}
          </button>
        </form>
      </div>
    </div>
  );
};

const SholatForm = ({ studentId, onComplete, onBack }: { studentId: number, onComplete: () => void, onBack: () => void }) => {
  const [prayers, setPrayers] = useState({
    fardu: { subuh: false, dhuhur: false, ashar: false, maghrib: false, isya: false },
    sunnah: { tarawih: false, witir: false, dhuha: false, tahajud: false }
  });
  const [tadarus, setTadarus] = useState({ juz: 'Juz 1', surat: 'Al-Fatihah', ayat: '' });
  const [infaq, setInfaq] = useState(0);
  const [loading, setLoading] = useState(false);

  const togglePrayer = (type: 'fardu' | 'sunnah', name: string) => {
    setPrayers(prev => ({
      ...prev,
      [type]: { ...prev[type as keyof typeof prev], [name]: !(prev[type as keyof typeof prev] as any)[name] }
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const date = new Date().toISOString().split('T')[0];
      
      // Get existing to preserve journal info
      const { data: existing } = await supabase.from('ramadhan_journals')
        .select('*')
        .eq('student_id', studentId)
        .eq('date', date)
        .single();
      
      const pointsToAdd = 2;

      const payload = {
        student_id: studentId,
        date: date,
        prayers_fardu: prayers.fardu,
        prayers_sunnah: prayers.sunnah,
        tadarus_data: tadarus,
        infaq_amount: infaq,
        points_earned: (existing?.points_earned || 0) + pointsToAdd
      };

      const { error } = await supabase.from('ramadhan_journals').upsert(payload, { onConflict: 'student_id, date' });
      if (error) throw error;

      await supabase.rpc('increment_points', { row_id: studentId, amount: pointsToAdd }).catch(async () => {
         const { data: s } = await supabase.from('students').select('points').eq('id', studentId).single();
         if(s) await supabase.from('students').update({ points: s.points + pointsToAdd }).eq('id', studentId);
      });

      alert(`Laporan Ibadah tersimpan! +${pointsToAdd} Poin`);
      onComplete();
    } catch(err: any) {
      alert("Gagal menyimpan: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 pb-20">
      <button onClick={onBack} className="flex items-center text-gray-600 mb-4 font-bold"><ChevronLeft /> Kembali</button>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Fardu */}
        <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-indigo-500">
          <h3 className="font-bold text-lg text-indigo-800 mb-4">Sholat Fardu (Wajib)</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {Object.keys(prayers.fardu).map(k => (
              <button 
                key={k} 
                type="button"
                onClick={() => togglePrayer('fardu', k)}
                className={`p-2 rounded-lg border-2 capitalize transition-all ${prayers.fardu[k as keyof typeof prayers.fardu] ? 'bg-indigo-500 text-white border-indigo-600' : 'bg-white text-gray-500 border-gray-200'}`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        {/* Sunnah */}
        <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-purple-500">
          <h3 className="font-bold text-lg text-purple-800 mb-4">Sholat Sunnah</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.keys(prayers.sunnah).map(k => (
              <button 
                key={k} 
                type="button"
                onClick={() => togglePrayer('sunnah', k)}
                className={`p-2 rounded-lg border-2 capitalize transition-all ${prayers.sunnah[k as keyof typeof prayers.sunnah] ? 'bg-purple-500 text-white border-purple-600' : 'bg-white text-gray-500 border-gray-200'}`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        {/* Ibadah Lainnya */}
        <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-amber-500">
          <h3 className="font-bold text-lg text-amber-800 mb-4">Ibadah Lainnya</h3>
          
          <div className="mb-4">
             <label className="block font-bold text-sm text-gray-600 mb-2">Tadarus Al-Qur'an</label>
             <div className="grid grid-cols-3 gap-2 mb-2">
                <select className="p-2 border rounded" value={tadarus.juz} onChange={e => setTadarus({...tadarus, juz: e.target.value})}>
                  {JUZ_LIST.map(j => <option key={j} value={j}>{j}</option>)}
                </select>
                <select className="p-2 border rounded col-span-2" value={tadarus.surat} onChange={e => setTadarus({...tadarus, surat: e.target.value})}>
                  {SURAH_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
             </div>
             <input 
               type="text" 
               placeholder="Ayat (misal: 1-10)" 
               className="w-full p-2 border rounded font-arabic text-right"
               value={tadarus.ayat}
               onChange={e => setTadarus({...tadarus, ayat: e.target.value})}
             />
          </div>

          <div>
             <label className="block font-bold text-sm text-gray-600 mb-2">Infaq / Sedekah (Rp)</label>
             <input 
               type="number" 
               min="0"
               placeholder="0"
               className="w-full p-2 border rounded"
               value={infaq || ''}
               onChange={e => setInfaq(parseInt(e.target.value) || 0)}
             />
          </div>
        </div>

        <button disabled={loading} type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2">
           {loading ? 'Menyimpan...' : <><CheckCircle /> Lapor Ibadah (+2 Poin)</>}
        </button>
      </form>
    </div>
  );
};

const QuranFrame = ({ onBack }: { onBack: () => void }) => (
  <div className="h-screen flex flex-col bg-white">
     <div className="p-4 bg-teal-600 text-white flex items-center shadow-md shrink-0">
        <button onClick={onBack} className="mr-4"><ChevronLeft /></button>
        <h2 className="font-bold text-lg">Al-Qur'an Digital</h2>
     </div>
     <div className="flex-1 w-full bg-gray-100">
       <iframe 
         src="https://quranweb.id/" 
         title="Quran Web"
         className="w-full h-full border-0"
         sandbox="allow-scripts allow-same-origin allow-popups"
       />
     </div>
  </div>
);

const MateriBelajar = ({ onBack, level }: { onBack: () => void, level: 'bawah' | 'atas' }) => {
  const [activeTab, setActiveTab] = useState(0);
  const data = level === 'bawah' ? MATERI_KELAS_BAWAH : MATERI_KELAS_ATAS;

  return (
    <div className="max-w-4xl mx-auto p-4 pb-20">
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="flex items-center text-gray-600 font-bold"><ChevronLeft /> Kembali</button>
        <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold uppercase">
          {level === 'bawah' ? 'Kelas 1-3 SD' : 'Kelas 4-6 SD'}
        </span>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden min-h-[60vh]">
        <div className="flex overflow-x-auto bg-amber-50 border-b border-amber-100 scrollbar-hide">
          {data.map((chapter, idx) => (
            <button
              key={chapter.id}
              onClick={() => setActiveTab(idx)}
              className={`flex-shrink-0 px-6 py-4 text-sm font-bold border-b-4 transition-colors ${activeTab === idx ? 'border-amber-500 text-amber-800 bg-white' : 'border-transparent text-gray-500 hover:text-amber-600'}`}
            >
              <span className="mr-2 opacity-50">{chapter.id}.</span>
              {chapter.title}
            </button>
          ))}
        </div>
        
        <div className="p-6">
           <h2 className="text-2xl font-bold text-gray-800 mb-6 font-serif border-b pb-2">{data[activeTab].title}</h2>
           <div className="space-y-8">
              {data[activeTab].materials.map((mat, i) => (
                <div key={i} className="animate-fade-in">
                  <h3 className="font-bold text-lg text-amber-600 mb-3 flex items-center gap-2">
                    <PlayCircle size={20} /> {mat.title}
                  </h3>
                  <div className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                    {mat.content}
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

const QuizModule = ({ onBack, level, onComplete }: { onBack: () => void, level: 'bawah' | 'atas', onComplete: (score: number) => void }) => {
  const questions = level === 'bawah' ? QUIZ_KELAS_BAWAH : QUIZ_KELAS_ATAS;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setTimeout(() => {
       const isCorrect = index === questions[currentIndex].correctAnswer;
       if (isCorrect) setScore(s => s + 10);
       
       if (currentIndex < questions.length - 1) {
         setCurrentIndex(c => c + 1);
         setSelectedAnswer(null);
       } else {
         setShowResult(true);
         const finalScore = isCorrect ? score + 10 : score;
         if (finalScore >= 70) {
            onComplete(finalScore);
         }
       }
    }, 500);
  };

  if (showResult) {
    const passed = score >= 70;
    return (
      <div className="max-w-md mx-auto p-8 text-center bg-white rounded-2xl shadow-xl mt-10">
         <div className="flex justify-center mb-4">
           {passed ? <Trophy size={64} className="text-yellow-400" /> : <Lock size={64} className="text-gray-400" />}
         </div>
         <h2 className="text-3xl font-bold mb-2">{passed ? 'Selamat! 🎉' : 'Coba Lagi 💪'}</h2>
         <p className="text-gray-600 mb-6">Nilai Kamu: <span className="font-bold text-2xl text-primary">{score}</span></p>
         
         {passed && <p className="text-green-600 font-bold mb-4">+5 Poin Bonus!</p>}

         <button onClick={onBack} className="bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg w-full">
           Kembali ke Menu
         </button>
      </div>
    );
  }

  const q = questions[currentIndex];

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
         <button onClick={onBack} className="text-gray-500 font-bold"><ChevronLeft /></button>
         <div className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full font-bold text-xs">
            Soal {currentIndex + 1} / {questions.length}
         </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg border-b-4 border-rose-500 relative overflow-hidden">
         <div className="h-2 bg-gray-100 absolute top-0 left-0 w-full">
            <div className="h-full bg-rose-500 transition-all duration-300" style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}></div>
         </div>
         <h2 className="text-xl font-bold text-gray-800 mt-4 mb-8">{q.question}</h2>
         
         <div className="space-y-3">
           {q.options.map((opt, idx) => (
             <button
               key={idx}
               onClick={() => handleAnswer(idx)}
               disabled={selectedAnswer !== null}
               className={`w-full text-left p-4 rounded-xl border-2 font-semibold transition-all ${
                 selectedAnswer === idx 
                   ? 'bg-rose-500 text-white border-rose-600' 
                   : 'bg-white text-gray-700 border-gray-200 hover:bg-rose-50'
               }`}
             >
               {opt}
             </button>
           ))}
         </div>
      </div>
    </div>
  );
};

const HistoryTable = ({ studentId, onBack }: { studentId: number, onBack: () => void }) => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      const { data } = await supabase.from('ramadhan_journals')
        .select('*')
        .eq('student_id', studentId)
        .order('date', { ascending: false });
      if (data) setLogs(data);
      setLoading(false);
    };
    fetchHistory();
  }, [studentId]);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <button onClick={onBack} className="flex items-center text-gray-600 mb-4 font-bold"><ChevronLeft /> Kembali</button>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
           <h2 className="font-bold text-lg text-gray-700">Riwayat Jurnal Ramadhan</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
              <tr>
                <th className="px-6 py-3">Tanggal</th>
                <th className="px-6 py-3">Puasa</th>
                <th className="px-6 py-3">Sahur</th>
                <th className="px-6 py-3">Buka</th>
                <th className="px-6 py-3">Poin</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="p-6 text-center text-gray-500">Memuat data...</td></tr>
              ) : logs.length === 0 ? (
                <tr><td colSpan={5} className="p-6 text-center text-gray-500">Belum ada data jurnal.</td></tr>
              ) : logs.map((log, i) => (
                <tr key={i} className="bg-white border-b hover:bg-gray-50">
                   <td className="px-6 py-4">{new Date(log.date).toLocaleDateString('id-ID')}</td>
                   <td className="px-6 py-4">
                     <span className={`px-2 py-1 rounded-full text-xs font-bold ${log.fasting_status === 'Penuh' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                       {log.fasting_status}
                     </span>
                   </td>
                   <td className="px-6 py-4">{log.sahur ? '✅' : '❌'}</td>
                   <td className="px-6 py-4">{log.iftar ? '✅' : '-'}</td>
                   <td className="px-6 py-4 font-bold text-primary">+{log.points_earned}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- APP COMPONENT ---

export default function App() {
  const [view, setView] = useState('home'); 
  const [student, setStudent] = useState<Student | null>(null);
  const [prayerTimes, setPrayerTimes] = useState<PrayerTimes | null>(null);
  const [locationName, setLocationName] = useState('Pasuruan');
  const [level, setLevel] = useState<'bawah' | 'atas'>('bawah');
  const [isLoadingStudent, setIsLoadingStudent] = useState(true);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoginLoading, setIsLoginLoading] = useState(false);

  const refreshStudent = async () => {
     if(!student?.id) return;
     const { data } = await supabase.from('students').select('*').eq('id', student.id).single();
     if(data) setStudent(data);
  };

  const validateAndSetStudent = (data: any, saveSession = false) => {
    setStudent(data);
    
    if (saveSession && data.nisn) {
      localStorage.setItem('bisma_session', JSON.stringify({ nisn: data.nisn, name: data.name }));
    }

    // Tentukan Level Materi
    const studentClass = data.class_name || data.class || '';
    if (['1', '2', '3'].some((c: string) => studentClass.toString().includes(c))) {
       setLevel('bawah');
    } else {
       setLevel('atas');
    }
  };

  // Logic Login Manual via Pop Up
  const handleManualLogin = async (nisn: string) => {
    setIsLoginLoading(true);
    try {
      const { data, error } = await supabase.from('students').select('*').eq('nisn', nisn).single();
      
      if (error || !data) {
        alert("Siswa dengan NISN tersebut tidak ditemukan.");
      } else {
        validateAndSetStudent(data, true);
        setIsLoginOpen(false);
      }
    } catch (err) {
      alert("Terjadi kesalahan koneksi.");
    } finally {
      setIsLoginLoading(false);
    }
  };

  useEffect(() => {
    // 1. Get Prayer Times with Location Support
    const fetchPrayers = async (lat?: number, long?: number) => {
       try {
         const today = new Date();
         const dateStr = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
         
         let url = '';
         if (lat && long) {
            url = `https://api.aladhan.com/v1/timings/${dateStr}?latitude=${lat}&longitude=${long}&method=20`;
            setLocationName("Lokasi Anda");
         } else {
            url = `https://api.aladhan.com/v1/timingsByCity/${dateStr}?city=Pasuruan&country=Indonesia&method=20`;
         }

         const res = await fetch(url);
         const data = await res.json();
         if(data.data) setPrayerTimes(data.data.timings);
       } catch (e) {
         console.error("Prayer API Error", e);
       }
    };

    if (navigator.geolocation) {
       navigator.geolocation.getCurrentPosition(
         (position) => {
           fetchPrayers(position.coords.latitude, position.coords.longitude);
         },
         () => {
           fetchPrayers();
         }
       );
    } else {
       fetchPrayers();
    }

    // 2. Fetch Student Logic (Sync with Bisma Login via URL Param or LocalStorage)
    const fetchStudent = async () => {
      setIsLoadingStudent(true);
      try {
        // Cek Parameter URL (Prioritas: Login dari Bisma)
        const params = new URLSearchParams(window.location.search);
        const nisnParam = params.get('nisn');
        
        // Kita tidak lagi mengecek LocalStorage untuk auto-login
        // agar pop-up selalu muncul saat refresh / kunjungan baru tanpa parameter URL.
        
        if (nisnParam) {
           const { data } = await supabase.from('students').select('*').eq('nisn', nisnParam).single();
           if (data) {
             validateAndSetStudent(data, true);
           } else {
             // Jika parameter ada tapi tidak ketemu, buka login manual
             setIsLoginOpen(true);
           }
        } else {
           // Selalu tampilkan pop up login jika tidak ada parameter URL
           setIsLoginOpen(true);
        }
      } catch (err) {
        console.error("Error fetching student:", err);
        setIsLoginOpen(true);
      } finally {
        setIsLoadingStudent(false);
      }
    };

    fetchStudent();
  }, []);

  const handleAddPoints = async (amount: number) => {
    if (student && student.id !== 0) {
      await supabase.from('students').update({ points: student.points + amount }).eq('id', student.id);
      await refreshStudent();
      alert(`Selamat! Poin kamu bertambah +${amount}`);
    }
    setView('home');
  };

  if (isLoadingStudent) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-bold">Memuat Aplikasi Ramadhan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-10 relative">
      <LoginModal isOpen={isLoginOpen} onLogin={handleManualLogin} loading={isLoginLoading} />

      {view !== 'quran' && <Header student={student} date={new Date()} />}
      
      {view === 'home' && (
        <div className="animate-fade-in-up">
           <PrayerWidget times={prayerTimes} locationName={locationName} />
           <StatsCard points={student?.points || 0} times={prayerTimes} />
           
           <div className="max-w-4xl mx-auto mt-2">
              <h2 className="text-xl font-bold text-gray-700 px-6 mb-2">Menu Utama</h2>
              <Navigation onNavigate={setView} />
           </div>
        </div>
      )}

      {view === 'journal' && student && <JournalForm studentId={student.id} onComplete={() => {refreshStudent(); setView('home');}} onBack={() => setView('home')} />}
      {view === 'sholat' && student && <SholatForm studentId={student.id} onComplete={() => {refreshStudent(); setView('home');}} onBack={() => setView('home')} />}
      {view === 'quran' && <QuranFrame onBack={() => setView('home')} />}
      {view === 'materi' && <MateriBelajar onBack={() => setView('home')} level={level} />}
      {view === 'quiz' && <QuizModule onBack={() => setView('home')} level={level} onComplete={(score) => handleAddPoints(5)} />}
      {view === 'history' && student && <HistoryTable studentId={student.id} onBack={() => setView('home')} />}

      {view === 'home' && (
        <div className="text-center text-gray-400 text-sm mt-8 pb-8">
          &copy; {new Date().getFullYear()} Bisma Management System. <br/> Ramadhan Mubarak 1446 H.
        </div>
      )}
    </div>
  );
}