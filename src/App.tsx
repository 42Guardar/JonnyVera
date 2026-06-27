import React, { useState, useRef } from "react";
import { 
  Download, 
  Edit3, 
  Eye, 
  Layers, 
  RotateCcw, 
  Briefcase, 
  User, 
  Sparkles, 
  Check, 
  AlertCircle, 
  Plus,
  Compass,
  FileText,
  Lock,
  X
} from "lucide-react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { initialResumeData, ResumeData } from "./data";
import { ResumeDocument } from "./components/ResumeDocument";
import { PortfolioGallery } from "./components/PortfolioGallery";

// Import local assets to ensure they are processed correctly by Vite/bundler for production (Vercel)
import defaultProfileImg from "./assets/images/jonny_profile_new_1782514091927.jpg";
import defaultWorkImg1 from "./assets/images/civil_engineering_work_1782508929759.jpg";
import defaultWorkImg2 from "./assets/images/public_administration_meeting_1782508946288.jpg";
import defaultWorkImg3 from "./assets/images/inspeccion_obra_1782587640619.jpg";
import defaultWorkImg4 from "./assets/images/reunion_contratacion_1782587654457.jpg";

// High-end executive theme color palettes
const THEMES = [
  {
    id: "navy",
    name: "Azul Ejecutivo",
    colors: {
      primary: "#1e3a8a", // Navy 900
      secondary: "#3b82f6", // Blue 500
      accent: "#2563eb", // Blue 600
      bg: "bg-slate-50",
      text: "#1e293b",
      border: "border-blue-100",
      light: "#eff6ff"
    }
  },
  {
    id: "charcoal",
    name: "Gris Carbón",
    colors: {
      primary: "#1e293b", // Slate 800
      secondary: "#64748b", // Slate 500
      accent: "#475569", // Slate 600
      bg: "bg-slate-50",
      text: "#334155",
      border: "border-slate-200",
      light: "#f1f5f9"
    }
  },
  {
    id: "emerald",
    name: "Verde GAD",
    colors: {
      primary: "#064e3b", // Emerald 900
      secondary: "#059669", // Emerald 600
      accent: "#10b981", // Emerald 500
      bg: "bg-stone-50",
      text: "#1c1917",
      border: "border-emerald-100",
      light: "#ecfdf5"
    }
  },
  {
    id: "burgundy",
    name: "Tinto Premium",
    colors: {
      primary: "#5c0632", // Deep burgundy
      secondary: "#9f1239", // Rose 800
      accent: "#e11d48", // Rose 600
      bg: "bg-stone-50",
      text: "#292524",
      border: "border-rose-100",
      light: "#fff1f2"
    }
  },
  {
    id: "obsidian",
    name: "Obsidiana",
    colors: {
      primary: "#0f172a", // Slate 900
      secondary: "#334155", // Slate 700
      accent: "#0284c7", // Sky 600
      bg: "bg-zinc-50",
      text: "#18181b",
      border: "border-zinc-200",
      light: "#f4f4f5"
    }
  }
];

