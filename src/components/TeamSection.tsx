import React, { useState } from 'react';
import { useContent } from '../context/ContentContext.tsx';
import { CheckCircle2 } from 'lucide-react';

interface TeamSectionProps {
  onSelectTherapist: (therapist: any) => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ onSelectTherapist }) => {
  const { content } = useContent();
  const therapists = content.therapists;
  const [selectedBioTherapist, setSelectedBioTherapist] = useState<any | null>(null);

  return (
    <section id="team" className="py-20 bg-[#fafbfa] text-[#1e2924] border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-[#3e6856] font-semibold">
            OUR TEAM
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-[#172d25] mt-2 mb-4 leading-tight">
            Meet Our Professional Massage Therapists
          </h2>
          <p className="text-base text-[#52665c] font-light leading-relaxed">
            Our certified and experienced therapists are dedicated to providing you with attentive, personalized care in a tranquil and respectful environment in DHA Karachi.
          </p>
        </div>

        {/* Therapists Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {therapists.map((therapist) => (
            <div
              key={therapist.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#e4ebe6] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Photo matching exact video layout */}
                <div className="relative h-80 overflow-hidden bg-neutral-100">
                  <img
                    src={therapist.photo}
                    alt={therapist.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  <div className="absolute top-3 right-3 px-3 py-1 bg-[#203a31]/90 backdrop-blur-sm rounded-full text-[11px] font-medium text-white shadow-sm flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8db19f]" />
                    Verified Specialist
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs text-[#a4c7b6] uppercase tracking-wider font-medium">
                      {therapist.experience} Experience
                    </span>
                    <h3 className="text-2xl font-display font-medium leading-tight">
                      {therapist.name}
                    </h3>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#325a4b] mb-1">
                    {therapist.role}
                  </div>
                  <div className="text-sm font-medium text-[#1c382f] mb-3">
                    Specialty: {therapist.specialty}
                  </div>
                  <p className="text-xs text-[#52665c] font-light leading-relaxed line-clamp-3 mb-4">
                    {therapist.bio}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 flex items-center gap-3">
                <button
                  onClick={() => setSelectedBioTherapist(therapist)}
                  className="flex-1 py-2 px-3 text-xs font-medium text-[#1c382f] hover:bg-[#f3f7f5] border border-[#cbd8d1] rounded-lg transition-colors cursor-pointer text-center"
                >
                  View Bio
                </button>
                <button
                  onClick={() => onSelectTherapist(therapist)}
                  className="flex-1 py-2 px-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#203a31] hover:bg-[#2c4e42] rounded-lg transition-colors cursor-pointer text-center"
                >
                  Book with {therapist.name.split(' ')[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bio Modal */}
      {selectedBioTherapist && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-neutral-100">
            <div className="relative h-64 bg-neutral-100">
              <img
                src={selectedBioTherapist.photo}
                alt={selectedBioTherapist.name}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedBioTherapist(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <span className="text-xs uppercase tracking-widest text-[#3e6856] font-semibold">
                {selectedBioTherapist.experience} Professional Experience
              </span>
              <h3 className="text-2xl font-display font-medium text-[#172d25] mt-1 mb-1">
                {selectedBioTherapist.name}
              </h3>
              <p className="text-xs font-medium text-[#2d5547] mb-4">
                {selectedBioTherapist.role} · {selectedBioTherapist.specialty}
              </p>
              <p className="text-sm text-[#4a5f55] leading-relaxed font-light mb-6">
                {selectedBioTherapist.bio}
              </p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    const t = selectedBioTherapist;
                    setSelectedBioTherapist(null);
                    onSelectTherapist(t);
                  }}
                  className="w-full py-3 px-4 text-xs font-semibold uppercase tracking-wider text-white bg-[#203a31] hover:bg-[#2b4c40] rounded-lg transition-colors cursor-pointer text-center"
                >
                  Book Appointment with {selectedBioTherapist.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
