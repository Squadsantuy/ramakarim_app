import React from 'react';
import { LearningChapter, QuizQuestion } from './types';

// Menggunakan Environment Variables untuk keamanan saat hosting
// Di Netlify, atur Variable: VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY

// Safely access import.meta.env. In some environments (or direct file open) it might be undefined.
const metaEnv = (import.meta as any).env || {};

export const SUPABASE_URL = metaEnv.VITE_SUPABASE_URL || 'https://rddalpqvkwtcbfrdxvfc.supabase.co';
export const SUPABASE_ANON_KEY = metaEnv.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkZGFscHF2a3d0Y2JmcmR4dmZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg4NTE1NTksImV4cCI6MjA4NDQyNzU1OX0.CQk02hhQ3gE4M5LMT-MQF5q5teetncbC-zBGcncWSSw';

export const JUZ_LIST = Array.from({ length: 30 }, (_, i) => `Juz ${i + 1}`);
export const SURAH_LIST = [
  "Al-Fatihah", "Al-Baqarah", "Ali 'Imran", "An-Nisa'", "Al-Ma'idah", "Al-An'am", 
  "Al-A'raf", "Al-Anfal", "At-Taubah", "Yunus", "Hud", "Yusuf", "Ar-Ra'd", 
  "Ibrahim", "Al-Hijr", "An-Nahl", "Al-Isra'", "Al-Kahf", "Maryam", "Ta-Ha",
  "Al-Anbiya'", "Al-Hajj", "Al-Mu'minun", "An-Nur", "Al-Furqan", "Asy-Syu'ara'",
  "An-Naml", "Al-Qasas", "Al-Ankabut", "Ar-Rum", "Luqman", "As-Sajdah", "Al-Ahzab",
  "Saba'", "Fatir", "Ya-Sin", "As-Saffat", "Sad", "Az-Zumar", "Ghafir", "Fussilat",
  "Asy-Syura", "Az-Zukhruf", "Ad-Dukhan", "Al-Jasiyah", "Al-Ahqaf", "Muhammad",
  "Al-Fath", "Al-Hujurat", "Qaf", "Az-Zariyat", "At-Tur", "An-Najm", "Al-Qamar",
  "Ar-Rahman", "Al-Waqi'ah", "Al-Hadid", "Al-Mujadilah", "Al-Hasyr", "Al-Mumtahanah",
  "As-Saff", "Al-Jumu'ah", "Al-Munafiqun", "At-Taghabun", "At-Talaq", "At-Tahrim",
  "Al-Mulk", "Al-Qalam", "Al-Haqqah", "Al-Ma'arij", "Nuh", "Al-Jinn", "Al-Muzzammil",
  "Al-Muddassir", "Al-Qiyamah", "Al-Insan", "Al-Mursalat", "An-Naba'", "An-Nazi'at",
  "'Abasa", "At-Takwir", "Al-Infitar", "Al-Mutaffifin", "Al-Insyiqaq", "Al-Buruj",
  "At-Tariq", "Al-A'la", "Al-Ghasyiyah", "Al-Fajar", "Al-Balad", "Asy-Syams",
  "Al-Lail", "Ad-Duha", "Al-Insyirah", "At-Tin", "Al-'Alaq", "Al-Qadr", "Al-Bayyinah",
  "Az-Zalzalah", "Al-'Adiyat", "Al-Qari'ah", "At-Takasur", "Al-'Asr", "Al-Humazah",
  "Al-Fil", "Quraisy", "Al-Ma'un", "Al-Kautsar", "Al-Kafirun", "An-Nasr", "Al-Lahab",
  "Al-Ikhlas", "Al-Falaq", "An-Nas"
];

// --- LEARNING MATERIALS ---

