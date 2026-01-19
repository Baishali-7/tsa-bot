import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Workflow from "../components/Workflow";
import Dashboard from "../components/Dashboard";
import Infrastructure from "../components/Infrastructure";
import Comparison from "../components/Comparison";
import { WorkflowPreview } from "../components/AI";
import Contact from "../components/Contact";
import BotAssistant from "../components/bot";
import Footer from "../components/Footer";
import InteractiveScanDemo from "../components/Interactive";

const Preview = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Workflow />
      <InteractiveScanDemo />
      <Dashboard />
      <Infrastructure />

      <Comparison />
      <Contact />
      <Footer />
      <BotAssistant />
    </div>
  );
};

export default Preview;
