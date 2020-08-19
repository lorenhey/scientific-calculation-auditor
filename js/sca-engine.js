/**
 * scientific-calculation-auditor (SCA) - Motor de Auditoría Cliente / Client-side Audit Engine
 * Verificador en JavaScript puro para patrones AST de Python, planillas y Jupyter notebooks.
 * Pure JavaScript rule checker for Python AST patterns, spreadsheets, and Jupyter notebooks.
 */

class ScaEngine {
  constructor() {
    this.report = {
      target: "",
      type: "python",
      findings: [],
      metrics: {
        provenance: 100,
        dimensionality: 100,
        precision: 100,
        reproducibility: 100,
        overallIndex: 100,
        verdict: "APROBADO / DEFENDIBLE"
      },
      evidenceChain: {
        inputs: [],
        constants: [],
        equations: [],
        results: []
      }
    };
  }

  _formatVerdict(overallIndex, lang = "es") {
    if (lang === "en") {
      if (overallIndex < 50) return "REJECTED (NON-COMPLIANT)";
      if (overallIndex < 75) return "OBSERVED (REFACTORING REQUIRED)";
      return "APPROVED / DEFENSIBLE";
    }
    if (overallIndex < 50) return "RECHAZADO (NO CONFORME)";
    if (overallIndex < 75) return "OBSERVADO (REQUIERE REFACTORIZACIÓN)";
    return "APROBADO / DEFENDIBLE";
  }

