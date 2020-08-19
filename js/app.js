/**
 * scientific-calculation-auditor (SCA) - Controlador Principal / Main Application Controller
 * Gestiona UI, pestañas, auditoría en vivo, planillas, notebooks, consola CLI,
 * dictamen formal Boxmark y conmutador bilingüe ES / EN 100% offline.
 */

const UI_STRINGS = {
  es: {
    pageTitle: "Scientific Calculation Auditor (SCA) - Cadena de Evidencia y Trazabilidad",
    orgTag: "Boxmark Leather Argentina S.A. | Depto. de Metrología & Auditoría",
    artifactLabel: "Artefacto:",
    auditingStatus: "Auditando...",
    printTitle: "Imprimir Dictamen Oficial o Exportar a PDF",
    printBtn: "Imprimir / PDF",
    exportJsonTitle: "Exportar reporte de auditoría en JSON",
    resetTitle: "Restablecer valores del artefacto",
    tabPython: "Auditor Python",
    tabSpreadsheet: "Auditor Planillas (XLSX)",
    tabNotebook: "Auditor Notebooks (IPYNB)",
    tabGraph: "Cadena de Evidencia (DAG)",
    tabReport: "Dictamen Formal Boxmark",
    tabTerminal: "Consola CLI sca",
    tabTheory: "Tratado de Metrología",
    scoreTitle: "Índice de Cadena de Evidencia",
    scoreSubtitle: "Calidad global de trazabilidad, rigor dimensional, precisión y reproducibilidad.",
    pillarProvenance: "Trazabilidad / Procedencia (35%)",
    pillarDimensionality: "Rigor Dimensional (25%)",
    pillarPrecision: "Integridad Numérica (20%)",
    pillarReproducibility: "Reproducibilidad / Estado (20%)",
    approvalCriteriaLabel: "Criterio de Aprobación:",
    approvalCriteriaText: "Índice ≥ 75% para habilitar memorias de cálculo en ingeniería de planta.",
    pythonEditorTitle: "Editor de Código a Auditar",
    auditNowBtn: "Auditar Código Ahora",
    findingsTitle: "Hallazgos y No Conformidades Detectadas",
    spreadsheetTitle: "Visor de Planilla de Cálculo Industrial",
    legendOverride: "Override Manual",
    legendHiddenConst: "Constante Oculta / Link",
    showFormulasBtn: "Ver Fórmulas (=...)",
    showValuesBtn: "Ver Valores Numéricos",
    notebookTitle: "Celdas del Jupyter Notebook",
    runCleanNotebookBtn: "Reiniciar Kernel y Re-ejecutar Limpio",
    graphTitle: "Grafo de Cadena de Evidencia (Lineage de Datos)",
    legendBrokenLink: "Enlace Roto (Sin Procedencia)",
    legendTraceable: "Trazable",
    cliTitlebar: "sca consola interactiva -- audit-station-01",
    cliPlaceholder: "Escribí un comando ('help', 'sca audit steam', 'sca score', 'sca rules')...",
    noFindingsTitle: "Cero no conformidades detectadas.",
    noFindingsBody: "El cálculo preserva la cadena de evidencia y trazabilidad completa.",
    linePrefix: "Línea",
    suggestionLabel: "Sugerencia de Remediación:",
    outOfOrderBadge: "⚠ FUERA DE SECUENCIA (Hidden State)",
    unexecutedBadge: "ℹ NO EJECUTADA",
    cliInit: "scientific-calculation-auditor CLI v1.6.0 inicializada.",
    cliHint: "Escribí 'help' para explorar comandos disponibles.",
    cliLoaded: "Artefacto cargado:",
    cliReproduceDone: "[SCA REPRODUCE] Kernel reiniciado. Re-ejecución limpia completada (Celdas 1 a 5 ordenadas).",
    cliHelpHeader: "Comandos disponibles de sca CLI:",
    cliHelpAudit: "  sca audit [pump|steam|spreadsheet|notebook] : Auditar un artefacto",
    cliHelpScore: "  sca score                                    : Ver índice de cadena de evidencia",
    cliHelpRules: "  sca rules                                    : Listar catálogo de reglas activas",
    cliHelpRepro: "  sca reproduce                                : Simular re-ejecución limpia de notebook",
    cliHelpDemo: "  sca demo                                     : Ejecutar demo completa de auditoría",
    cliHelpClear: "  clear                                        : Limpiar la pantalla de la consola",
    cliUnknown: (cmd) => `Comando '${cmd}' no reconocido. Escribí 'help' para ver las opciones.`,
    cliUnknownSub: (sub) => `Subcomando sca '${sub}' no reconocido.`,
    cliAuditComplete: (n, idx, v) => `[AUDIT COMPLETE] ${n} hallazgos encontrados. Índice: ${idx}% (${v})`,
    cliScoreHeader: "--- Índice de Cadena de Evidencia ---",
    cliScoreProv: "  Trazabilidad:     ",
    cliScoreDim: "  Dimensionalidad:  ",
    cliScorePrec: "  Integridad Num.:  ",
    cliScoreRepro: "  Reproducibilidad: ",
    cliScoreGlobal: "  Score Global:     ",
    cliRulesHeader: "--- Catálogo de Reglas SCA ---",
    cliDemoStart: "[DEMO] Auditando código con números mágicos y conversiones inline...",
    cliDemoClean: "[DEMO] Artefacto refactorizado a estándar defendible ASME B31.1 cargado."
  },
  en: {
    pageTitle: "Scientific Calculation Auditor (SCA) - Chain of Evidence & Traceability",
    orgTag: "Boxmark Leather Argentina S.A. | Metrology & Audit Dept.",
    artifactLabel: "Artifact:",
    auditingStatus: "Auditing...",
    printTitle: "Print Formal Memorandum or Export to PDF",
    printBtn: "Print / PDF",
    exportJsonTitle: "Export audit report as JSON",
    resetTitle: "Reset artifact to initial state",
    tabPython: "Python Auditor",
    tabSpreadsheet: "Spreadsheet Auditor (XLSX)",
    tabNotebook: "Notebook Auditor (IPYNB)",
    tabGraph: "Chain of Evidence (DAG)",
    tabReport: "Formal Boxmark Report",
    tabTerminal: "CLI Console sca",
    tabTheory: "Metrology Treatise",
    scoreTitle: "Chain of Evidence Index",
    scoreSubtitle: "Overall score across provenance, dimensional rigor, precision, and reproducibility.",
    pillarProvenance: "Traceability / Provenance (35%)",
    pillarDimensionality: "Dimensional Rigor (25%)",
    pillarPrecision: "Numerical Integrity (20%)",
    pillarReproducibility: "Reproducibility / State (20%)",
    approvalCriteriaLabel: "Approval Criterion:",
    approvalCriteriaText: "Index ≥ 75% required to approve plant engineering calculation sheets.",
    pythonEditorTitle: "Code Editor Under Audit",
    auditNowBtn: "Audit Code Now",
    findingsTitle: "Detected Findings & Non-Conformities",
    spreadsheetTitle: "Industrial Spreadsheet Viewer",
    legendOverride: "Manual Override",
    legendHiddenConst: "Hidden Constant / Link",
    showFormulasBtn: "Show Formulas (=...)",
    showValuesBtn: "Show Numeric Values",
    notebookTitle: "Jupyter Notebook Cells",
    runCleanNotebookBtn: "Restart Kernel & Clean Re-run",
    graphTitle: "Chain of Evidence Graph (Data Lineage)",
    legendBrokenLink: "Broken Link (No Provenance)",
    legendTraceable: "Traceable",
    cliTitlebar: "sca interactive console -- audit-station-01",
    cliPlaceholder: "Type a command ('help', 'sca audit steam', 'sca score', 'sca rules')...",
    noFindingsTitle: "Zero non-conformities detected.",
    noFindingsBody: "The calculation preserves a complete, defensible chain of evidence.",
    linePrefix: "Line",
    suggestionLabel: "Remediation Suggestion:",
    outOfOrderBadge: "⚠ OUT OF ORDER (Hidden State)",
    unexecutedBadge: "ℹ UNEXECUTED",
    cliInit: "scientific-calculation-auditor CLI v1.6.0 initialized.",
    cliHint: "Type 'help' to explore available commands.",
    cliLoaded: "Artifact loaded:",
    cliReproduceDone: "[SCA REPRODUCE] Kernel restarted. Clean re-execution completed (Cells 1 to 5 in order).",
    cliHelpHeader: "Available sca CLI commands:",
    cliHelpAudit: "  sca audit [pump|steam|spreadsheet|notebook] : Audit an artifact",
    cliHelpScore: "  sca score                                    : Show Chain of Evidence Index",
    cliHelpRules: "  sca rules                                    : List active rule catalog",
    cliHelpRepro: "  sca reproduce                                : Simulate clean notebook re-execution",
    cliHelpDemo: "  sca demo                                     : Run full audit demo",
    cliHelpClear: "  clear                                        : Clear console output",
    cliUnknown: (cmd) => `Command '${cmd}' not recognized. Type 'help' to see available options.`,
    cliUnknownSub: (sub) => `Unknown sca subcommand '${sub}'.`,
    cliAuditComplete: (n, idx, v) => `[AUDIT COMPLETE] ${n} findings detected. Index: ${idx}% (${v})`,
    cliScoreHeader: "--- Chain of Evidence Index ---",
    cliScoreProv: "  Provenance:       ",
    cliScoreDim: "  Dimensionality:   ",
    cliScorePrec: "  Num. Integrity:   ",
    cliScoreRepro: "  Reproducibility:  ",
    cliScoreGlobal: "  Overall Score:    ",
    cliRulesHeader: "--- SCA Rule Catalog ---",
    cliDemoStart: "[DEMO] Auditing code with magic numbers and inline conversions...",
    cliDemoClean: "[DEMO] Refactored artifact compliant with ASME B31.1 loaded."
  }
};
document.addEventListener("DOMContentLoaded", () => {
  const engine = new ScaEngine();
  let currentLang = "es";
  let currentPresetKey = "python_pump_broken";
  let activePreset = SCA_PRESETS[currentPresetKey];
  let currentReport = null;
  let evidenceGraph = null;

  const presetSelect = document.getElementById("preset-select");
  const tabButtons = document.querySelectorAll(".nav-tab-btn");
  const tabPanes = document.querySelectorAll(".tab-pane");
  const langButtons = document.querySelectorAll(".lang-btn");
  const pythonTextarea = document.getElementById("python-code-editor");
  const btnAuditPython = document.getElementById("btn-audit-python");
  const findingsList = document.getElementById("findings-list-container");
  const graphContainer = document.getElementById("evidence-graph-container");
  const formalReportContainer = document.getElementById("formal-report-container");
  const cliInput = document.getElementById("cli-input");
  const cliOutput = document.getElementById("cli-output");

  const metricOverall = document.getElementById("metric-overall-index");
  const metricVerdict = document.getElementById("metric-verdict-badge");
  const metricProvenance = document.getElementById("metric-provenance-bar");
  const metricDimensionality = document.getElementById("metric-dimensionality-bar");
  const metricPrecision = document.getElementById("metric-precision-bar");
  const metricReproducibility = document.getElementById("metric-reproducibility-bar");

  const spreadsheetTable = document.getElementById("spreadsheet-grid");
  const notebookContainer = document.getElementById("notebook-cells-list");
  const btnToggleFormulas = document.getElementById("btn-toggle-formulas");
  const btnRunCleanNotebook = document.getElementById("btn-run-clean-notebook");
  let showFormulas = false;

  const t = () => UI_STRINGS[currentLang];
  const presetTitle = (p) => (currentLang === "en" && p.title_en ? p.title_en : p.title);
  const presetDiscipline = (p) => (currentLang === "en" && p.discipline_en ? p.discipline_en : p.discipline);

  if (graphContainer) {
    evidenceGraph = new EvidenceGraphRenderer(graphContainer);
  }

  function populatePresets() {
    if (!presetSelect) return;
    presetSelect.innerHTML = "";
    Object.keys(SCA_PRESETS).forEach(key => {
      const p = SCA_PRESETS[key];
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = `[${p.type.toUpperCase()}] ${presetTitle(p)}`;
      if (key === currentPresetKey) opt.selected = true;
      presetSelect.appendChild(opt);
    });
  }

  if (presetSelect) {
    populatePresets();
    presetSelect.addEventListener("change", (e) => {
      loadPreset(e.target.value);
    });
  }

  function renderMathIfAvailable(rootEl) {
    if (typeof window.renderMathInElement === "function" && rootEl) {
      try {
        window.renderMathInElement(rootEl, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\(", right: "\\)", display: false }
          ],
          throwOnError: false
        });
      } catch (_) {}
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "es";
    const s = t();

    document.documentElement.lang = currentLang;
    document.title = s.pageTitle;

    langButtons.forEach(btn => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (s[key]) el.textContent = s[key];
    });

    document.querySelectorAll("[data-i18n-title]").forEach(el => {
      const key = el.dataset.i18nTitle;
      if (s[key]) el.title = s[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if (s[key]) el.placeholder = s[key];
    });

    document.querySelectorAll("[data-lang-block]").forEach(el => {
      el.hidden = el.dataset.langBlock !== currentLang;
    });

    if (btnToggleFormulas) {
      btnToggleFormulas.textContent = showFormulas ? s.showValuesBtn : s.showFormulasBtn;
    }

    populatePresets();
    renderSpreadsheetGrid();
    renderNotebookCells();
    runAudit();
    renderMathIfAvailable(document.getElementById("tab-teoria"));
  }

  langButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.tab;
      tabButtons.forEach(b => b.classList.remove("active"));
      tabPanes.forEach(p => p.classList.remove("active"));

      btn.classList.add("active");
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add("active");
        if (targetId === "tab-evidence-graph" && evidenceGraph && currentReport) {
          setTimeout(() => evidenceGraph.render(currentReport, currentLang), 50);
        }
        if (targetId === "tab-teoria") {
          renderMathIfAvailable(targetPane);
        }
      }
    });
  });

  document.getElementById("btn-print-report")?.addEventListener("click", () => {
    window.print();
  });

  document.getElementById("btn-export-json")?.addEventListener("click", () => {
    exportJsonReport();
  });

  document.getElementById("btn-reset-preset")?.addEventListener("click", () => {
    loadPreset(currentPresetKey);
  });

  if (btnAuditPython) {
    btnAuditPython.addEventListener("click", () => {
      runAudit();
    });
  }

  if (btnToggleFormulas) {
    btnToggleFormulas.addEventListener("click", () => {
      showFormulas = !showFormulas;
      btnToggleFormulas.textContent = showFormulas ? t().showValuesBtn : t().showFormulasBtn;
      renderSpreadsheetGrid();
    });
  }

  if (btnRunCleanNotebook) {
    btnRunCleanNotebook.addEventListener("click", () => {
      if (activePreset.type === "notebook") {
        activePreset.cells.forEach((c, idx) => {
          c.exec_count = idx + 1;
        });
        appendCliMessage(t().cliReproduceDone, "success");
        renderNotebookCells();
        runAudit();
      }
    });
  }

  function loadPreset(presetKey) {
    currentPresetKey = presetKey;
    activePreset = JSON.parse(JSON.stringify(SCA_PRESETS[presetKey]));

    if (activePreset.type === "python") {
      if (pythonTextarea) pythonTextarea.value = activePreset.code;
      document.querySelector('[data-tab="tab-python"]')?.click();
    } else if (activePreset.type === "spreadsheet") {
      renderSpreadsheetGrid();
      document.querySelector('[data-tab="tab-spreadsheet"]')?.click();
    } else if (activePreset.type === "notebook") {
      renderNotebookCells();
      document.querySelector('[data-tab="tab-notebook"]')?.click();
    }

    runAudit();
    appendCliMessage(`${t().cliLoaded} [${presetTitle(activePreset)}]`, "sys");
  }

  function runAudit() {
    if (activePreset.type === "python") {
      const code = pythonTextarea ? pythonTextarea.value : activePreset.code;
      currentReport = engine.auditPythonCode(code, activePreset.filename, currentLang);
    } else if (activePreset.type === "spreadsheet") {
      currentReport = engine.auditSpreadsheet(activePreset, activePreset.filename, currentLang);
    } else if (activePreset.type === "notebook") {
      currentReport = engine.auditNotebook(activePreset, activePreset.filename, currentLang);
    }

    updateMetricsUI();
    renderFindingsList();
    renderFormalReport();

    if (evidenceGraph && currentReport) {
      evidenceGraph.render(currentReport, currentLang);
    }
  }

  function updateMetricsUI() {
    if (!currentReport) return;
    const m = currentReport.metrics;

    if (metricOverall) {
      metricOverall.textContent = `${m.overallIndex}%`;
      metricOverall.style.color = m.overallIndex >= 75 ? "#10b981" : m.overallIndex >= 50 ? "#f59e0b" : "#ef4444";
    }

    if (metricVerdict) {
      metricVerdict.textContent = m.verdict;
      metricVerdict.className = `status-pill-badge ${m.overallIndex >= 75 ? 'pill-pass' : m.overallIndex >= 50 ? 'pill-warn' : 'pill-fail'}`;
    }

    updateBar(metricProvenance, m.provenance);
    updateBar(metricDimensionality, m.dimensionality);
    updateBar(metricPrecision, m.precision);
    updateBar(metricReproducibility, m.reproducibility);
  }

  function updateBar(el, val) {
    if (!el) return;
    el.style.width = `${val}%`;
    el.textContent = `${val}%`;
    el.className = `metric-progress-fill ${val >= 80 ? 'fill-green' : val >= 50 ? 'fill-yellow' : 'fill-red'}`;
  }

  function renderFindingsList() {
    if (!findingsList || !currentReport) return;
    const s = t();
    findingsList.innerHTML = "";

    if (currentReport.findings.length === 0) {
      findingsList.innerHTML = `
        <div class="findings-empty">
          <i class="fa-solid fa-circle-check" style="font-size: 2rem; color: #10b981; margin-bottom: 0.5rem;"></i>
          <p><strong>${s.noFindingsTitle}</strong> ${s.noFindingsBody}</p>
        </div>
      `;
      return;
    }

    currentReport.findings.forEach(f => {
      const card = document.createElement("div");
      card.className = `finding-card finding-${f.severity.toLowerCase()}`;

      const sevColor = f.severity === "ERROR" || f.severity === "BLOCKING" ? "#ef4444" : f.severity === "WARNING" ? "#f59e0b" : "#38bdf8";

      card.innerHTML = `
        <div class="finding-header">
          <span class="finding-severity-badge" style="background: ${sevColor}22; color: ${sevColor}; border: 1px solid ${sevColor};">
            <i class="fa-solid fa-triangle-exclamation"></i> ${f.severity}
          </span>
          <span class="finding-rule-id"><code>${f.ruleId}</code></span>
          <span class="finding-loc">${f.evidence.line ? `${s.linePrefix} ${f.evidence.line}` : f.evidence.cell || ""}</span>
        </div>
        <div class="finding-message">${f.message}</div>
        ${f.evidence.context ? `<div class="finding-context"><code>${f.evidence.context}</code></div>` : ""}
        ${f.evidence.suggestion ? `
          <div class="finding-suggestion">
            <i class="fa-solid fa-lightbulb"></i> <strong>${s.suggestionLabel}</strong> ${f.evidence.suggestion}
          </div>
        ` : ""}
      `;

      findingsList.appendChild(card);
    });
  }

  function renderSpreadsheetGrid() {
    if (!spreadsheetTable) return;
    const data = activePreset.type === "spreadsheet" ? activePreset : SCA_PRESETS["spreadsheet_plant_steam"];
    const headerCols = currentLang === "en" && data.columns_en ? data.columns_en : data.columns;

    let html = `<thead><tr><th>#</th>`;
    headerCols.forEach(col => {
      html += `<th>${col}</th>`;
    });
    html += `</tr></thead><tbody>`;

    data.rows.forEach((row, rIdx) => {
      const rowNum = rIdx + 2;
      html += `<tr><td class="row-index">${rowNum}</td>`;
      data.columns.forEach((colKey, colIdx) => {
        const prop = colKey.toLowerCase().replace(/[^a-z0-9]/g, "_").split("_")[0];
        const rawVal = row[prop] ?? row[colKey];
        const isFormula = typeof rawVal === "string" && rawVal.startsWith("=");
        const isOverride = rIdx === 2 && colIdx === 4;
        const isExternal = typeof rawVal === "string" && rawVal.includes("[");

        let displayVal = rawVal;
        if (!showFormulas && isFormula) {
          if (colIdx === 3) displayVal = "2763.50 kJ/kg";
          else if (colIdx === 4) displayVal = `$ ${(24.50 + rIdx * 4.2).toFixed(2)}`;
        }

        let cellClass = "";
        if (isOverride) cellClass = "cell-override";
        else if (isExternal) cellClass = "cell-external";
        else if (isFormula && rawVal.includes("0.045")) cellClass = "cell-magic";

        html += `<td class="${cellClass}" title="${isFormula ? rawVal : ''}">${displayVal}</td>`;
      });
      html += `</tr>`;
    });

    html += `</tbody>`;
    spreadsheetTable.innerHTML = html;
  }

  function renderNotebookCells() {
    if (!notebookContainer) return;
    const s = t();
    const data = activePreset.type === "notebook" ? activePreset : SCA_PRESETS["notebook_reaction_unreproducible"];

    notebookContainer.innerHTML = "";
    data.cells.forEach((cell, idx) => {
      const card = document.createElement("div");
      card.className = "notebook-cell-card";

      const isOutOfOrder = idx === 2 && cell.exec_count === 2;
      const isUnexecuted = cell.exec_count === null;

      card.innerHTML = `
        <div class="cell-header">
          <span class="cell-exec-badge ${isOutOfOrder ? 'badge-out-of-order' : ''}">
            In [${cell.exec_count !== null ? cell.exec_count : ' '}]
          </span>
          ${isOutOfOrder ? `<span class="badge-tag-danger">${s.outOfOrderBadge}</span>` : ""}
          ${isUnexecuted ? `<span class="badge-tag-warn">${s.unexecutedBadge}</span>` : ""}
        </div>
        <pre class="cell-code-view"><code>${cell.source}</code></pre>
      `;
      notebookContainer.appendChild(card);
    });
  }
  function renderFormalReport() {
    if (!formalReportContainer || !currentReport) return;
    const isEn = currentLang === "en";
    const p = activePreset;
    const m = currentReport.metrics;
    const isApproved = m.overallIndex >= 75;
    const statusOk = isEn ? "COMPLIANT" : "CONFORME";
    const statusWarn = isEn ? "OBSERVED" : "OBSERVADO";

    let html = `
      <div class="audit-boxmark-document" id="printable-audit-memorandum">
        <header class="doc-header-boxmark">
          <div class="header-brand-block">
            <div class="brand-logo-area">
              <span class="brand-logo-badge"><i class="fa-solid fa-microchip"></i> BOXI SCA</span>
              <span class="brand-org-name">BOXMARK LEATHER ARGENTINA S.A.</span>
            </div>
            <div class="brand-dept-name">${isEn ? "ENGINEERING & INDUSTRIAL METROLOGY DEPARTMENT" : "DEPARTAMENTO DE INGENIERÍA & METROLOGÍA INDUSTRIAL"}</div>
          </div>
          <div class="header-meta-table">
            <div class="meta-row"><span class="meta-lbl">${isEn ? "REPORT:" : "INFORME:"}</span><span class="meta-val">${isEn ? "TECHNICAL AUDIT MEMORANDUM" : "DICTAMEN TÉCNICO DE AUDITORÍA"}</span></div>
            <div class="meta-row"><span class="meta-lbl">${isEn ? "ARTIFACT:" : "ARTEFACTO:"}</span><span class="meta-val">${p.filename || presetTitle(p)}</span></div>
            <div class="meta-row"><span class="meta-lbl">${isEn ? "CODE:" : "CÓDIGO:"}</span><span class="meta-val">AUD-SCA-${p.id.toUpperCase()}-2021</span></div>
            <div class="meta-row"><span class="meta-lbl">${isEn ? "DATE:" : "FECHA:"}</span><span class="meta-val">${new Date().toISOString().split("T")[0]}</span></div>
            <div class="meta-row"><span class="meta-lbl">${isEn ? "VERDICT:" : "DICTAMEN:"}</span><span class="meta-val ${isApproved ? 'text-success' : 'text-danger'}"><strong>${m.verdict}</strong></span></div>
          </div>
        </header>

        <div class="doc-title-section">
          <div class="doc-discipline-tag">${presetDiscipline(p) || (isEn ? "Engineering Calculation Audit" : "Auditoría de Cómputos de Ingeniería")}</div>
          <h1 class="doc-title">${isEn ? "Audit Memorandum & Chain of Evidence Verification" : "Dictamen de Auditoría y Verificación de Cadena de Evidencia"}</h1>
          <p class="doc-objective">
            ${isEn
              ? `Automated assessment of data provenance, dimensional rigor, numerical precision, and reproducibility for calculation artifact <strong>${p.filename}</strong>.`
              : `Evaluación automatizada de trazabilidad de datos, dimensionalidad, integridad de precisión y reproducibilidad sobre el artefacto de cálculo <strong>${p.filename}</strong>.`
            }
          </p>
        </div>

        <section class="doc-section">
          <h2 class="section-title"><span class="sec-num">1.0</span> ${isEn ? "Numerical Evaluation & Pillar Matrix" : "Evaluación Numérica y Matriz de Pilares"}</h2>
          <table class="doc-table">
            <thead>
              <tr>
                <th>${isEn ? "Scientific Integrity Pillar" : "Pilar de Integridad Científica"}</th>
                <th>${isEn ? "Weight" : "Ponderación"}</th>
                <th style="text-align: right;">${isEn ? "Score" : "Puntaje"}</th>
                <th>${isEn ? "Status" : "Estado"}</th>
                <th>${isEn ? "Evaluation Criterion" : "Criterio de Evaluación"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${isEn ? "Traceability & Provenance" : "Trazabilidad y Procedencia"}</strong></td>
                <td>35%</td>
                <td style="text-align: right; font-weight: 700;">${m.provenance}%</td>
                <td><span class="${m.provenance >= 75 ? 'text-success' : 'text-danger'}">${m.provenance >= 75 ? statusOk : statusWarn}</span></td>
                <td>${isEn ? "Explicit declaration of citations, standards, and units for constants." : "Declaración explícita de citas, normas y unidades de constantes."}</td>
              </tr>
              <tr>
                <td><strong>${isEn ? "Dimensional Rigor" : "Rigor Dimensional"}</strong></td>
                <td>25%</td>
                <td style="text-align: right; font-weight: 700;">${m.dimensionality}%</td>
                <td><span class="${m.dimensionality >= 75 ? 'text-success' : 'text-danger'}">${m.dimensionality >= 75 ? statusOk : statusWarn}</span></td>
                <td>${isEn ? "Absence of inline magic unit conversion factors." : "Ausencia de factores de conversión inline mágicos."}</td>
              </tr>
              <tr>
                <td><strong>${isEn ? "Numerical Integrity" : "Integridad Numérica"}</strong></td>
                <td>20%</td>
                <td style="text-align: right; font-weight: 700;">${m.precision}%</td>
                <td><span class="${m.precision >= 75 ? 'text-success' : 'text-danger'}">${m.precision >= 75 ? statusOk : statusWarn}</span></td>
                <td>${isEn ? "Full precision (float64) without premature intermediate rounding." : "Precisión completa (float64) sin redondeo prematuro intermedio."}</td>
              </tr>
              <tr>
                <td><strong>${isEn ? "Reproducibility & State" : "Reproducibilidad y Estado"}</strong></td>
                <td>20%</td>
                <td style="text-align: right; font-weight: 700;">${m.reproducibility}%</td>
                <td><span class="${m.reproducibility >= 75 ? 'text-success' : 'text-danger'}">${m.reproducibility >= 75 ? statusOk : statusWarn}</span></td>
                <td>${isEn ? "Deterministic flow without out-of-order cells or manual overrides." : "Flujo determinista sin celdas fuera de secuencia ni overrides."}</td>
              </tr>
              <tr style="background: #f1f5f9; font-weight: 800;">
                <td colspan="2">${isEn ? "OVERALL CHAIN OF EVIDENCE INDEX" : "ÍNDICE DE CADENA DE EVIDENCIA GLOBAL"}</td>
                <td style="text-align: right; font-size: 1.1rem; color: ${isApproved ? '#15803d' : '#b91c1c'};">${m.overallIndex}%</td>
                <td colspan="2"><span class="${isApproved ? 'text-success' : 'text-danger'}">${m.verdict}</span></td>
              </tr>
            </tbody>
          </table>
        </section>

        <section class="doc-section">
          <h2 class="section-title"><span class="sec-num">2.0</span> ${isEn ? `Detected Findings & Deviations (${currentReport.findings.length})` : `Registro de Hallazgos y Desvíos Detectados (${currentReport.findings.length})`}</h2>
          ${currentReport.findings.length === 0 ? `
            <div class="conclusion-box conclusion-pass">
              ${isEn
                ? "No technical integrity findings or violations were detected. The calculation is fully defensible."
                : "No se detectaron hallazgos ni violaciones de integridad técnica. El cálculo es completamente defendible."
              }
            </div>
          ` : `
            <table class="doc-table">
              <thead>
                <tr>
                  <th style="width: 14%;">${isEn ? "Severity" : "Severidad"}</th>
                  <th style="width: 26%;">${isEn ? "Violated Rule" : "Regla Violada"}</th>
                  <th style="width: 15%;">${isEn ? "Location" : "Ubicación"}</th>
                  <th style="width: 45%;">${isEn ? "Description & Recommendation" : "Descripción & Recomendación"}</th>
                </tr>
              </thead>
              <tbody>
                ${currentReport.findings.map(f => `
                  <tr>
                    <td><strong class="${f.severity === 'ERROR' || f.severity === 'BLOCKING' ? 'text-danger' : 'text-warning'}">${f.severity}</strong></td>
                    <td><code>${f.ruleId}</code></td>
                    <td>${f.evidence.line ? `${t().linePrefix} ${f.evidence.line}` : f.evidence.cell || "-"}</td>
                    <td>
                      <div>${f.message}</div>
                      ${f.evidence.suggestion ? `<div style="color: #64748b; font-size: 0.75rem; margin-top: 0.25rem;"><em>${isEn ? "Action:" : "Acción:"} ${f.evidence.suggestion}</em></div>` : ""}
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          `}
        </section>

        <section class="doc-section">
          <h2 class="section-title"><span class="sec-num">3.0</span> ${isEn ? "Technical Verdict & Approval Conclusion" : "Dictamen Técnico y Conclusión de Aprobación"}</h2>
          <div class="conclusion-box ${isApproved ? 'conclusion-pass' : 'conclusion-warn'}">
            <p>
              ${isApproved
                ? (isEn
                    ? "The audited artifact satisfies the traceability, dimensional rigor, and reproducibility standards required for engineering calculation sheets at Boxmark Leather Argentina S.A. Formal use in engineering projects is authorized."
                    : "El artefacto analizado reúne las condiciones de trazabilidad, rigor dimensional y reproducibilidad exigidas para su inclusión en memorias de cálculo técnicas de Boxmark Leather Argentina S.A. Se autoriza su utilización formal en proyectos de ingeniería.")
                : (isEn
                    ? "The audited artifact exhibits substantial deviations that compromise the chain of evidence. Magic numbers, early rounding, or manual overrides invalidate formal use until the corrective actions in Section 2.0 are applied."
                    : "El artefacto analizado presenta desvíos sustanciales que comprometen la cadena de evidencia. Los números mágicos, redondeos prematuros o sobreescrituras manuales invalidan su uso formal hasta tanto se apliquen las acciones correctivas descriptas en la sección 2.0.")
              }
            </p>
          </div>
        </section>

        <section class="doc-signatures-section">
          <div class="signature-box">
            <div class="sig-role">${isEn ? "TECHNICAL AUDITOR" : "AUDITOR TÉCNICO"}</div>
            <div class="sig-line"></div>
            <div class="sig-name">Ingeniería de Proyectos</div>
            <div class="sig-title">${isEn ? "Projects & Process Engineer" : "Ingeniero de Proyectos y Procesos"}</div>
            <div class="sig-entity">Boxmark Leather Argentina S.A.</div>
          </div>
          <div class="signature-box">
            <div class="sig-role">${isEn ? "METROLOGY & QUALITY" : "METROLOGÍA & CALIDAD"}</div>
            <div class="sig-line"></div>
            <div class="sig-name">${isEn ? "Quality & Engineering Lead" : "Jefatura de Calidad e Ingeniería"}</div>
            <div class="sig-title">${isEn ? "Industrial Process Control" : "Control de Procesos Industriales"}</div>
            <div class="sig-entity">Boxmark Leather Argentina S.A.</div>
          </div>
          <div class="signature-box">
            <div class="sig-role">${isEn ? "TECHNICAL MANAGEMENT" : "DIRECCIÓN TÉCNICA"}</div>
            <div class="sig-line"></div>
            <div class="sig-name">${isEn ? "Operations Management" : "Gerencia de Operaciones"}</div>
            <div class="sig-title">${isEn ? "Industrial Plant" : "Planta Industrial"}</div>
            <div class="sig-entity">Boxmark Leather Argentina S.A.</div>
          </div>
        </section>
      </div>
    `;

    formalReportContainer.innerHTML = html;
  }

  function exportJsonReport() {
    if (!currentReport) return;
    const blob = new Blob([JSON.stringify(currentReport, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `auditoria_${activePreset.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  if (cliInput) {
    cliInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const cmd = cliInput.value.trim();
        cliInput.value = "";
        executeCliCommand(cmd);
      }
    });
  }

  function appendCliMessage(text, type = "normal") {
    if (!cliOutput) return;
    const line = document.createElement("div");
    line.className = `cli-line cli-${type}`;
    line.textContent = text;
    cliOutput.appendChild(line);
    cliOutput.scrollTop = cliOutput.scrollHeight;
  }

  function executeCliCommand(cmd) {
    const s = t();
    appendCliMessage(`$ ${cmd}`, "user");
    const parts = cmd.split(" ").filter(p => p.length > 0);
    const root = parts[0]?.toLowerCase() || "";

    switch (root) {
      case "help":
        appendCliMessage(s.cliHelpHeader, "info");
        appendCliMessage(s.cliHelpAudit, "sys");
        appendCliMessage(s.cliHelpScore, "sys");
        appendCliMessage(s.cliHelpRules, "sys");
        appendCliMessage(s.cliHelpRepro, "sys");
        appendCliMessage(s.cliHelpDemo, "sys");
        appendCliMessage(s.cliHelpClear, "sys");
        break;

      case "clear":
        cliOutput.innerHTML = "";
        break;

      case "sca":
        handleScaCommand(parts.slice(1));
        break;

      default:
        appendCliMessage(s.cliUnknown(cmd), "error");
        break;
    }
  }

  function handleScaCommand(args) {
    const s = t();
    const sub = args[0]?.toLowerCase();
    if (!sub || sub === "help") {
      executeCliCommand("help");
      return;
    }

    if (sub === "audit") {
      const which = args[1]?.toLowerCase();
      let key = "python_pump_broken";
      if (which === "steam") key = "python_steam_clean";
      else if (which === "spreadsheet") key = "spreadsheet_plant_steam";
      else if (which === "notebook") key = "notebook_reaction_unreproducible";

      loadPreset(key);
      if (presetSelect) presetSelect.value = key;
      appendCliMessage(s.cliAuditComplete(currentReport.findings.length, currentReport.metrics.overallIndex, currentReport.metrics.verdict), "success");
    } else if (sub === "score") {
      appendCliMessage(s.cliScoreHeader, "info");
      appendCliMessage(`${s.cliScoreProv}${currentReport.metrics.provenance}%`, "sys");
      appendCliMessage(`${s.cliScoreDim}${currentReport.metrics.dimensionality}%`, "sys");
      appendCliMessage(`${s.cliScorePrec}${currentReport.metrics.precision}%`, "sys");
      appendCliMessage(`${s.cliScoreRepro}${currentReport.metrics.reproducibility}%`, "sys");
      appendCliMessage(`${s.cliScoreGlobal}${currentReport.metrics.overallIndex}% -> ${currentReport.metrics.verdict}`, "success");
    } else if (sub === "rules") {
      appendCliMessage(s.cliRulesHeader, "info");
      Object.values(SCA_RULES).forEach(r => {
        const rName = currentLang === "en" && r.name_en ? r.name_en : r.name;
        appendCliMessage(`  [${r.severity.padEnd(8)}] ${r.id.padEnd(24)} : ${rName}`, "sys");
      });
    } else if (sub === "reproduce") {
      btnRunCleanNotebook?.click();
    } else if (sub === "demo") {
      loadPreset("python_pump_broken");
      appendCliMessage(s.cliDemoStart, "info");
      setTimeout(() => {
        loadPreset("python_steam_clean");
        appendCliMessage(s.cliDemoClean, "success");
      }, 1500);
    } else {
      appendCliMessage(s.cliUnknownSub(sub), "error");
    }
  }

  // Initial audit in Spanish (default)
  loadPreset(currentPresetKey);
  appendCliMessage(t().cliInit, "sys");
  appendCliMessage(t().cliHint, "sys");
  renderMathIfAvailable(document.getElementById("tab-teoria"));
});
