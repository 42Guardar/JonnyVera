import React, { useState } from "react";
import { 
  Briefcase, 
  Award, 
  GraduationCap, 
  MapPin, 
  ChevronRight, 
  Eye, 
  Plus, 
  Trash2, 
  Check, 
  Upload, 
  BookOpen, 
  Sparkles,
  X
} from "lucide-react";
import { ResumeData } from "../data";
import defaultPlaceholder from "../assets/images/civil_engineering_work_1782508929759.jpg";

interface PortfolioGalleryProps {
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
  galleryImages: {
    id: string;
    src: string;
    title: string;
    category: string;
    description: string;
  }[];
  onUploadImage: (id: string, e: React.ChangeEvent<HTMLInputElement>) => void;
  onAddGalleryImage: (image: { title: string; category: string; description: string; src: string }) => void;
  onDeleteGalleryImage: (id: string) => void;
}

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({
  data,
  themeColor,
  galleryImages,
  onUploadImage,
  onAddGalleryImage,
  onDeleteGalleryImage
}) => {
  const [activeTab, setActiveTab] = useState<"experience" | "skills" | "gallery" | "training">("experience");
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const [newImgTitle, setNewImgTitle] = useState("");
  const [newImgDesc, setNewImgDesc] = useState("");
  const [newImgCategory, setNewImgCategory] = useState("Construcción");
  const [showAddForm, setShowAddForm] = useState(false);

  const handleImageFileChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    onUploadImage(id, e);
  };

  const handleAddImageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImgTitle) return;

    // Use a default local placeholder that can be updated via file upload
    const placeholderSrc = defaultPlaceholder;
    onAddGalleryImage({
      title: newImgTitle,
      category: newImgCategory,
      description: newImgDesc,
      src: placeholderSrc
    });

    setNewImgTitle("");
    setNewImgDesc("");
    setShowAddForm(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden mt-8">
      {/* Tab bar header */}
      <div className="flex border-b border-gray-100 overflow-x-auto bg-gray-50/50">
        <button
          onClick={() => setActiveTab("experience")}
          className={`flex items-center gap-2 px-6 py-4 border-b-2 font-display text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === "experience" 
              ? "border-primary text-gray-900 bg-white" 
              : "border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50"
          }`}
          style={activeTab === "experience" ? { borderBottomColor: themeColor.primary, color: themeColor.primary } : {}}
        >
          <Briefcase className="w-4 h-4" />
          Trayectoria Completa ({data.experience.length})
        </button>
        <button
          onClick={() => setActiveTab("skills")}
          className={`flex items-center gap-2 px-6 py-4 border-b-2 font-display text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === "skills" 
              ? "border-primary text-gray-900 bg-white" 
              : "border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50"
          }`}
          style={activeTab === "skills" ? { borderBottomColor: themeColor.primary, color: themeColor.primary } : {}}
        >
          <BookOpen className="w-4 h-4" />
          Áreas de Especialidad
        </button>
        <button
          onClick={() => setActiveTab("gallery")}
          className={`flex items-center gap-2 px-6 py-4 border-b-2 font-display text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === "gallery" 
              ? "border-primary text-gray-900 bg-white" 
              : "border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50"
          }`}
          style={activeTab === "gallery" ? { borderBottomColor: themeColor.primary, color: themeColor.primary } : {}}
        >
          <Sparkles className="w-4 h-4" />
          Registro de Gestión y Obra ({galleryImages.length})
        </button>
        <button
          onClick={() => setActiveTab("training")}
          className={`flex items-center gap-2 px-6 py-4 border-b-2 font-display text-sm font-semibold transition-all whitespace-nowrap ${
            activeTab === "training" 
              ? "border-primary text-gray-900 bg-white" 
              : "border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50"
          }`}
          style={activeTab === "training" ? { borderBottomColor: themeColor.primary, color: themeColor.primary } : {}}
        >
          <Award className="w-4 h-4" />
          Capacitaciones ({data.certifications.length})
        </button>
      </div>

      <div className="p-6 md:p-8">
        
        {/* TRAYECTORIA COMPLETA */}
        {activeTab === "experience" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-gray-900">Historial Profesional Consolidado</h3>
                <p className="text-sm text-gray-500">Cronología extendida de los cargos públicos, coordinaciones y de contratación civil.</p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: themeColor.primary }}>
                Ingeniero Civil
              </span>
            </div>

            <div className="relative pl-6 border-l border-gray-100 space-y-8 mt-4">
              {data.experience.map((exp, idx) => (
                <div key={idx} className="relative group">
                  <div 
                    className="absolute -left-[31px] top-1 w-4 h-4 rounded-full border-4 border-white shadow transition-transform group-hover:scale-125"
                    style={{ backgroundColor: themeColor.primary }}
                  ></div>
                  <div className="bg-gray-50/50 hover:bg-gray-50 p-4 rounded-xl border border-gray-100/80 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <div>
                        <h4 className="font-display font-bold text-gray-900 text-base">{exp.role}</h4>
                        <p className="text-sm font-semibold text-gray-600 mt-0.5" style={{ color: themeColor.secondary }}>
                          {exp.institution}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-medium px-2.5 py-1 bg-white border border-gray-100 rounded-full shadow-sm text-gray-500 w-max self-start sm:self-center">
                        {exp.period}
                      </span>
                    </div>
                    {exp.description && (
                      <p className="text-gray-600 text-sm leading-relaxed mt-2 text-justify">
                        {exp.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ÁREAS DE ESPECIALIDAD */}
        {activeTab === "skills" && (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-lg font-bold text-gray-900">Conocimiento Técnico y Normativo</h3>
              <p className="text-sm text-gray-500">Áreas consolidadas bajo la normativa LOSNCP, GADs, y fiscalización técnica de obras civiles.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.skills.map((skill, idx) => (
                <div 
                  key={idx} 
                  className="p-5 rounded-xl border border-gray-100 bg-white hover:shadow-md transition-all flex gap-4"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-white font-bold" style={{ backgroundColor: themeColor.primary }}>
                    0{idx + 1}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-gray-900 text-sm mb-1">{skill.title}</h4>
                    <p className="text-xs text-gray-600 leading-relaxed text-justify">{skill.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REGISTRO DE GESTIÓN Y OBRA (GALLERY) */}
        {activeTab === "gallery" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-gray-900">Registro Visual de Gestión, Supervisión y Obra</h3>
                <p className="text-sm text-gray-500">Archivo de actividades reales de fiscalización, inspecciones técnicas, y ponencias institucionales.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((img) => (
                <div 
                  key={img.id} 
                  onClick={() => setSelectedImage(img)}
                  className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-300 cursor-pointer transition-all flex flex-col relative"
                >
                  {/* Image container without file overlay upload */}
                  <div className="relative aspect-video w-full overflow-hidden bg-gray-200">
                    <img
                      src={img.src}
                      alt={img.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/0 opacity-60 group-hover:opacity-90 transition-opacity"></div>
                    
                    {/* Hover detail trigger */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white text-xs font-bold text-gray-900 shadow-xl border border-gray-100 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        <Eye className="w-4 h-4" />
                        <span>Ver Detalles</span>
                      </span>
                    </div>

                    {/* Category badge */}
                    <span 
                      className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider text-white px-2 py-1 rounded shadow-sm"
                      style={{ backgroundColor: themeColor.primary }}
                    >
                      {img.category}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-bold text-gray-900 text-sm line-clamp-1 mb-1 group-hover:text-primary transition-colors">{img.title}</h4>
                      <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed text-justify">{img.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CAPACITACIÓN & TALLERES DETALLADOS */}
        {activeTab === "training" && (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-lg font-bold text-gray-900">Programas, Talleres y Seminarios Realizados</h3>
              <p className="text-sm text-gray-500">Historial completo de horas de capacitación técnica, mitigación de riesgos y compras públicas.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.certifications.map((cert, idx) => (
                <div 
                  key={idx} 
                  className="flex items-start justify-between gap-4 p-4 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold font-mono text-xs" style={{ backgroundColor: themeColor.secondary }}>
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-gray-900 text-sm leading-snug">{cert.title}</h4>
                      <p className="text-xs text-gray-500 font-display mt-0.5">{cert.institution}</p>
                    </div>
                  </div>
                  {cert.hours && (
                    <span className="font-mono text-[10px] font-semibold bg-white border px-2.5 py-1 rounded-full text-gray-600 shadow-sm whitespace-nowrap">
                      {cert.hours}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* REGISTRO DETALLADO MODAL / LIGHTBOX */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 no-print animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh] border border-gray-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-10 transition-colors shadow-lg cursor-pointer"
              title="Cerrar"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Large view image */}
            <div className="w-full aspect-video bg-gray-900 relative flex items-center justify-center">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span 
                className="absolute bottom-4 left-4 text-xs font-bold uppercase tracking-wider text-white px-3 py-1.5 rounded-lg shadow-md"
                style={{ backgroundColor: themeColor.primary }}
              >
                {selectedImage.category}
              </span>
            </div>

            {/* Description content */}
            <div className="p-6 overflow-y-auto">
              <h3 className="font-display font-extrabold text-xl text-gray-900 leading-snug mb-3">
                {selectedImage.title}
              </h3>
              <div className="text-gray-700 text-sm leading-relaxed text-justify whitespace-pre-line bg-gray-50 p-4 rounded-xl border border-gray-100">
                {selectedImage.description}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