  auditPythonCode(codeString, targetName = "script.py", lang = "es") {
    const isEn = lang === "en";
    const findings = [];
    const lines = codeString.split("\n");

    const constantsFound = [];
    const conversionsFound = [];
    const roundingsFound = [];

    const magicNumbersSet = new Set([1000, 3600, 60, 2.54, 1e6, 86400, 100, 101325]);

    lines.forEach((line, lineIdx) => {
      const lineNum = lineIdx + 1;
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) return;

      const commentIdx = line.indexOf("#");
      const codePart = (commentIdx >= 0 ? line.substring(0, commentIdx) : line).trim();
      const commentPart = (commentIdx >= 0 ? line.substring(commentIdx + 1) : "").toLowerCase();

      const hasProvenanceComment = commentPart.includes("[") ||
                                   commentPart.includes("ref") ||
                                   commentPart.includes("norma") ||
                                   commentPart.includes("asme") ||
                                   commentPart.includes("din") ||
                                   commentPart.includes("iso") ||
                                   commentPart.includes("fuente") ||
                                   commentPart.includes("source") ||
                                   commentPart.includes("tag") ||
                                   commentPart.includes("si") ||
                                   commentPart.includes("exacto") ||
                                   commentPart.includes("exact");

      const assignMatch = codePart.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*([0-9]+(?:\.[0-9]+)?(?:[eE][+-]?[0-9]+)?)\s*$/);
      if (assignMatch) {
        const varName = assignMatch[1];
        const numVal = parseFloat(assignMatch[2]);

        if (!hasProvenanceComment && varName !== varName.toUpperCase()) {
          constantsFound.push({ varName, numVal, lineNum });
          findings.push({
            ruleId: "UNDOCUMENTED_CONSTANT",
            severity: SCA_RULES.UNDOCUMENTED_CONSTANT.severity,
            message: isEn
              ? `Variable '${varName}' assigned numeric literal ${numVal} without declared provenance or unit.`
              : `Variable '${varName}' asignada a literal numérico ${numVal} sin procedencia ni unidad declarada.`,
            evidence: {
              line: lineNum,
              context: codePart,
              suggestion: isEn
                ? `Declare in uppercase (e.g. ${varName.toUpperCase()}) and document unit/source: # [unit] Standard / Instrument.`
                : `Declarar en mayúsculas (ej. ${varName.toUpperCase()}) y documentar unidad/fuente: # [unidad] Norma / Instrumento.`
            }
          });
        }
      }

      const inlineOpMatch = codePart.match(/(\*|\/)\s*([0-9]+(?:\.[0-9]+)?)\b/g);
      if (inlineOpMatch) {
        inlineOpMatch.forEach(match => {
          const num = parseFloat(match.replace(/[*\/]/, "").trim());
          if (magicNumbersSet.has(num)) {
            conversionsFound.push({ num, lineNum });
            findings.push({
              ruleId: "INLINE_CONVERSION",
              severity: SCA_RULES.INLINE_CONVERSION.severity,
              message: isEn
                ? `Possible inline unit conversion or magic number (${num}) detected in binary operation.`
                : `Posible conversión inline o número mágico (${num}) detectado en operación binaria.`,
              evidence: {
                line: lineNum,
                context: codePart,
                suggestion: isEn
                  ? `Replace ${num} with a named conversion constant or use a unit-aware library (Pint).`
                  : `Reemplazar ${num} por una constante nominada o emplear una librería de unidades dimensionales (Pint).`
              }
            });
          }
        });
      }

      if (codePart.includes("round(") && !trimmed.startsWith("print(")) {
        roundingsFound.push(lineNum);
        findings.push({
          ruleId: "EARLY_ROUNDING",
          severity: SCA_RULES.EARLY_ROUNDING.severity,
          message: isEn
            ? `Explicit round() call on intermediate variable. Risk of precision degradation.`
            : `Invocación explícita a round() en variable intermedia. Riesgo de degradación de precisión.`,
          evidence: {
            line: lineNum,
            context: codePart,
            suggestion: isEn
              ? `Keep full precision during intermediate calculations and apply rounding only at final output.`
              : `Mantener precisión completa en cálculos intermedios y aplicar formato de redondeo solo al exportar.`
          }
        });
      }

      const divMatch = codePart.match(/\/\s*([a-zA-Z_][a-zA-Z0-9_]*)\b/);
      if (divMatch && !codeString.includes(`assert ${divMatch[1]}`)) {
        const denom = divMatch[1];
        if (denom !== "math" && denom !== "np" && !magicNumbersSet.has(parseFloat(denom))) {
          findings.push({
            ruleId: "DIV_BY_ZERO_RISK",
            severity: "INFO",
            message: isEn
              ? `Division by variable denominator '${denom}' without detectable prior assertion.`
              : `División por denominador variable '${denom}' sin aserción previa detectable.`,
            evidence: {
              line: lineNum,
              context: codePart,
              suggestion: isEn
                ? `Add 'assert ${denom} > 0' before the division operation.`
                : `Agregar 'assert ${denom} > 0' antes de la operación de división.`
            }
          });
        }
      }
    });

    const totalLines = Math.max(lines.filter(l => l.trim() && !l.trim().startsWith("#")).length, 1);
    const provenanceScore = Math.max(0, 100 - (constantsFound.length * 20));
    const dimensionalScore = Math.max(0, 100 - (conversionsFound.length * 25));
    const precisionScore = Math.max(0, 100 - (roundingsFound.length * 30));
    const reproScore = 100;

    const overallIndex = Math.round(
      0.35 * provenanceScore +
      0.25 * dimensionalScore +
      0.20 * precisionScore +
      0.20 * reproScore
    );

    const verdict = this._formatVerdict(overallIndex, lang);

    this.report = {
      target: targetName,
      type: "python",
      findings,
      metrics: {
        provenance: provenanceScore,
        dimensionality: dimensionalScore,
        precision: precisionScore,
        reproducibility: reproScore,
        overallIndex,
        verdict
      },
      stats: {
        totalLines,
        constantsCount: constantsFound.length,
        conversionsCount: conversionsFound.length,
        roundingsCount: roundingsFound.length
      }
    };

    return this.report;
  }

  auditSpreadsheet(sheetData, targetName = "Calculos.xlsx", lang = "es") {
    const isEn = lang === "en";
    const findings = [];
    const rows = sheetData.rows || [];
    const cols = sheetData.columns || [];

    const colTypes = {};
    cols.forEach(c => colTypes[c] = { formulas: 0, scalars: 0, total: 0 });

    rows.forEach((r) => {
      cols.forEach(colKey => {
        const val = r[colKey.toLowerCase().replace(/[^a-z0-9]/g, "_").split("_")[0]] ?? r[colKey];
        if (val !== undefined && val !== null) {
          colTypes[colKey].total++;
          if (typeof val === "string" && val.startsWith("=")) {
            colTypes[colKey].formulas++;
          } else {
            colTypes[colKey].scalars++;
          }
        }
      });
    });

    let manualOverridesCount = 0;
    let hardcodedConstantsCount = 0;
    let externalLinksCount = 0;

    rows.forEach((r, rIdx) => {
      const rowNum = rIdx + 2;
      cols.forEach((colKey, colIdx) => {
        const colLetter = String.fromCharCode(65 + colIdx);
        const cellCoord = `${colLetter}${rowNum}`;
        const prop = colKey.toLowerCase().replace(/[^a-z0-9]/g, "_").split("_")[0];
        const val = r[prop] ?? r[colKey];

        if (typeof val === "string" && val.startsWith("=")) {
          if (val.includes("[") && val.includes("]")) {
            externalLinksCount++;
            findings.push({
              ruleId: "EXTERNAL_LINK",
              severity: SCA_RULES.EXTERNAL_LINK.severity,
              message: isEn
                ? `Cell ${cellCoord} contains a formula referencing an external workbook without traceability.`
                : `Celda ${cellCoord} contiene fórmula que referencia un libro externo sin trazabilidad.`,
              evidence: {
                cell: cellCoord,
                context: val,
                suggestion: isEn
                  ? "Embed or import input data with timestamps and local version control."
                  : "Incrustar o importar los datos con marca temporal y control de versiones local."
              }
            });
          }

          const numbersInFormula = val.match(/(?<![A-Za-z0-9_])\d+(?:\.\d+)?/g);
          if (numbersInFormula) {
            const floats = numbersInFormula.filter(n => n.includes("."));
            if (floats.length > 0) {
              hardcodedConstantsCount++;
              findings.push({
                ruleId: "HARDCODED_CONSTANT",
                severity: SCA_RULES.HARDCODED_CONSTANT.severity,
                message: isEn
                  ? `Formula in cell ${cellCoord} contains hardcoded numeric constants: ${floats.join(", ")}.`
                  : `Fórmula en celda ${cellCoord} contiene constantes numéricas en línea: ${floats.join(", ")}.`,
                evidence: {
                  cell: cellCoord,
                  context: val,
                  suggestion: isEn
                    ? "Define constants in labeled parameter cells in the sheet header."
                    : "Definir las constantes en celdas de parámetros etiquetadas en la cabecera."
                }
              });
            }
          }
        } else if (typeof val === "number") {
          if (colTypes[colKey].formulas >= 2 && colTypes[colKey].formulas > colTypes[colKey].scalars) {
            manualOverridesCount++;
            findings.push({
              ruleId: "MANUAL_OVERRIDE",
              severity: SCA_RULES.MANUAL_OVERRIDE.severity,
              message: isEn
                ? `Cell ${cellCoord} holds a scalar value (${val}) inside a homogeneous calculated column.`
                : `Celda ${cellCoord} contiene un valor escalar (${val}) en medio de una columna calculada homogénea.`,
              evidence: {
                cell: cellCoord,
                context: String(val),
                suggestion: isEn
                  ? "Restore the homogeneous formula or record the exception in an adjustment column."
                  : "Restaurar la fórmula homogénea o explicitar la excepción en columna de ajuste."
              }
            });
          }
        }
      });
    });

    const provenanceScore = Math.max(0, 100 - (hardcodedConstantsCount * 25));
    const dimensionalScore = 80;
    const precisionScore = 90;
    const reproScore = Math.max(0, 100 - (manualOverridesCount * 35) - (externalLinksCount * 20));

    const overallIndex = Math.round(
      0.35 * provenanceScore +
      0.25 * dimensionalScore +
      0.20 * precisionScore +
      0.20 * reproScore
    );

    const verdict = this._formatVerdict(overallIndex, lang);

    this.report = {
      target: targetName,
      type: "spreadsheet",
      findings,
      metrics: {
        provenance: provenanceScore,
        dimensionality: dimensionalScore,
        precision: precisionScore,
        reproducibility: reproScore,
        overallIndex,
        verdict
      },
      stats: {
        totalRows: rows.length,
        columnsCount: cols.length,
        manualOverridesCount,
        hardcodedConstantsCount,
        externalLinksCount
      }
    };

    return this.report;
  }

  auditNotebook(notebookData, targetName = "analisis.ipynb", lang = "es") {
    const isEn = lang === "en";
    const findings = [];
    const cells = notebookData.cells || [];

    let lastExec = -1;
    let outOfOrderCount = 0;
    let unexecutedCount = 0;

    cells.forEach((cell, idx) => {
      if (cell.type === "code") {
        const count = cell.exec_count;
        const cellLabel = isEn ? `Cell #${idx}` : `Celda #${idx}`;
        if (count !== null && count !== undefined) {
          if (count < lastExec) {
            outOfOrderCount++;
            findings.push({
              ruleId: "OUT_OF_ORDER_EXECUTION",
              severity: SCA_RULES.OUT_OF_ORDER_EXECUTION.severity,
              message: isEn
                ? `Cell [${count}] ran before preceding cells in the notebook. Hidden (zombie) state risk.`
                : `Celda [${count}] se ejecutó antes de celdas previas en el cuaderno. Riesgo de estado oculto (zombi).`,
              evidence: {
                cell: `${cellLabel} [${count}]`,
                context: cell.source.split("\n")[0],
                suggestion: isEn
                  ? "Restart the kernel and run 'Restart & Run All' to guarantee sequential reproducibility."
                  : "Reiniciar el kernel y ejecutar 'Restart & Run All' para asegurar linealidad reproducible."
              }
            });
          }
          lastExec = count;
        } else {
          unexecutedCount++;
          findings.push({
            ruleId: "UNEXECUTED_CELL",
            severity: SCA_RULES.UNEXECUTED_CELL.severity,
            message: isEn
              ? `Cell #${idx} was not executed in the saved notebook version.`
              : `Celda #${idx} no fue ejecutada en la versión guardada del notebook.`,
            evidence: {
              cell: cellLabel,
              context: cell.source.split("\n")[0],
              suggestion: isEn
                ? "Execute all cells before committing or archiving the calculation sheet."
                : "Ejecutar todas las celdas antes de commitear o archivar la memoria."
            }
          });
        }

        const cellAuditor = new ScaEngine();
        const cellReport = cellAuditor.auditPythonCode(cell.source, cellLabel, lang);
        cellReport.findings.forEach(f => {
          findings.push({
            ...f,
            evidence: {
              ...f.evidence,
              cell: cellLabel
            }
          });
        });
      }
    });

    const reproScore = Math.max(0, 100 - (outOfOrderCount * 30) - (unexecutedCount * 15));
    const provenanceScore = Math.max(0, 90 - (findings.filter(f => f.ruleId === "UNDOCUMENTED_CONSTANT").length * 15));
    const dimensionalScore = Math.max(0, 90 - (findings.filter(f => f.ruleId === "INLINE_CONVERSION").length * 20));
    const precisionScore = 95;

    const overallIndex = Math.round(
      0.35 * provenanceScore +
      0.25 * dimensionalScore +
      0.20 * precisionScore +
      0.20 * reproScore
    );

    const verdict = this._formatVerdict(overallIndex, lang);

    this.report = {
      target: targetName,
      type: "notebook",
      findings,
      metrics: {
        provenance: provenanceScore,
        dimensionality: dimensionalScore,
        precision: precisionScore,
        reproducibility: reproScore,
        overallIndex,
        verdict
      },
      stats: {
        totalCells: cells.length,
        outOfOrderCount,
        unexecutedCount
      }
    };

    return this.report;
  }
}

if (typeof window !== "undefined") {
  window.ScaEngine = ScaEngine;
}