export const MATERI_KELAS_BAWAH: LearningChapter[] = [
  {
    id: 'A',
    title: 'Puasa Itu Apa?',
    materials: [
      {
        title: 'Konsep Dasar: Latihan Superhero',
        content: (
          <div className="space-y-4">
            <div className="bg-yellow-50 p-6 rounded-2xl border-2 border-yellow-200 shadow-sm">
              <h3 className="font-bold text-xl text-yellow-700 mb-2">🦸‍♂️ Menjadi Pahlawan Puasa!</h3>
              <p className="text-gray-700 leading-relaxed">
                Adik-adik, tahukah kamu? Puasa itu seperti latihan menjadi <strong>Superhero</strong>. 
                Superhero itu kuat menahan diri. Saat puasa, kita berlatih menahan lapar, haus, dan tidak boleh marah-marah.
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <h4 className="font-bold text-lg text-emerald-600 mb-2">📚 Arti Puasa</h4>
              <ul className="list-disc pl-5 space-y-2 text-gray-700">
                <li><strong>Secara Bahasa:</strong> Artinya <em>Al-Imsak</em> (Menahan).</li>
                <li><strong>Secara Istilah:</strong> Menahan diri dari makan, minum, dan hal yang membatalkan dari terbit fajar (Subuh) sampai terbenam matahari (Maghrib).</li>
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl border-l-4 border-blue-400">
                <span className="font-bold text-blue-800">Siapa yang Wajib?</span>
                <p className="text-sm mt-1">Orang Islam yang sehat, kuat, dan sudah besar (baligh).</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-xl border-l-4 border-orange-400">
                <span className="font-bold text-orange-800">Waktunya Kapan?</span>
                <p className="text-sm mt-1">Dari Azan Subuh sampai Azan Maghrib.</p>
              </div>
            </div>
          </div>
        )
      }
    ]
  },
  {
    id: 'B',
    title: 'Doa Harian Ramadhan',
    materials: [
      {
        title: 'Hafalan Doa Penting',
        content: (
          <div className="space-y-8">
            {/* Niat Puasa */}
            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200">
              <h4 className="font-bold text-xl text-emerald-800 mb-4 text-center border-b border-emerald-200 pb-2">🌙 Niat Puasa (Dibaca Malam Hari)</h4>
              <p className="font-arabic text-3xl text-right mb-4 leading-loose text-emerald-900" dir="rtl">
                نَوَيْتُ صَوْمَ غَدٍ عَنْ أَدَاءِ فَرْضِ شَهْرِ رَمَضَانَ هَذِهِ السَّنَةِ لِلّٰهِ تَعَالَى
              </p>
              <div className="bg-white p-3 rounded-lg border border-emerald-100 mb-2">
                <p className="font-bold text-gray-600 text-sm">Latin:</p>
                <p className="italic text-emerald-700">"Nawaitu shauma ghadin 'an ada'i fardhi syahri Ramadhana hadzihis sanati lillahi ta'ala"</p>
              </div>
              <p className="text-sm text-gray-600"><strong>Artinya:</strong> Aku niat puasa esok hari untuk menunaikan fardhu di bulan Ramadhan tahun ini, karena Allah Ta'ala.</p>
            </div>
            
            {/* Doa Berbuka */}
            <div className="bg-orange-50 p-6 rounded-2xl border border-orange-200">
              <h4 className="font-bold text-xl text-orange-800 mb-4 text-center border-b border-orange-200 pb-2">🥤 Doa Berbuka Puasa</h4>
              <p className="font-arabic text-3xl text-right mb-4 leading-loose text-orange-900" dir="rtl">
                اللَّهُمَّ لَكَ صُمْتُ، وَعَلَى رِزْقِكَ أَفْطَرْتُ
              </p>
              <div className="bg-white p-3 rounded-lg border border-orange-100 mb-2">
                <p className="font-bold text-gray-600 text-sm">Latin:</p>
                <p className="italic text-orange-700">"Allahumma laka shumtu wa 'ala rizqika afthartu"</p>
              </div>
              <p className="text-sm text-gray-600"><strong>Artinya:</strong> Ya Allah, untuk-Mu aku berpuasa, dan dengan rezeki-Mu aku berbuka.</p>
            </div>

            {/* Niat Tarawih */}
            <div className="bg-purple-50 p-6 rounded-2xl border border-purple-200">
              <h4 className="font-bold text-xl text-purple-800 mb-4 text-center border-b border-purple-200 pb-2">🕌 Niat Sholat Tarawih (Makmum)</h4>
              <p className="font-arabic text-3xl text-right mb-4 leading-loose text-purple-900" dir="rtl">
                أُصَلِّيْ سُنَّةَ التَّرَاوِيْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ مَأْمُوْمًا لِلهِ تَعَالَى
              </p>
              <div className="bg-white p-3 rounded-lg border border-purple-100 mb-2">
                <p className="font-bold text-gray-600 text-sm">Latin:</p>
                <p className="italic text-purple-700">"Ushalli sunnatat tarāwīhi rak'ataini mustaqbilal qiblati ma'mūman lillāhi ta'ālā"</p>
              </div>
              <p className="text-sm text-gray-600"><strong>Artinya:</strong> Aku niat sholat sunnah tarawih dua rakaat menghadap kiblat sebagai makmum karena Allah Ta'ala.</p>
            </div>
          </div>
        )
      }
    ]
  },
  {
    id: 'C',
    title: 'Adab Sederhana',
    materials: [
      {
        title: 'Perilaku Anak Sholeh',
        content: (
          <ul className="space-y-4">
             <li className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
               <span className="text-4xl">🍱</span>
               <div>
                 <strong className="text-lg text-emerald-600">Sahur itu Berkah</strong>
                 <p className="text-gray-600 text-sm mt-1">Nabi bersabda: <em>"Makan sahurlah kalian, karena sesungguhnya dalam sahur itu terdapat keberkahan."</em> (HR. Bukhari & Muslim).</p>
                 <p className="text-xs bg-yellow-100 inline-block px-2 py-1 rounded mt-2">Tips: Bangun sahur walau hanya minum seteguk air.</p>
               </div>
             </li>
             <li className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
               <span className="text-4xl">🌴</span>
               <div>
                 <strong className="text-lg text-orange-600">Menyegerakan Berbuka</strong>
                 <p className="text-gray-600 text-sm mt-1">Jika azan Maghrib sudah terdengar, segera batalkan puasa.</p>
                 <p className="text-xs bg-orange-100 inline-block px-2 py-1 rounded mt-2">Sunnah: Makan kurma (ganjil) atau minum air putih.</p>
               </div>
             </li>
             <li className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
               <span className="text-4xl">🤐</span>
               <div>
                 <strong className="text-lg text-red-600">Menjaga Lisan</strong>
                 <p className="text-gray-600 text-sm mt-1">Puasa bukan cuma menahan lapar, tapi juga menahan mulut dari mengejek, berteriak, atau berkata kotor.</p>
               </div>
             </li>
          </ul>
        )
      }
    ]
  },
  {
    id: 'D',
    title: 'Kisah Teladan',
    materials: [
      {
        title: 'Nabi Menyambut Ramadhan',
        content: (
          <div className="prose prose-sm text-gray-700">
             <div className="bg-indigo-50 p-4 rounded-xl border-l-4 border-indigo-500 mb-4">
               <h4 className="font-bold text-indigo-900">✨ Gembiranya Rasulullah</h4>
               <p className="mt-2">
                 Ketika bulan Ramadhan akan datang, Nabi Muhammad SAW sangat gembira. Beliau mengumpulkan para sahabat dan memberi kabar gembira, 
                 "Telah datang kepadamu bulan Ramadhan, bulan yang diberkahi."
               </p>
               <p className="mt-2">
                 Rasulullah bersiap-siap dengan memperbanyak doa, dan ketika masuk Ramadhan, beliau menjadi orang yang paling dermawan (suka memberi), 
                 seperti angin yang berhembus kencang membawa kebaikan.
               </p>
             </div>
             
             <div className="bg-pink-50 p-4 rounded-xl border-l-4 border-pink-500">
                <h4 className="font-bold text-pink-900">👶 Masa Kecil Nabi (Al-Amin)</h4>
                <p className="mt-2">
                  Sejak kecil, Nabi Muhammad SAW sudah dikenal jujur. Orang-orang memanggilnya <strong>Al-Amin</strong> (Yang Dapat Dipercaya).
                </p>
                <p className="mt-2">
                  Saat puasa, kita mencontoh sifat jujur Nabi. Walaupun tidak ada orang yang melihat kita minum diam-diam, kita tahu Allah melihat. 
                  Itulah sifat jujur anak sholeh!
                </p>
             </div>
          </div>
        )
      }
    ]
  }
];

