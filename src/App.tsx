import React from 'react';
import {
  Badge,
  Button,
  Card,
  Subtitle1,
  Text,
  Title1,
  Title2
} from '@fluentui/react-components';
import {
  ArrowRight24Regular,
  BookOpen24Regular,
  Building24Regular,
  CheckmarkCircle24Regular,
  Database24Regular,
  Globe24Regular,
  Lightbulb24Regular,
  Microscope24Regular,
  ShieldCheckmark24Regular,
  Sparkle24Regular,
  Bot24Regular,
  Flow24Regular
} from '@fluentui/react-icons';

import { BrowserRouter, Routes, Route } from "react-router-dom";


import Header from "./Components/Header";
import HeroSection from "./Components/HeroSection";
import ValueBand from "./Components/ValueBand";
import UseCasesSection from "./Components/UseCasesSection";
import LogoBand from "./Components/LogoBand";
import ThreeColumnSection from "./Components/ThreeColumnSection";
import CTASection from "./Components/CTASection";
import Footer from "./Components/Footer";

// Unterseiten (du legst sie gleich an)
import Prozessmanagement from "./Pages/Prozessmanagement";
import Unternehmenswissen from "./Pages/Unternehmenswissen";
import KIAgenten from "./Pages/KIAgenten";
import Microsoft365 from "./Pages/Microsoft365";
import Branchen from "./Pages/Produkte";
import Ressourcen from "./Pages/Ressourcen";
import UeberUns from "./Pages/UeberUns";
import Demo from "./Pages/Demo";
import Contact from "./Pages/Contact";
import Datenschutzbestimmungen from "./Pages/Datenschutzbestimmungen";
import Impressum from "./Pages/Impressum";
import PrivacyPolicySemTalkOnline from "./Pages/PrivacyPolicySemTalkOnline";
import SemTalkOnlineTeamsApp from "./Pages/SemTalkOnlineTeamsApp";
import TermsOfServiceSemTalkOnline from "./Pages/TermsOfServiceSemTalkOnline";
import NutzungsbestimmungenSemTalkOnline from "./Pages/NutzungsbestimmungenSemTalkOnline";
import SemtalkOnlineDocumentationAndSupport from "./Pages/SemtalkOnlineDocumentationAndSupport";
import Produkte from './Pages/Produkte';





// Datentypen
type NavItem = {
  label: string;
  path: string;
};

type Benefit = {
  icon: React.ReactNode;
  title: string;
  text: string;
};

type UseCase = {
  title: string;
  text: string;
  icon: React.ReactNode;
};

type Resource = {
  kind: string;
  title: string;
  date: string;
};


// Navigationseinträge
export const navItems: NavItem[] = [
  { label: 'Prozessmanagement', path: '/prozessmanagement' },
  { label: 'Unternehmenswissen', path: '/unternehmenswissen' },
  { label: 'KI-Agenten', path: '/ki-agenten' },
  { label: 'Microsoft 365', path: '/semtalk-online-teams-app' }, // ← NEU
  { label: 'Produkte', path: '/produkte' },
  { label: 'Ressourcen', path: '/ressourcen' }
];



// Benefits
export const benefits: Benefit[] = [
  {
    icon: <Flow24Regular />,
    title: 'Prozesse im Mittelpunkt',
    text: 'Modellieren Sie Abläufe konsistent und verbinden Sie sie mit Wissen, Rollen und Daten.'
  },
  {
    icon: <BookOpen24Regular />,
    title: 'Wissen strukturieren',
    text: 'Machen Sie Begriffe, Regeln und Informationen auffindbar und für Teams nutzbar.'
  },
  {
    icon: <Bot24Regular />,
    title: 'KI-Agenten kontextualisieren',
    text: 'Geben Sie Assistenten und Automatisierungen den richtigen fachlichen Kontext.'
  },
  {
    icon: <ShieldCheckmark24Regular />,
    title: 'Governance und Compliance',
    text: 'Schaffen Sie Transparenz, Nachvollziehbarkeit und auditierbare Strukturen.'
  },
  {
    icon: <Database24Regular />,
    title: 'Mit Systemen verbinden',
    text: 'Verknüpfen Sie Microsoft 365, Fachanwendungen und Unternehmensdaten.'
  }
];


