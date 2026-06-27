import React from "react";
import { 
  Mail, 
  MapPin, 
  User, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Phone
} from "lucide-react";
import { ResumeData } from "../data";

interface ResumeDocumentProps {
  data: ResumeData;
  themeColor: {
    primary: string;
    secondary: string;
    accent: string;
    bg: string;
    text: string;
    border: string;
    light: string;
  };
  scale: number;
  isEditable: boolean;
  onUpdateData: (updater: (prev: ResumeData) => ResumeData) => void;
  profileImage: string;
  onProfileImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const ResumeDocument: React.FC<ResumeDocumentProps> = ({
  data,
  themeColor,
  scale,
  isEditable,
  onUpdateData,
  profileImage,
  onProfileImageUpload
}) => {
  const { personalInfo, profile, experience, skills, certifications, education } = data;

  const handleUpdatePersonalInfo = (field: keyof typeof personalInfo, value: string) => {
    onUpdateData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const handleUpdateProfile = (value: string) => {
    onUpdateData((prev) => ({
      ...prev,
      profile: value
    }));
  };

  const handleUpdateExperience = (index: number, field: string, value: string) => {
    onUpdateData((prev) => {
      const newExp = [...prev.experience];
      newExp[index] = { ...newExp[index], [field]: value };
      return { ...prev, experience: newExp };
    });
  };

  const handleUpdateEducation = (index: number, field: string, value: string) => {
    onUpdateData((prev) => {
      const newEdu = [...prev.education];
      newEdu[index] = { ...newEdu[index], [field]: value };
      return { ...prev, education: newEdu };
    });
  };

  const handleUpdateCertification = (index: number, field: string, value: string) => {
    onUpdateData((prev) => {
      const newCert = [...prev.certifications];
      newCert[index] = { ...newCert[index], [field]: value };
      return { ...prev, certifications: newCert };
    });
  };

  // Inline styling for scaling to fit a single page perfectly
  const documentStyle: React.CSSProperties = {
    transform: `scale(${scale})`,
    transformOrigin: "top center",
    width: "210mm",
    height: "297mm",
    boxSizing: "border-box",
  };

  return (
    <div className="relative flex justify-center w-full overflow-visible py-4 bg-gray-50/50 rounded-2xl border border-gray-100 shadow-inner">
      <div 
        id="cv-print-area"
        style={documentStyle}
        className="bg-white text-gray-800 shadow-2xl relative flex flex-col justify-between pdf-page-container select-none"
      >
        <div>
          {/* TOP HEADER SECTION */}
          <header className="flex flex-row items-center justify-between border-b-2 pb-5 mb-5" style={{ borderColor: themeColor.primary }}>
            <div className="flex-1 pr-4">
              {isEditable ? (
                <input
                  type="text"
                  value={personalInfo.name}
                  onChange={(e) => handleUpdatePersonalInfo("name", e.target.value)}
                  className="font-display text-2xl font-bold tracking-tight text-gray-900 border-b border-dashed border-gray-300 focus:border-blue-500 focus:outline-none w-full"
                />
              ) : (
                <h1 className="font-display text-2xl font-bold tracking-tight text-gray-900 leading-none">
                  {personalInfo.name}
                </h1>
              )}

              {isEditable ? (
                <input
                  type="text"
                  value={personalInfo.title}
                  onChange={(e) => handleUpdatePersonalInfo("title", e.target.value)}
                  className="text-xs font-semibold mt-1.5 border-b border-dashed border-gray-300 focus:border-blue-500 focus:outline-none w-full"
                  style={{ color: themeColor.primary }}
                />
              ) : (
                <p className="text-xs font-semibold uppercase tracking-wider mt-1.5 font-display" style={{ color: themeColor.primary }}>
                  {personalInfo.title}
                </p>
              )}

              {/* Contact grid */}
              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-3 text-[10px] text-gray-600 font-sans">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 flex-shrink-0" style={{ color: themeColor.secondary }} />
                  {isEditable ? (
                    <input
                      type="text"
                      value={personalInfo.email}
                      onChange={(e) => handleUpdatePersonalInfo("email", e.target.value)}
                      className="border-b border-dashed border-gray-300 focus:outline-none focus:border-blue-500 py-0.5 w-full text-[10px]"
                    />
                  ) : (
                    <span className="truncate">{personalInfo.email}</span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 flex-shrink-0" style={{ color: themeColor.secondary }} />
                  {isEditable ? (
                    <input
                      type="text"
                      value={personalInfo.phone}
                      onChange={(e) => handleUpdatePersonalInfo("phone", e.target.value)}
                      className="border-b border-dashed border-gray-300 focus:outline-none focus:border-blue-500 py-0.5 w-full text-[10px]"
                    />
                  ) : (
                    <span>{personalInfo.phone}</span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 flex-shrink-0" style={{ color: themeColor.secondary }} />
                  <div className="flex items-center gap-1 w-full">
                    <span className="font-semibold text-gray-500">C.I.:</span>
                    {isEditable ? (
                      <input
                        type="text"
                        value={personalInfo.idCard}
                        onChange={(e) => handleUpdatePersonalInfo("idCard", e.target.value)}
                        className="border-b border-dashed border-gray-300 focus:outline-none focus:border-blue-500 py-0.5 w-full text-[10px]"
                      />
                    ) : (
                      <span>{personalInfo.idCard}</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" style={{ color: themeColor.secondary }} />
                  {isEditable ? (
                    <input
                      type="text"
                      value={personalInfo.address}
                      onChange={(e) => handleUpdatePersonalInfo("address", e.target.value)}
                      className="border-b border-dashed border-gray-300 focus:outline-none focus:border-blue-500 py-0.5 w-full text-[10px]"
                    />
                  ) : (
                    <span className="truncate">{personalInfo.address}</span>
                  )}
                </div>
              </div>
            </div>

            {/* PROFILE PHOTO IN EXECUTIVE GREY SUIT */}
            <div className="relative w-20 h-20 rounded-xl overflow-hidden shadow-md flex-shrink-0 border border-gray-100 bg-gray-50">
              <img
                src={profileImage}
                alt="Johnny Javier Vera Cedeño"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </header>

          {/* TWO-COLUMN LAYOUT */}
          <div className="grid grid-cols-12 gap-5 text-[11px] leading-relaxed">
            
            {/* LEFT COLUMN (Narrower, 35% / 4 cols) */}
            <div className="col-span-4 flex flex-col gap-4 border-r pr-4 border-gray-100">
              
              {/* PROFILE SECTION */}
              <section>
                <div className="flex items-center gap-1.5 border-b pb-1 mb-2 border-gray-100">
                  <User className="w-3.5 h-3.5" style={{ color: themeColor.primary }} />
                  <h3 className="font-display font-bold uppercase tracking-wider text-[11px]" style={{ color: themeColor.primary }}>
                    Perfil Profesional
                  </h3>
                </div>
                {isEditable ? (
                  <textarea
                    value={profile}
                    onChange={(e) => handleUpdateProfile(e.target.value)}
                    rows={8}
                    className="w-full text-[9.5px] border border-dashed border-gray-300 focus:outline-none focus:border-blue-500 rounded p-1 text-gray-700 leading-normal"
                  />
                ) : (
                  <p className="text-justify text-gray-700 text-[9.5px] leading-normal font-sans">
                    {profile}
                  </p>
                )}
              </section>

              {/* FORMAL EDUCATION */}
              <section>
                <div className="flex items-center gap-1.5 border-b pb-1 mb-2 border-gray-100">
                  <GraduationCap className="w-3.5 h-3.5" style={{ color: themeColor.primary }} />
                  <h3 className="font-display font-bold uppercase tracking-wider text-[11px]" style={{ color: themeColor.primary }}>
                    Instrucción Formal
                  </h3>
                </div>
                <div className="flex flex-col gap-2.5">
                  {education.map((edu, idx) => (
                    <div key={idx} className="flex flex-col">
                      {isEditable ? (
                        <>
                          <input
                            type="text"
                            value={edu.degree}
                            onChange={(e) => handleUpdateEducation(idx, "degree", e.target.value)}
                            className="font-bold border-b border-dashed border-gray-300 focus:outline-none text-[9.5px]"
                          />
                          <input
                            type="text"
                            value={edu.institution}
                            onChange={(e) => handleUpdateEducation(idx, "institution", e.target.value)}
                            className="text-[9px] text-gray-500 mt-0.5 border-b border-dashed border-gray-300 focus:outline-none"
                          />
                        </>
                      ) : (
                        <>
                          <span className="font-bold text-gray-800 text-[9.5px] uppercase tracking-tight">{edu.degree}</span>
                          <span className="text-[9px] text-gray-500 leading-tight font-display">{edu.institution}</span>
                          {edu.status && (
                            <span className="font-mono text-[8px] px-1 py-0.5 bg-gray-50 text-gray-500 rounded w-max mt-0.5">
                              {edu.status}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* SKILLS TAGS / CORE CAPABILITIES */}
              <section>
                <div className="flex items-center gap-1.5 border-b pb-1 mb-2 border-gray-100">
                  <Award className="w-3.5 h-3.5" style={{ color: themeColor.primary }} />
                  <h3 className="font-display font-bold uppercase tracking-wider text-[11px]" style={{ color: themeColor.primary }}>
                    Áreas de Especialidad
                  </h3>
                </div>
                <div className="flex flex-col gap-1.5">
                  {skills.slice(0, 6).map((skill, idx) => (
                    <div key={idx} className="flex items-start gap-1">
                      <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: themeColor.secondary }}></div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-800 text-[9px] leading-tight">{skill.title}</span>
                      </div>
                    </div>
                  ))}
                  <p className="text-[8px] italic text-gray-400 mt-1 pl-2.5">Y otras competencias directivas gubernamentales.</p>
                </div>
              </section>
            </div>

            {/* RIGHT COLUMN (Wider, 65% / 8 cols) */}
            <div className="col-span-8 flex flex-col gap-4">
              
              {/* EXPERIENCE TIMELINE */}
              <section>
                <div className="flex items-center gap-1.5 border-b pb-1 mb-2 border-gray-100">
                  <Briefcase className="w-3.5 h-3.5" style={{ color: themeColor.primary }} />
                  <h3 className="font-display font-bold uppercase tracking-wider text-[11px]" style={{ color: themeColor.primary }}>
                    Experiencia Profesional Destacada
                  </h3>
                </div>

                <div className="relative pl-3 border-l border-gray-100 flex flex-col gap-2.5">
                  {experience.slice(0, 5).map((exp, idx) => (
                    <div key={idx} className="relative group">
                      {/* Timeline dot */}
                      <div 
                        className="absolute -left-[16.5px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white transition-all group-hover:scale-125"
                        style={{ backgroundColor: themeColor.primary }}
                      ></div>
                      
                      <div className="flex items-baseline justify-between gap-2 flex-wrap">
                        {isEditable ? (
                          <div className="flex flex-col flex-1">
                            <input
                              type="text"
                              value={exp.role}
                              onChange={(e) => handleUpdateExperience(idx, "role", e.target.value)}
                              className="font-bold text-[10px] border-b border-dashed border-gray-300 focus:outline-none"
                            />
                            <input
                              type="text"
                              value={exp.institution}
                              onChange={(e) => handleUpdateExperience(idx, "institution", e.target.value)}
                              className="text-[9px] text-gray-500 border-b border-dashed border-gray-300 focus:outline-none"
                            />
                          </div>
                        ) : (
                          <div>
                            <span className="font-bold text-gray-900 text-[10px] leading-snug">{exp.role}</span>
                            <span className="text-gray-400 mx-1">•</span>
                            <span className="font-medium text-[9px]" style={{ color: themeColor.secondary }}>{exp.institution}</span>
                          </div>
                        )}

                        {isEditable ? (
                          <input
                            type="text"
                            value={exp.period}
                            onChange={(e) => handleUpdateExperience(idx, "period", e.target.value)}
                            className="font-mono text-[8px] text-gray-500 border-b border-dashed border-gray-300 focus:outline-none text-right"
                          />
                        ) : (
                          <span className="font-mono text-[8.5px] text-gray-500 whitespace-nowrap font-medium px-1.5 py-0.5 bg-gray-55/60 rounded">
                            {exp.period}
                          </span>
                        )}
                      </div>

                      {isEditable ? (
                        <textarea
                          value={exp.description || ""}
                          onChange={(e) => handleUpdateExperience(idx, "description", e.target.value)}
                          rows={2}
                          className="w-full text-[8.5px] text-gray-600 leading-normal border border-dashed border-gray-300 focus:outline-none mt-1 p-0.5 rounded"
                        />
                      ) : (
                        <p className="text-[8.5px] text-gray-600 mt-0.5 leading-normal text-justify">
                          {exp.description}
                        </p>
                      )}
                    </div>
                  ))}
                  {experience.length > 5 && (
                    <p className="text-[8px] font-medium text-right" style={{ color: themeColor.primary }}>
                      + {experience.length - 5} Cargos adicionales de dirección nacional e ingeniería detallados en el portafolio.
                    </p>
                  )}
                </div>
              </section>

              {/* CERTIFICATIONS & SEMINARS */}
              <section>
                <div className="flex items-center gap-1.5 border-b pb-1 mb-2 border-gray-100">
                  <Award className="w-3.5 h-3.5" style={{ color: themeColor.primary }} />
                  <h3 className="font-display font-bold uppercase tracking-wider text-[11px]" style={{ color: themeColor.primary }}>
                    Capacitación & Talleres Destacados
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[9px]">
                  {certifications.slice(0, 4).map((cert, idx) => (
                    <div key={idx} className="flex flex-col bg-gray-50/50 p-1.5 rounded border border-gray-100/50">
                      {isEditable ? (
                        <>
                          <input
                            type="text"
                            value={cert.title}
                            onChange={(e) => handleUpdateCertification(idx, "title", e.target.value)}
                            className="font-bold border-b border-dashed border-gray-300 focus:outline-none text-[8.5px]"
                          />
                          <div className="flex justify-between gap-1 mt-0.5">
                            <input
                              type="text"
                              value={cert.institution}
                              onChange={(e) => handleUpdateCertification(idx, "institution", e.target.value)}
                              className="text-gray-500 text-[8px] border-b border-dashed border-gray-300 focus:outline-none w-3/4"
                            />
                            <input
                              type="text"
                              value={cert.hours || ""}
                              onChange={(e) => handleUpdateCertification(idx, "hours", e.target.value)}
                              className="text-gray-400 font-mono text-[7px] border-b border-dashed border-gray-300 focus:outline-none w-1/4 text-right"
                              placeholder="Horas"
                            />
                          </div>
                        </>
                      ) : (
                        <>
                          <span className="font-bold text-gray-800 leading-tight text-[8.5px] uppercase tracking-tight line-clamp-2 h-6">
                            {cert.title}
                          </span>
                          <div className="flex justify-between items-end mt-1">
                            <span className="text-[7.5px] text-gray-500 font-display leading-none truncate pr-1" title={cert.institution}>
                              {cert.institution}
                            </span>
                            {cert.hours && (
                              <span className="font-mono text-[7px] bg-white border px-1 rounded-sm text-gray-500 font-semibold whitespace-nowrap flex-shrink-0">
                                {cert.hours}
                              </span>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
