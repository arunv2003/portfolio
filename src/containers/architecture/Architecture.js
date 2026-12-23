import React, { useContext } from "react";
import "./Architecture.scss";
import { architectureSection } from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Architecture() {
  const { isDark } = useContext(StyleContext);

  if (!architectureSection.display) {
    return null;
  }

  const steps = architectureSection.steps || [];
  const renderRibbonItems = (prefix) =>
    steps.map((step, idx) => (
      <span className="arch-ribbon-item" key={`${prefix}-${idx}`}>
        <span className="arch-ribbon-star" aria-hidden="true">✦</span>
        <span className="arch-ribbon-text">
          0{step.step} {step.title} ({step.tech})
        </span>
      </span>
    ));

  return (
    <section
      className={`architecture-section ${isDark ? "dark-arch" : "light-arch"}`}
      id="architecture"
    >
      <div className="arch-ribbons-stage" aria-label="System Architecture & Engineering Flow">
        <div className="arch-ribbon arch-ribbon-orange">
          <div className="arch-ribbon-track track-left">
            <div className="arch-ribbon-group">{renderRibbonItems("o1")}</div>
            <div className="arch-ribbon-group" aria-hidden="true">{renderRibbonItems("o2")}</div>
          </div>
        </div>

        <div className="arch-ribbon arch-ribbon-black">
          <div className="arch-ribbon-track track-right">
            <div className="arch-ribbon-group">{renderRibbonItems("b1")}</div>
            <div className="arch-ribbon-group" aria-hidden="true">{renderRibbonItems("b2")}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