export const MATERI_KELAS_ATAS: LearningChapter[] = [
  {
    id: 'A',
    title: 'Fiqih Puasa Ringan',
    materials: [
      {
        title: 'Dalil & Aturan Puasa',
        content: (
          <div className="space-y-6">
            <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-200">
              <h4 className="font-bold text-emerald-800 text-center mb-3">📖 Dalil Wajib Puasa</h4>
              <p className="font-arabic text-2xl text-right leading-loose text-gray-800 mb-3" dir="rtl">
                يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ
              </p>
              <p className="text-sm italic text-gray-600">
                "Hai orang-orang yang beriman, diwajibkan atas kamu berpuasa sebagaimana diwajibkan atas orang-orang sebelum kamu agar kamu bertakwa." 
                <br/><strong>(QS. Al-Baqarah: 183)</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border shadow-sm">
                <h5 className="font-bold text-primary-dark border-b pb-2 mb-2">Rukun Puasa</h5>
                <ol className="list-decimal pl-4 text-sm space-y-1">
                  <li><strong>Niat:</strong> Dilakukan di dalam hati pada malam hari.</li>
                  <li><strong>Imsak (Menahan Diri):</strong> Dari segala yang membatalkan mulai terbit fajar shadiq hingga terbenam matahari.</li>
                </ol>
              </div>
              <div className="bg-white p-4 rounded-xl border shadow-sm">
                <h5 className="font-bold text-primary-dark border-b pb-2 mb-2">Syarat Wajib</h5>
                <ol className="list-decimal pl-4 text-sm space-y-1">
                  <li>Islam (Muslim).</li>
                  <li>Baligh (Sudah dewasa).</li>
                  <li>Berakal (Tidak gila/pingsan).</li>
                  <li>Mampu (Sehat & Mukim).</li>
                </ol>
              </div>
            </div>

            <div className="bg-red-50 p-4 rounded-xl border border-red-200">
              <h5 className="font-bold text-red-800 mb-2">⚠️ Yang Membatalkan Puasa</h5>
              <ul className="list-disc pl-5 text-sm space-y-1 text-gray-700">
                <li>Makan dan minum dengan sengaja.</li>
                <li>Muntah dengan disengaja.</li>
                <li>Hilang akal (gila/pingsan seharian).</li>
                <li>Memasukkan benda ke dalam lubang tubuh (hidung, telinga) dengan sengaja.</li>
              </ul>
            </div>
            
            <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200">
              <h5 className="font-bold text-yellow-800 mb-2">📉 Yang Mengurangi Pahala</h5>
              <p className="text-sm text-gray-700">Puasa sah tapi pahalanya sedikit/habis karena: Berbohong (Ghibah), Berkelahi, Mengumpat, Memandang yang haram.</p>
            </div>
          </div>
        )
      }
    ]
  },
  {
    id: 'B',
    title: 'Amalan Utama Ramadhan',
    materials: [
      {
        title: 'Memperbanyak Ibadah',
        content: (
          <div className="space-y-5">
             {/* Tarawih */}
             <div className="bg-indigo-50 p-4 rounded-xl border-l-4 border-indigo-500">
               <h4 className="font-bold text-indigo-800">1. Sholat Tarawih & Witir</h4>
               <p className="text-sm mt-1 text-gray-700">
                 Hukumnya <em>Sunnah Muakkad</em> (sangat dianjurkan). Dilakukan setelah Sholat Isya.
                 <br/>
                 Jumlah rakaat bisa 8 atau 20, ditutup dengan Witir (biasanya 3 rakaat).
               </p>
               <p className="text-xs mt-2 italic text-indigo-600">"Barangsiapa ibadah (Tarawih) di bulan Ramadhan seraya beriman dan ikhlas, maka diampuni baginya dosa yang telah lampau." (HR. Bukhari)</p>
             </div>

             {/* Tadarus */}
             <div className="bg-teal-50 p-4 rounded-xl border-l-4 border-teal-500">
               <h4 className="font-bold text-teal-800">2. Tadarus Al-Qur'an</h4>
               <p className="text-sm mt-1 text-gray-700">
                 Bulan Ramadhan adalah <em>Syahrul Qur'an</em>. Rasulullah rutin bertadarus dengan Malaikat Jibril setiap malam Ramadhan.
               </p>
               <div className="mt-2 bg-white p-3 rounded border border-teal-100">
                 <strong className="text-teal-700 text-sm">Keutamaan:</strong>
                 <p className="text-sm italic text-gray-600">"Siapa yang membaca satu huruf dari Kitabullah, maka baginya satu kebaikan, dan satu kebaikan dilipatgandakan sepuluh kali." (HR. Tirmidzi)</p>
               </div>
             </div>

             {/* Sedekah */}
             <div className="bg-amber-50 p-4 rounded-xl border-l-4 border-amber-500">
               <h4 className="font-bold text-amber-800">3. Sedekah & Infaq</h4>
               <p className="text-sm mt-1 text-gray-700">
                 Pahala sedekah di bulan Ramadhan berlipat ganda. Termasuk memberi makan orang yang berbuka puasa.
               </p>
               <p className="text-sm font-bold text-amber-700 mt-1">"Sedekah paling utama adalah sedekah di bulan Ramadhan." (HR. At-Tirmidzi)</p>
             </div>
          </div>
        )
      }
    ]
  },
  {
    id: 'C',
    title: 'Peristiwa Penting',
    materials: [
      {
        title: 'Sejarah & Keistimewaan',
        content: (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl shadow-md border-t-4 border-purple-600">
              <h4 className="font-bold text-lg text-purple-800 mb-2">📜 Nuzulul Qur'an (17 Ramadhan)</h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                Peristiwa turunnya Al-Qur'an pertama kali kepada Nabi Muhammad SAW di <strong>Gua Hira</strong> melalui Malaikat Jibril.
                Ayat yang pertama turun adalah <strong>Surah Al-'Alaq ayat 1-5</strong>.
              </p>
              <div className="mt-3 bg-purple-50 p-3 rounded">
                <p className="font-arabic text-xl text-right text-purple-900" dir="rtl">اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ</p>
                <p className="text-xs text-gray-500 mt-1">"Bacalah dengan (menyebut) nama Tuhanmu yang Menciptakan..."</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-md border-t-4 border-yellow-500">
              <h4 className="font-bold text-lg text-yellow-700 mb-2">✨ Lailatul Qadar</h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                Malam kemuliaan yang nilainya <strong>lebih baik dari 1000 bulan</strong> (sekitar 83 tahun beribadah tanpa henti).
                Terjadi pada 10 malam terakhir Ramadhan, terutama di malam-malam ganjil (21, 23, 25, 27, 29).
              </p>
              <div className="mt-3 bg-yellow-50 p-3 rounded">
                 <strong className="text-sm text-yellow-800">Ciri-cirinya:</strong>
                 <ul className="list-disc pl-4 text-xs text-gray-700 mt-1">
                   <li>Suasana malam tenang, tidak panas tidak dingin.</li>
                   <li>Matahari esok paginya bersinar cerah tapi tidak terik menyengat.</li>
                 </ul>
              </div>
            </div>
          </div>
        )
      }
    ]
  },
  {
    id: 'D',
    title: 'Zakat Fitrah',
    materials: [
      {
        title: 'Pembersih Jiwa',
        content: (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-2">Apa itu Zakat Fitrah?</h4>
              <p className="text-sm text-gray-700 mb-2">
                Zakat yang wajib dikeluarkan oleh setiap muslim (laki-laki, perempuan, besar, kecil) di bulan Ramadhan. 
                Tujuannya untuk <strong>menyucikan jiwa</strong> orang yang berpuasa dari perkataan sia-sia dan memberi makan fakir miskin.
              </p>
              <ul className="text-sm list-disc pl-5 space-y-1">
                <li><strong>Besarannya:</strong> 2,5 kg atau 3,5 liter beras (makanan pokok).</li>
                <li><strong>Waktu Terbaik:</strong> Sebelum Sholat Idul Fitri.</li>
              </ul>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-200">
              <h4 className="font-bold text-lg text-green-800 mb-4 text-center border-b border-green-200 pb-2">💰 Niat Zakat Fitrah (Untuk Diri Sendiri)</h4>
              <p className="font-arabic text-3xl text-right mb-4 leading-loose text-green-900" dir="rtl">
                 نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ الْفِطْرِ عَنِّيْ وَعَنْ جَمِيْعِ مَا يَلْزَمُنِيْ نَفَقَاتُهُمْ شَرْعًا فَرْضًا لِلهِ تَعَالَى
              </p>
              <div className="bg-white p-3 rounded-lg border border-green-100 mb-2">
                <p className="font-bold text-gray-600 text-sm">Latin:</p>
                <p className="italic text-green-700">"Nawaitu an ukhrija zakaatal fithri 'an nafsii fardhan lillaahi ta'aala"</p>
              </div>
              <p className="text-sm text-gray-600"><strong>Artinya:</strong> Aku niat mengeluarkan zakat fitrah untuk diriku sendiri, fardhu karena Allah Ta'ala.</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-2">Siapa Penerimanya? (Mustahik)</h4>
              <p className="text-sm text-gray-700 mb-2">Ada 8 golongan, tapi yang paling utama diutamakan adalah:</p>
              <div className="grid grid-cols-2 gap-2 text-sm font-semibold text-blue-900 text-center">
                 <span className="bg-white p-2 rounded shadow-sm">1. Fakir (Sangat Sengsara)</span>
                 <span className="bg-white p-2 rounded shadow-sm">2. Miskin (Kekurangan)</span>
                 <span className="bg-white p-2 rounded shadow-sm">3. Amil (Panitia)</span>
                 <span className="bg-white p-2 rounded shadow-sm">4. Mualaf (Baru Masuk Islam)</span>
                 <span className="bg-white p-2 rounded shadow-sm">5. Riqab (Hamba Sahaya)</span>
                 <span className="bg-white p-2 rounded shadow-sm">6. Gharim (Banyak Hutang)</span>
                 <span className="bg-white p-2 rounded shadow-sm">7. Sabilillah (Pejuang)</span>
                 <span className="bg-white p-2 rounded shadow-sm">8. Ibnu Sabil (Musafir)</span>
              </div>
            </div>
          </div>
        )
      }
    ]
  }
];