// Use Cases
export const useCases: UseCase[] = [
  {
    icon: <Flow24Regular />,
    title: 'Prozessmanagement',
    text: 'Modellieren, analysieren und verbessern Sie Geschäftsprozesse mit einer klaren Wissensbasis.'
  },
  {
    icon: <Building24Regular />,
    title: 'Enterprise Architecture',
    text: 'Verknüpfen Sie Prozesse, Anwendungen und Informationen in einem konsistenten Bild.'
  },
  {
    icon: <BookOpen24Regular />,
    title: 'Wissensmanagement',
    text: 'Zentralisieren Sie Unternehmenswissen, Dokumente und Begriffe für bessere Auffindbarkeit.'
  },
  {
    icon: <Bot24Regular />,
    title: 'KI & Automatisierung',
    text: 'Ermöglichen Sie intelligente Workflows, RAG-Szenarien und assistierte Arbeit.'
  },
  {
    icon: <ShieldCheckmark24Regular />,
    title: 'Compliance & Risiko',
    text: 'Unterstützen Sie regulierte Abläufe mit klaren Verantwortlichkeiten und Nachweisen.'
  }
];


// Ressourcen
export const resources: Resource[] = [
  {
    kind: 'Messen',
    title: 'Aktuelle Veranstaltungen & Branchenevents',
    date: '2026'
  },
  {
    kind: 'Whitepaper',
    title: 'Whitepaper: Semtalk® in Microsoft 365: Prozesswissen nativ integriert',
    date: 'Oktober 2026'
  },
  {
    kind: 'Aktuelles',
    title: 'Webinar: KI und Geschäftsprozesse',
    date: '17. November 2026'
  }
];



// App-Komponente
class App extends React.Component {
  render() {
    return (
      <BrowserRouter>
        <div className="semtalk-page">
          <Header />

          <main>
            <Routes>

              {/* Startseite */}
              <Route
                path="/"
                element={
                  <>
                    <HeroSection />
                    <ValueBand />
                    {/* <UseCasesSection /> */}
                    {/* <LogoBand /> */}
                    {/* <ThreeColumnSection /> */}
                    <CTASection />
                  </>
                }
              />

              {/* Unterseiten */}
              <Route path="/prozessmanagement" element={<Prozessmanagement />} />
              <Route path="/unternehmenswissen" element={<Unternehmenswissen />} />
              <Route path="/ki-agenten" element={<KIAgenten />} />
              <Route path="/microsoft-365" element={<Microsoft365 />} />
              <Route path="/produkte" element={<Produkte />} />
              <Route path="/ressourcen" element={<Ressourcen />} />
              <Route path="/ueber-uns" element={<UeberUns />} />
              <Route path="/demo" element={<Demo />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/datenschutz" element={<Datenschutzbestimmungen />} />
              <Route path="/en/terms-of-service-semtalk-online" element={<TermsOfServiceSemTalkOnline />} />
              <Route path="/nutzungsbestimmungen-semtalk-online" element={<NutzungsbestimmungenSemTalkOnline />} />
              <Route path="/impressum" element={<Impressum />} />

              <Route
                path="/en/privacy-policy-semtalk-online-in-microsoft365"
                element={<PrivacyPolicySemTalkOnline />}
              />

              <Route
                path="/semtalk-online-teams-app"
                element={<SemTalkOnlineTeamsApp />}
              />

              <Route
                path="/terms-of-service-semtalk-online"
                element={<TermsOfServiceSemTalkOnline />}
              />

              <Route
                path="/semtalk-online-documentation-and-support"
                element={<SemtalkOnlineDocumentationAndSupport />}
              />



            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    );
  }
}

export default App;
