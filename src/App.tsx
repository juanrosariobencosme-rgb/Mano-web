/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WhatIsSection } from './components/WhatIsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { BenefitsSection } from './components/BenefitsSection';
import { AppShowcaseSection } from './components/AppShowcaseSection';
import { DownloadSection } from './components/DownloadSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-dvh flex flex-col bg-[#FAF8F5] text-[#343A40]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <WhatIsSection />
        <HowItWorksSection />
        <BenefitsSection />
        <AppShowcaseSection />
        <DownloadSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