// --- QUIZZES ---

export const QUIZ_KELAS_BAWAH: QuizQuestion[] = [
  { id: 1, question: "Puasa artinya...", options: ["Makan sepuasnya", "Menahan diri", "Tidur seharian", "Marah-marah"], correctAnswer: 1 },
  { id: 2, question: "Puasa dilakukan pada bulan...", options: ["Syawal", "Ramadhan", "Muharram", "Rajab"], correctAnswer: 1 },
  { id: 3, question: "Kita mulai puasa saat waktu...", options: ["Dhuhur", "Maghrib", "Subuh", "Isya"], correctAnswer: 2 },
  { id: 4, question: "Berbuka puasa dilakukan saat...", options: ["Matahari terbit", "Matahari terbenam (Maghrib)", "Jam 12 siang", "Sebelum tidur"], correctAnswer: 1 },
  { id: 5, question: "Makan sebelum puasa di pagi hari disebut...", options: ["Sarapan", "Sahur", "Makan Malam", "Bukber"], correctAnswer: 1 },
  { id: 6, question: "Hukum puasa Ramadhan bagi orang Islam adalah...", options: ["Wajib", "Sunnah", "Haram", "Makruh"], correctAnswer: 0 },
  { id: 7, question: "Jika teman mengejek saat puasa, kita harus...", options: ["Membalas", "Menangis", "Bersabar", "Memukul"], correctAnswer: 2 },
  { id: 8, question: "Sunnah berbuka dengan...", options: ["Es Krim", "Kurma/Air Putih", "Mie Pedas", "Kerupuk"], correctAnswer: 1 },
  { id: 9, question: "Sholat sunnah setelah Isya di bulan Ramadhan adalah...", options: ["Dhuha", "Tahajud", "Tarawih", "Jumat"], correctAnswer: 2 },
  { id: 10, question: "Nabi yang menerima Al-Qur'an adalah...", options: ["Nabi Musa", "Nabi Isa", "Nabi Ibrahim", "Nabi Muhammad SAW"], correctAnswer: 3 },
];