export default function App() {
  const [data, setData] = useState<ResumeData>(initialResumeData);
  const [currentTheme, setCurrentTheme] = useState(THEMES[0]);
  const [scale, setScale] = useState(0.90); // Calibration to fit the screen and represent A4 correctly
  const [isEditable, setIsEditable] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState("");
  const [savedSuccessMessage, setSavedSuccessMessage] = useState("");

  // Authorization and Password Verification
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  // Helper to restrict mutation/editing access behind the 'admin' password
  const requireAuth = (action: () => void) => {
    if (isAuthorized) {
      action();
    } else {
      setPendingAction(() => action);
      setPasswordInput("");
      setPasswordError("");
      setShowPasswordModal(true);
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "admin") {
      setIsAuthorized(true);
      setShowPasswordModal(false);
      setPasswordError("");
      if (pendingAction) {
        pendingAction();
        setPendingAction(null);
      }
    } else {
      setPasswordError("Contraseña incorrecta. La contraseña por defecto es 'admin'.");
    }
  };

  // Default images: preloaded with high-fidelity generated images
  const [profileImage, setProfileImage] = useState<string>(defaultProfileImg);

  const [galleryImages, setGalleryImages] = useState([
    {
      id: "img1",
      src: defaultWorkImg1,
      title: "Fiscalización y Control en Sitio",
      category: "Construcción",
      description: "Supervisión activa del terreno, control de nivelaciones, compactación del suelo y verificación técnica de especificaciones de diseño en obras civiles."
    },
    {
      id: "img2",
      src: defaultWorkImg2,
      title: "Presentación de Planes de Inversión GAD",
      category: "Administración",
      description: "Ponencia técnica de planificación territorial, presupuestos institucionales y coordinación interinstitucional para proyectos de desarrollo local."
    },
    {
      id: "img3",
      src: defaultWorkImg3,
      title: "Inspección de Obras Públicas Municipales",
      category: "Construcción",
      description: "Revisión técnica de infraestructura urbana, pavimentación vial y sistemas de alcantarillado durante la administración de obras cantonales."
    },
    {
      id: "img4",
      src: defaultWorkImg4,
      title: "Mesas Técnicas de Contratación Estatal",
      category: "Reuniones",
      description: "Elaboración de términos de referencia (TDR) y pliegos precontractuales bajo el régimen de contratación del SERCOP en conjunto con equipos multidisciplinarios."
    }
  ]);

  // Handle uploading files for real-time replace (protected)
  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        requireAuth(() => {
          setProfileImage(dataUrl);
          showToast("¡Foto de perfil actualizada exitosamente!");
        });
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    }
  };

  const handleGalleryImageUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        requireAuth(() => {
          setGalleryImages((prev) =>
            prev.map((img) => (img.id === id ? { ...img, src: dataUrl } : img))
          );
          showToast("¡Imagen del portafolio actualizada!");
        });
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    }
  };

  const handleAddGalleryImage = (newImage: { title: string; category: string; description: string; src: string }) => {
    requireAuth(() => {
      const newId = `img_${Date.now()}`;
      setGalleryImages((prev) => [
        ...prev,
        {
          id: newId,
          ...newImage
        }
      ]);
      showToast("¡Nueva sección de fotografía creada! Sube la foto real en la tarjeta.");
    });
  };

  const handleDeleteGalleryImage = (id: string) => {
    requireAuth(() => {
      setGalleryImages((prev) => prev.filter((img) => img.id !== id));
      showToast("Fotografía removida del portafolio.");
    });
  };

  const showToast = (message: string) => {
    setSavedSuccessMessage(message);
    setTimeout(() => setSavedSuccessMessage(""), 4000);
  };

  const handleResetData = () => {
    requireAuth(() => {
      if (window.confirm("¿Estás seguro de que deseas restablecer la información original? Se perderán las ediciones hechas.")) {
        setData(initialResumeData);
        setProfileImage(defaultProfileImg);
        setScale(0.90);
        showToast("Datos restablecidos a la versión original.");
      }
    });
  };

  // HIGH FIDELITY PDF EXPORT ENGINE
  const handleDownloadPDF = async () => {
    const element = document.getElementById("cv-print-area");
    if (!element) return;

    // Modern CSS Color (OKLCH & OKLAB) replacement helper to prevent html2canvas color parsing crashes on Tailwind CSS v4 colors
    const oklchRegex = /oklch\(\s*([0-9.-]+%?)\s+([0-9.-]+%?)\s+([0-9.-]+(?:deg)?)(?:\s*\/\s*([0-9.-]+%?))?\s*\)/gi;
    const oklabRegex = /oklab\(\s*([0-9.-]+%?)\s+([0-9.-]+%?)\s+([0-9.-]+%?)(?:\s*\/\s*([0-9.-]+%?))?\s*\)/gi;
    
    const gamma = (x: number) => {
      return x <= 0.0031308
        ? 12.92 * x
        : 1.055 * Math.pow(Math.max(0, x), 1 / 2.4) - 0.055;
    };

    const convertLmsToRgb = (l_lms: number, m_lms: number, s_lms: number, a: number): string => {
      const l_cube = l_lms * l_lms * l_lms;
      const m_cube = m_lms * m_lms * m_lms;
      const s_cube = s_lms * s_lms * s_lms;

      const r_lin = +4.0767416621 * l_cube - 3.3077115913 * m_cube + 0.2309699292 * s_cube;
      const g_lin = -1.2684380046 * l_cube + 2.6097574011 * m_cube - 0.3413193965 * s_cube;
      const b_lin = -0.0041960863 * l_cube - 0.7034186147 * m_cube + 1.7076147010 * s_cube;

      const r = Math.min(255, Math.max(0, Math.round(gamma(r_lin) * 255)));
      const g = Math.min(255, Math.max(0, Math.round(gamma(g_lin) * 255)));
      const b = Math.min(255, Math.max(0, Math.round(gamma(b_lin) * 255)));

      return a === 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${a})`;
    };

    const replaceModernColors = (text: string): string => {
      if (!text || typeof text !== "string") return text;
      let result = text;

      // Replace oklch
      if (result.includes("oklch")) {
        result = result.replace(oklchRegex, (match, lStr, cStr, hStr, aStr) => {
          try {
            let l = parseFloat(lStr);
            if (lStr.includes("%")) l = l / 100;
            let c = parseFloat(cStr);
            if (cStr.includes("%")) c = c / 100;
            let h = parseFloat(hStr);
            let a = 1;
            if (aStr) {
              a = parseFloat(aStr);
              if (aStr.includes("%")) a = a / 100;
            }

            const hRad = (h * Math.PI) / 180;
            const a_lab = c * Math.cos(hRad);
            const b_lab = c * Math.sin(hRad);

            const l_lms = l + 0.3963377774 * a_lab + 0.2158037573 * b_lab;
            const m_lms = l - 0.1055613458 * a_lab - 0.0638541728 * b_lab;
            const s_lms = l - 0.0894841775 * a_lab - 1.2914855480 * b_lab;

            return convertLmsToRgb(l_lms, m_lms, s_lms, a);
          } catch (e) {
            return "rgb(120, 120, 120)";
          }
        });
      }

      // Replace oklab
      if (result.includes("oklab")) {
        result = result.replace(oklabRegex, (match, lStr, aStrVal, bStrVal, aStr) => {
          try {
            let l = parseFloat(lStr);
            if (lStr.includes("%")) l = l / 100;
            let a_lab = parseFloat(aStrVal);
            if (aStrVal.includes("%")) a_lab = a_lab / 100;
            let b_lab = parseFloat(bStrVal);
            if (bStrVal.includes("%")) b_lab = b_lab / 100;
            let a = 1;
            if (aStr) {
              a = parseFloat(aStr);
              if (aStr.includes("%")) a = a / 100;
            }

            const l_lms = l + 0.3963377774 * a_lab + 0.2158037573 * b_lab;
            const m_lms = l - 0.1055613458 * a_lab - 0.0638541728 * b_lab;
            const s_lms = l - 0.0894841775 * a_lab - 1.2914855480 * b_lab;

            return convertLmsToRgb(l_lms, m_lms, s_lms, a);
          } catch (e) {
            return "rgb(120, 120, 120)";
          }
        });
      }

      return result;
    };

    const originalGetComputedStyle = window.getComputedStyle;
    
    try {
      setIsGeneratingPdf(true);
      setPdfProgress("Preparando documento y resolviendo imágenes...");

      // Wait for all Google Fonts (Inter, Outfit, JetBrains Mono) to be fully loaded for maximum fidelity
      try {
        await document.fonts.ready;
      } catch (e) {
        console.warn("Fonts readiness check bypassed:", e);
      }

      // Intercept calls to getComputedStyle during html2canvas render to convert OKLCH & OKLAB values
      window.getComputedStyle = function(elt, pseudoElt) {
        const style = originalGetComputedStyle(elt, pseudoElt);
        return new Proxy(style, {
          get(target, prop) {
            const value = Reflect.get(target, prop);
            if (typeof value === "string") {
              return replaceModernColors(value);
            }
            if (typeof value === "function") {
              if (prop === "getPropertyValue") {
                return function(key: string) {
                  const val = target.getPropertyValue(key);
                  return replaceModernColors(val);
                };
              }
              return value.bind(target);
            }
            return value;
          }
        });
      };

      // Temporarily clear absolute transform scaling on the target container to capture at 100% scale
      const originalStyle = element.getAttribute("style") || "";
      
      // Force element to render at natural A4 size (width: 210mm, height: 297mm) without any scale transformation
      element.setAttribute("style", "width: 210mm; height: 297mm; transform: none !important; margin: 0; box-shadow: none;");

      setPdfProgress("Generando mapa de bits de alta resolución...");
      
      const canvas = await html2canvas(element, {
        scale: 2.5, // 2.5x upscale for razor-sharp vector-like typography and crisp image renders
        useCORS: true, // Allow cross-origin images to prevent blank areas
        logging: false,
        backgroundColor: "#ffffff",
        windowWidth: 794, // Standard A4 width at 96 DPI
        windowHeight: 1123, // Standard A4 height at 96 DPI
        onclone: (clonedDoc) => {
          // Inject custom CSS inside the cloned DOM specifically to handle html2canvas layout bugs and font clipping
          const overrideStyle = clonedDoc.createElement("style");
          overrideStyle.innerHTML = `
            /* Fix html2canvas subpixel text clipping and tracking truncation */
            #cv-print-area * {
              text-shadow: none !important;
              letter-spacing: normal !important;
              box-sizing: border-box !important;
            }
            /* Add safety padding to block elements to prevent bold/italic characters from getting cut off on the right edge */
            #cv-print-area span, #cv-print-area p, #cv-print-area h1, #cv-print-area h2, #cv-print-area h3 {
              padding-right: 2px !important;
              overflow: visible !important;
            }
            /* Prevent extreme squishing clipping from tight line heights */
            .leading-none {
              line-height: 1.15 !important;
            }
            .leading-tight {
              line-height: 1.25 !important;
            }
            /* Avoid word wrapping shifts */
            .whitespace-nowrap {
              white-space: nowrap !important;
            }
          `;
          clonedDoc.head.appendChild(overrideStyle);

          // Overwrite style elements inside the cloned document with resolved color values
          const styles = clonedDoc.querySelectorAll("style");
          styles.forEach((style) => {
            if (style.innerHTML) {
              style.innerHTML = replaceModernColors(style.innerHTML);
            }
          });

          const elementsWithInlineStyle = clonedDoc.querySelectorAll("[style]");
          elementsWithInlineStyle.forEach((el) => {
            const styleAttr = el.getAttribute("style");
            if (styleAttr) {
              el.setAttribute("style", replaceModernColors(styleAttr));
            }
          });
        }
      });

      setPdfProgress("Compilando PDF e integrando fuentes...");

      const imgData = canvas.toDataURL("image/jpeg", 1.0);
      
      // Initialize jsPDF with portrait, millimeters, A4 size
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true // Compress image streams inside PDF
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      // Fit the image perfectly to the dimensions of the A4 page
      pdf.addImage(imgData, "JPEG", 0, 0, pdfWidth, pdfHeight, undefined, "FAST");

      // Revert style transformations on screen
      element.setAttribute("style", originalStyle);

      setPdfProgress("Descargando archivo...");
      pdf.save(`Hoja_de_Vida_Johnny_Vera_Cedeno.pdf`);
      
      setIsGeneratingPdf(false);
      showToast("¡Tu hoja de vida se ha descargado correctamente como PDF de una página!");
    } catch (error) {
      console.error("PDF generation failed:", error);
      setIsGeneratingPdf(false);
      showToast("Error al exportar PDF. Por favor, inténtalo de nuevo.");
    } finally {
      // Always restore original getComputedStyle
      window.getComputedStyle = originalGetComputedStyle;
    }
  };

  return (
    <div className={`min-h-screen ${currentTheme.colors.bg} text-slate-800 font-sans pb-16 transition-colors duration-500`}>
      
      {/* PROFESSIONAL HERO APP HEADER */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-center">
          <h1 className="font-display font-extrabold text-lg sm:text-xl text-gray-900 tracking-tight text-center">
            Portafolio & CV PROFESIONAL
          </h1>
        </div>
      </header>

      {/* DYNAMIC ALERT BANNER */}
      {savedSuccessMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white text-xs font-semibold px-4.5 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-gray-800 animate-slide-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{savedSuccessMessage}</span>
        </div>
      )}

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex flex-col items-center justify-center w-full">
          
          {/* COMPACT CONTROL BAR */}
          <div className="w-full max-w-[210mm] flex flex-wrap items-center justify-between gap-4 bg-white border border-gray-100 rounded-2xl px-5 py-4 mb-6 shadow-sm no-print">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider font-display">Color:</span>
              <div className="flex items-center gap-2">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setCurrentTheme(t)}
                    className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                      currentTheme.id === t.id ? "scale-110 border-gray-900 shadow-md ring-2 ring-offset-2 ring-gray-200" : "border-gray-200 hover:scale-105"
                    }`}
                    title={t.name}
                    style={{ backgroundColor: t.colors.primary }}
                  >
                    {currentTheme.id === t.id && (
                      <Check className="w-3 h-3 text-white stroke-[3px]" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider font-display">Escala A4:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setScale(Math.max(0.7, scale - 0.05))}
                  className="w-7 h-7 rounded bg-gray-50 border border-gray-200 hover:bg-gray-100 flex items-center justify-center text-xs font-extrabold text-gray-600 transition-colors"
                  title="Reducir tamaño"
                >
                  -
                </button>
                <span className="text-xs font-mono font-bold text-gray-700 bg-gray-100 px-2.5 py-1 rounded">
                  {Math.round(scale * 100)}%
                </span>
                <button
                  onClick={() => setScale(Math.min(1.1, scale + 0.05))}
                  className="w-7 h-7 rounded bg-gray-50 border border-gray-200 hover:bg-gray-100 flex items-center justify-center text-xs font-extrabold text-gray-600 transition-colors"
                  title="Aumentar tamaño"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* A4 DOCUMENT STAGE CONTAINER */}
          <div className="w-full overflow-x-auto overflow-y-visible flex justify-center pb-4 scrollbar-thin scroll-smooth">
            <div className="flex justify-center" style={{ width: "210mm", height: `${297 * scale}mm` }}>
              <ResumeDocument
                data={data}
                themeColor={currentTheme.colors}
                scale={scale}
                isEditable={isEditable}
                onUpdateData={setData}
                profileImage={profileImage}
                onProfileImageUpload={handleProfileImageUpload}
              />
            </div>
          </div>



        </div>

        {/* PORTFOLIO ACCORDION / TABS SECTION (FULL WIDTH) */}
        <div className="max-w-7xl mx-auto mt-8">
          <PortfolioGallery
            data={data}
            themeColor={currentTheme.colors}
            galleryImages={galleryImages}
            onUploadImage={handleGalleryImageUpload}
            onAddGalleryImage={handleAddGalleryImage}
            onDeleteGalleryImage={handleDeleteGalleryImage}
          />
        </div>

      </main>

      {/* PDF Generation Overlay */}
      {isGeneratingPdf && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-sm z-50 flex flex-col items-center justify-center text-white animate-fade-in">
          <div className="bg-gray-900/90 rounded-2xl border border-gray-800 p-8 flex flex-col items-center max-w-sm w-full text-center shadow-2xl">
            {/* Spinning Indicator */}
            <div className="w-12 h-12 rounded-full border-4 border-blue-500 border-t-transparent animate-spin mb-4"></div>
            <h3 className="font-display font-bold text-lg text-white mb-1">Exportando Hoja de Vida</h3>
            <p className="text-xs text-gray-400 leading-normal">{pdfProgress}</p>
            <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden mt-5">
              <div className="bg-blue-500 h-full rounded-full animate-pulse" style={{ width: "80%" }}></div>
            </div>
            <p className="text-[10px] text-gray-500 mt-3 font-medium">Por favor, no cierres esta pestaña</p>
          </div>
        </div>
      )}

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4 animate-fade-in no-print">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 max-w-sm w-full relative transform scale-100 transition-all">
            <button
              onClick={() => {
                setShowPasswordModal(false);
                setPendingAction(null);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 mb-4 border border-amber-100">
                <Lock className="w-5 h-5" />
              </div>
              
              <h3 className="font-display font-bold text-gray-900 text-lg mb-1">Verificación de Administrador</h3>
              <p className="text-xs text-gray-500 mb-5 leading-normal">
                Esta acción requiere credenciales de acceso. Introduce la contraseña para editar.
              </p>
              
              <form onSubmit={handlePasswordSubmit} className="w-full">
                <div className="mb-4">
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Contraseña"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-center font-mono placeholder:font-sans"
                    autoFocus
                  />
                  {passwordError && (
                    <p className="text-[11px] text-red-500 font-medium mt-1.5">{passwordError}</p>
                  )}
                </div>
                
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-white text-xs font-bold transition-all shadow-md transform active:scale-95 cursor-pointer hover:opacity-95"
                  style={{ backgroundColor: currentTheme.colors.primary }}
                >
                  Confirmar Contraseña
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
