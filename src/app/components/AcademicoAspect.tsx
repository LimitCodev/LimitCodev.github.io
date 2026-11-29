import { useState } from 'react';
import { Language, localized } from '../../utils/translations';
import { SortSelector } from './SortSelector';

interface AcademicoAspectProps {
  isDark: boolean;
  language: Language;
  t: (key: string) => string;
}

export function AcademicoAspect({ isDark, language, t }: AcademicoAspectProps) {
  const [sortBy, setSortBy] = useState<'date' | 'relevance'>('date');

  const searchResults = [
    {
      title: localized("Universidad Nacional del Callao - Ingeniería de Sistemas", "Universidad Nacional del Callao - Systems Engineering"),
      url: "unac.edu.pe",
      year: "2024 - 2028",
      description: localized("Cursando el grado de Bachiller, fin esperado en 2028. Tercio Superior en la Escuela Profesional de Ingeniería de Sistemas.", "Bachelor's degree in progress, expected 2028. Top third of the School of Systems Engineering."),
    },
    {
      title: localized("Logro - Finalista de Jump Chile 2026", "Achievement - Finalist, Jump Chile 2026"),
      url: "Centro de Innovación UC Anacleto Angelini",
      year: "Nov 2026",
      description: localized("Con BlueTalk: 3.er lugar en la semifinal y top 10 en la final presencial en Santiago, entre 20 equipos internacionales. Único equipo peruano, con estudiantes de la UNI, la UNMSM y la UNAC.", "With BlueTalk: 3rd place in the semifinal and top 10 at the in-person final in Santiago, among 20 international teams. The only Peruvian team, with students from UNI, UNMSM and UNAC."),
    },
    {
      title: localized("Logro - Global Nominee (NASA Space Apps Challenge 2026)", "Achievement - Global Nominee (NASA Space Apps Challenge 2026)"),
      url: "spaceappschallenge.org",
      year: "Nov 2026",
      description: localized("Detective del Perú fue nominado por la sede de la Universidad Continental para la evaluación global.", "Detective del Perú was nominated by the Universidad Continental local event for global judging."),
    },
    {
      title: localized("Logro - Finalista del Reto Callao Tech", "Achievement - Finalist, Reto Callao Tech"),
      url: "Congreso de la República del Perú (CCIT)",
      year: "Jul 2026",
      description: localized("Finalista con VigiaCallao y certificado de reconocimiento de la Comisión de Ciencia, Innovación y Tecnología.", "Finalist with VigiaCallao, with a certificate of recognition from the Science, Innovation and Technology Committee."),
    },
    {
      title: localized("Logro - Galactic Problem Solver (NASA Space Apps Challenge)", "Achievement - Galactic Problem Solver (NASA Space Apps Challenge)"),
      url: "spaceappschallenge.org",
      year: "Oct 2025",
      description: localized("Certificado por participar con Chica del Clima, un dashboard de calidad del aire.", "Certificate for taking part with Chica del Clima, an air-quality dashboard."),
    },
    {
      title: localized("Participaciones - HACK[CIS] UNI y Torneo Peruano de Programación", "Participation - HACK[CIS] UNI and Peruvian Programming Tournament"),
      url: "IEEE CIS UNI · UPC",
      year: "Jul - Nov 2025",
      description: localized("Participante en la HACK[CIS] UNI (noviembre de 2025) y en el Torneo Peruano de Programación de la UPC (julio de 2025).", "Participant at HACK[CIS] UNI (November 2025) and at the UPC Peruvian Programming Tournament (July 2025)."),
    },
    {
      title: localized("Gestión de Proyectos basados en PMBOK 8va Edición", "Project Management based on PMBOK 8th Edition"),
      url: "CIP · Netcrum",
      year: "2026",
      description: localized("Curso del CIP y módulos de aprendizaje de Netcrum: Principios, Dominios de Desempeño y Procesos.", "CIP course and Netcrum learning modules: Principles, Performance Domains and Processes."),
    },
    {
      title: localized("Especialización en Data Analytics", "Data Analytics Specialisation"),
      url: "Netzun",
      year: "2025",
      description: localized("Incluye Power BI (básico, intermedio y avanzado), Power Query, Power Pivot, Big Data, Business Analytics, SQL, Access, Estadística para IA, Python para Data Science, R y GCP.", "Includes Power BI (basic, intermediate and advanced), Power Query, Power Pivot, Big Data, Business Analytics, SQL, Access, Statistics for AI, Python for Data Science, R and GCP."),
    },
    {
      title: localized("Bootcamp Azure AI Engineer Associate", "Azure AI Engineer Associate Bootcamp"),
      url: "Código Facilito",
      year: "2025",
      description: localized("Bootcamp de preparación en soluciones de inteligencia artificial sobre Microsoft Azure.", "Preparation bootcamp on artificial intelligence solutions on Microsoft Azure."),
    },
    {
      title: localized("Primeros Pasos en GCP", "First Steps on GCP"),
      url: "BigData Academy",
      year: "2025",
      description: localized("Curso introductorio de Google Cloud Platform.", "Introductory Google Cloud Platform course."),
    },
    {
      title: localized("CTIC-UNI - Programación, Bases de Datos y Ciberseguridad", "CTIC-UNI - Programming, Databases and Cybersecurity"),
      url: "CTIC-UNI",
      year: "2024 - 2025",
      description: localized("Programación en Python Intermedio (2025), Ciberseguridad Pentesting Contra Aplicaciones Web (2024) y SQL Server Base de Datos 2 (2024).", "Intermediate Python Programming (2025), Web Application Penetration Testing (2024) and SQL Server Databases 2 (2024)."),
    },
    {
      title: localized("Platzi - Frontend y Control de Versiones", "Platzi - Frontend and Version Control"),
      url: "Platzi",
      year: "2025",
      description: localized("Curso Frontend Developer y Curso de Git y GitHub.", "Frontend Developer course and Git and GitHub course."),
    },
  ];

  return (
    <div className={`max-w-4xl mx-auto px-8 py-8 ${isDark ? 'text-white' : 'text-black'}`}>
      <SortSelector isDark={isDark} sortBy={sortBy} onSortChange={setSortBy} t={t} />
      
      <div className="space-y-8">
        {searchResults.map((result, index) => (
          <div key={index} className="mb-8">
            {/* URL */}
            <div className="flex items-center gap-2 mb-1">
              <div className={`text-sm ${isDark ? 'text-[#bdc1c6]' : 'text-gray-700'}`}>
                {result.url}
              </div>
            </div>
            
            {/* Title */}
            <div className={`text-xl ${isDark ? 'text-[#8ab4f8]' : 'text-[#1a0dab]'} hover:underline cursor-pointer block mb-2`}>
              {result.title[language]}
              {result.year && (
                <span className={`ml-2 text-sm ${isDark ? 'text-[#9aa0a6]' : 'text-gray-600'}`}>
                  [{result.year}]
                </span>
              )}
            </div>
            
            {/* Description */}
            <p className={`text-sm ${isDark ? 'text-[#bdc1c6]' : 'text-gray-700'}`}>
              {result.description[language]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}