export interface PersonalInfo {
  name: string;
  idCard: string;
  email: string;
  address: string;
  title: string;
  phone: string;
  linkedin?: string;
  website?: string;
}

export interface WorkExperience {
  role: string;
  institution: string;
  period: string;
  description?: string;
  isCurrent?: boolean;
}

export interface AreaOfKnowledge {
  title: string;
  description: string;
}

export interface Certification {
  title: string;
  hours?: string;
  institution: string;
}

export interface Education {
  degree: string;
  institution: string;
  status?: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  profile: string;
  experience: WorkExperience[];
  skills: AreaOfKnowledge[];
  certifications: Certification[];
  education: Education[];
}

export const initialResumeData: ResumeData = {
  personalInfo: {
    name: "JOHNNY JAVIER VERA CEDEÑO",
    idCard: "1309823316",
    email: "johnny-v-c@hotmail.com",
    address: "Pedernales / Manabí / Ecuador",
    title: "Especialista en Contratación Pública & Administración Pública",
    phone: "+593 93 943 5958",
  },
  profile: "Especialista en Contratación Pública y Administración Pública, con amplia experiencia en la dirección y gestión de procesos de contratación estatal, administración contractual, infraestructura, obras públicas y fortalecimiento institucional. He desempeñado cargos directivos en Gobiernos Autónomos Descentralizados y entidades del Gobierno Central, liderando equipos multidisciplinarios, administrando contratos de alta complejidad y ejecutando proyectos de inversión pública orientados al desarrollo territorial. Mi experiencia integra el conocimiento jurídico-administrativo de la contratación pública con una sólida formación técnica en ingeniería, construcción, fiscalización y administración de obras, permitiéndome gestionar integralmente proyectos desde su planificación hasta su recepción definitiva, garantizando eficiencia, transparencia y cumplimiento de la normativa vigente.",
  experience: [
    {
      role: "Director Administrativo",
      institution: "GAD Flavio Alfaro",
      period: "Diciembre 2024 - Actualidad",
      description: "Dirección de los procesos administrativos, fortalecimiento institucional, optimización de recursos presupuestarios, coordinación interinstitucional y control interno alineado con los objetivos del GAD.",
      isCurrent: true
    },
    {
      role: "Especialista de Compras Públicas",
      institution: "GAD El Carmen",
      period: "Noviembre 2023 - Diciembre 2024",
      description: "Planificación, preparación, ejecución y control de procedimientos de contratación bajo el régimen de la LOSNCP. Gestión directa en el Portal de Compras Públicas y elaboración de pliegos precontractuales."
    },
    {
      role: "Contratista de Obras Civiles",
      institution: "Ejercicio Independiente",
      period: "Enero 2023 - Agosto 2023",
      description: "Ejecución, dirección técnica y aseguramiento de calidad en proyectos de infraestructura civil. Gestión de cronogramas y administración de recursos técnicos."
    },
    {
      role: "Coordinador Cantonal",
      institution: "Consejo Nacional Electoral (CNE) - Pedernales",
      period: "Febrero 2023 - Agosto 2023",
      description: "Planificación y coordinación operativa y logística de procesos electorales seccionales, presidenciales y consulta popular en el cantón Pedernales."
    },
    {
      role: "Residente de Obras Civiles (Supervisión y Ejecución)",
      institution: "Mantenimiento de Unidades Educativas",
      period: "Agosto 2021 - Noviembre 2021",
      description: "Supervisión técnica, ejecución de trabajos y control de calidad en el mantenimiento y adecuación de infraestructura educativa fiscal."
    },
    {
      role: "Contratista Independiente de Obras Civiles",
      institution: "Infraestructura Civil",
      period: "2020 - 2021",
      description: "Desarrollo y construcción de proyectos de infraestructura para el sector privado y fiscalización técnica de obras menores."
    },
    {
      role: "Director Nacional de Administración Contractual de Obras (Encargado)",
      institution: "Servicio de Contratación de Obras (SECOB)",
      period: "2020",
      description: "Gestión integral de contratos de obra pública nacional, administración de plazos, resolución de controversias contractuales y aprobación de planillas de avance."
    },
    {
      role: "Director Nacional de Fiscalización de Obras",
      institution: "Servicio de Contratación de Obras (SECOB)",
      period: "2020",
      description: "Dirección técnica y fiscalización nacional de proyectos de infraestructura pública, control financiero de contratos y aseguramiento del cumplimiento de especificaciones."
    },
    {
      role: "Director de Obras Públicas",
      institution: "GAD Municipal Pedernales",
      period: "2016 - Mayo 2019",
      description: "Planificación, ejecución, supervisión y fiscalización de todo el portafolio de obras de infraestructura pública del cantón Pedernales. Coordinación de equipos multidisciplinarios."
    }
  ],
  skills: [
    {
      title: "Contratación Pública y Compras Gubernamentales",
      description: "Amplia experiencia en planificación, preparación, ejecución y control de procedimientos LOSNCP. Gestión avanzada en el Portal de Compras Públicas, pliegos y fase precontractual."
    },
    {
      title: "Administración Pública y Gestión Institucional",
      description: "Fortalecimiento institucional, planificación estratégica, administración de recursos públicos, control presupuestario y cumplimiento de la normativa vigente del sector público."
    },
    {
      title: "Administración Contractual de Obras Públicas",
      description: "Gestión integral de contratos estatales, seguimiento técnico, control de plazos, aprobación de planillas, recepciones de obras y liquidación técnica-administrativa."
    },
    {
      title: "Infraestructura y Construcción de Obras",
      description: "Planificación, ejecución, supervisión y fiscalización de obras civiles, control de calidad, aseguramiento técnico y cumplimiento de especificaciones de ingeniería."
    },
    {
      title: "Dirección de Proyectos de Infraestructura",
      description: "Liderazgo técnico, control de avance físico-financiero, gestión de riesgos técnicos y coordinación de equipos multidisciplinarios en proyectos de gran escala."
    },
    {
      title: "Planificación y Desarrollo Territorial",
      description: "Formulación de proyectos de desarrollo local, ordenamiento territorial, inversión pública y fortalecimiento de gobiernos autónomos descentralizados (GADs)."
    },
    {
      title: "Liderazgo y Coordinación Interinstitucional",
      description: "Conducción de equipos técnicos, negociación, resolución de conflictos, y articulación efectiva de proyectos con entidades estatales y comunidades."
    }
  ],
  certifications: [
    {
      title: "TALLER PREVENCIÓN DE RIESGO LABORAL",
      hours: "40 horas",
      institution: "CONSAFETY"
    },
    {
      title: "TALLER CONTROL EN LAS FASES DE CONTRATACIÓN PÚBLICA",
      hours: "40 horas",
      institution: "CONTRALORÍA GENERAL DEL ESTADO"
    },
    {
      title: "PROGRAMA DE CONOCIMIENTO EN DESASTRES, REDUCCIÓN DE",
      hours: "136 horas",
      institution: "CORPORACIÓN INTERNACIONAL DEL PROGRAMA - JAPÓN"
    },
    {
      title: "TALLER DE COMPRAS PÚBLICAS PARA ELABORACIÓN DE OFERTAS",
      hours: "16 horas",
      institution: "MORÁN CONSULTORES"
    },
    {
      title: "CERTIFICACIÓN COMO OPERADOR DEL SISTEMA NACIONAL DE CONTRATACIÓN PÚBLICA",
      institution: "SERVICIO NACIONAL DE CONTRATACIÓN PÚBLICA (SERCOP)"
    },
    {
      title: "SEMINARIO FUNDAMENTOS DE CONTRATACIÓN PÚBLICA",
      institution: "SERVICIO NACIONAL DE CONTRATACIÓN PÚBLICA (SERCOP)"
    }
  ],
  education: [
    {
      degree: "INGENIERO CIVIL",
      institution: "UNIVERSIDAD TÉCNICA DE MANABÍ",
      status: "Título Profesional"
    },
    {
      degree: "MAESTRANTE EN GESTIÓN PÚBLICA Y BUEN GOBIERNO",
      institution: "UNIVERSIDAD TÉCNICA DE MANABÍ",
      status: "Instrucción Superior"
    }
  ]
};