export const QUIZ_KELAS_ATAS: QuizQuestion[] = [
  { id: 1, question: "Salah satu rukun puasa adalah...", options: ["Makan sahur", "Niat", "Berbuka dengan kurma", "Sholat Tarawih"], correctAnswer: 1 },
  { id: 2, question: "Muntah dengan sengaja hukumnya...", options: ["Membatalkan puasa", "Makruh", "Sunnah", "Tidak apa-apa"], correctAnswer: 0 },
  { id: 3, question: "Malam yang lebih baik dari 1000 bulan disebut...", options: ["Nuzulul Qur'an", "Maulid Nabi", "Lailatul Qadar", "Isra Mi'raj"], correctAnswer: 2 },
  { id: 4, question: "Zakat Fitrah dibayarkan sebelum...", options: ["Puasa dimulai", "Sholat Idul Fitri", "Pertengahan Ramadhan", "Sahur terakhir"], correctAnswer: 1 },
  { id: 5, question: "Surat Al-Qur'an yang pertama kali turun adalah...", options: ["Al-Fatihah", "Al-Baqarah", "Al-Alaq", "An-Nas"], correctAnswer: 2 },
  { id: 6, question: "Sholat penutup malam yang rakaatnya ganjil disebut...", options: ["Tarawih", "Witir", "Tahajud", "Hajat"], correctAnswer: 1 },
  { id: 7, question: "Membaca 1 huruf Al-Qur'an mendapat ... kebaikan.", options: ["1", "10", "100", "1000"], correctAnswer: 1 },
  { id: 8, question: "Orang yang berhak menerima zakat disebut...", options: ["Muzakki", "Mustahik", "Amil", "Mualaf"], correctAnswer: 1 },
  { id: 9, question: "Peristiwa turunnya Al-Qur'an disebut...", options: ["Lailatul Qadar", "Nuzulul Qur'an", "Hijrah", "Fathu Makkah"], correctAnswer: 1 },
  { id: 10, question: "Puasa melatih kita untuk...", options: ["Jujur dan Disiplin", "Boros", "Malas", "Sombong"], correctAnswer: 0 },
];