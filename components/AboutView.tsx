import React from 'react';
import { ScrollText, History, Landmark, Feather, Book, Award } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif text-stone-800 mb-4">Laukika Nyāya Saṅgraha</h2>
        <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
        <p className="mt-4 text-stone-500 italic">"A Compendium of Sanskrit Popular Maxims"</p>
      </div>

      <div className="space-y-12">
        <section className="bg-white p-8 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-amber-100 text-amber-800 rounded-xl">
              <History className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-serif text-stone-800">The Scholarly Lineage</h3>
          </div>
          <div className="space-y-4 text-stone-600 leading-relaxed">
            <p>
              The <strong>Laukika Nyāya Saṅgraha</strong> is a specialized summary of the <em>Laukikanyāyaratnākara</em>. 
              The original text was composed by <strong>Raghunātha Varmā Udāsīna</strong>, a learned scholar of the Udāsina sect.
            </p>
            <p>
              This work was meticulously edited by <strong>Mahāmahopādhyāya Gaṅgādhara Śāstrī</strong>, the Head Professor of Literature at the 
              <strong> Kāśī-rājakiya-saṃskṛta-pāṭhaśālā</strong> (Government Sanskrit College, Benares). 
              The first formal printing occurred in <strong>1902</strong> (Samvat 1958) by the <strong>E.J. Lazarus & Co.</strong> in Benares.
            </p>
            <p>
              The digital version here draws inspiration from the <strong>1998</strong> edition published by the 
              <strong> International Library Center in Columbia, Missouri</strong>, under the "Universal Laws of Interpretation Series" 
              general-edited by <strong>Sarla Devi Nagar</strong>.
            </p>
          </div>
        </section>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-stone-800 text-stone-100 p-8 rounded-2xl shadow-lg">
            <div className="flex items-center gap-4 mb-6">
              <Book className="w-6 h-6 text-amber-400" />
              <h3 className="text-xl font-serif">Structure of the Work</h3>
            </div>
            <p className="text-stone-300 text-sm leading-relaxed mb-4">
              The Saṅgraha serves as a 'śīghrabodha'—a quick reference guide for students and scholars of Tarka (Logic), 
              Mimāṃsā, and Vedānta. 
            </p>
            <div className="bg-stone-700/50 p-4 rounded-lg border border-stone-600">
              <p className="text-xs font-mono text-amber-200">
                Laukikanyāyaratnānāṃ ākare yat pradarśitam |<br/>
                Tasya saṅkṣepa eveha śīghrabodhāya darśyate ||
              </p>
              <p className="text-[10px] mt-2 text-stone-400 italic">"What was shown in the ocean of maxims is shown here in brief for quick understanding."</p>
            </div>
          </div>

          <div className="bg-amber-50 p-8 rounded-2xl border border-amber-100">
            <div className="flex items-center gap-4 mb-6">
              <Award className="w-6 h-6 text-amber-700" />
              <h3 className="text-xl font-serif text-stone-800">The Modern Edition</h3>
            </div>
            <p className="text-stone-600 text-sm leading-relaxed mb-4">
              The 1998 Columbia edition was a major effort to computerize and preserve this brittle, 100-year-old text. 
              The project was led by <strong>Murarilal Nagar</strong> to ensure these "pearls of wisdom" (nyāya-ratna) 
              remain accessible to a global audience.
            </p>
            <p className="text-stone-500 text-xs italic border-t border-amber-200 pt-4">
              Veda Vedanta Mandiram<br/>
              The Home of the Ratnākara<br/>
              Columbia, MO
            </p>
          </div>
        </div>

        <section className="text-center bg-stone-50 border border-stone-200 p-8 rounded-2xl">
          <ScrollText className="w-8 h-8 text-stone-300 mx-auto mb-4" />
          <p className="text-stone-500 text-sm font-serif italic max-w-lg mx-auto">
            "Suktir-dhatte nyaya-padam param... The సిద్ధాంత (Siddhānta) of the six systems of philosophy is hidden within these simple tales."
          </p>
        </section>
      </div>
    </div>
  );
};
