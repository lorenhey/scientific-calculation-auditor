# Scientific Calculation Auditor (SCA)

[Español](#español) · [English](#english)

[![Python Tests](https://img.shields.io/badge/Tests-100%25%20Passing-10b981?style=for-the-badge&logo=pytest)](https://github.com/lorenhey/scientific-calculation-auditor)
![Standard](https://img.shields.io/badge/Standard-GUM%20%7C%20ASME%20PTC%2019.1%20%7C%20SI-3b82f6?style=for-the-badge)
[![Release](https://img.shields.io/badge/Release-v1.6.0-ffb74d?style=for-the-badge)](https://github.com/lorenhey/scientific-calculation-auditor/releases/tag/v1.6.0)

---

## Español

> **Reconstruyendo la cadena de evidencia.** Auditoría automática de scripts científicos, planillas de cálculo y cuadernos Jupyter. Detecta números mágicos, conversiones inline, redondeos prematuros y sobreescrituras manuales para certificar la reproducibilidad técnica y metrológica en plantas industriales.

### Capacidades de Auditoría

1. **Auditor de Código Python (AST):**
   - Inspección estática del árbol sintáctico abstracto (AST) sin ejecuciones silenciosas.
   - Detección de constantes numéricas no documentadas (`UNDOCUMENTED_CONSTANT`).
   - Identificación de multiplicadores o divisores inline empíricos (`INLINE_CONVERSION`, como `/ 3600`, `* 1000`).
   - Detección de truncamiento de precisión (`EARLY_ROUNDING` mediante llamadas intermedias a `round()`).
   - Verificación de divisiones sin aserción previa de divisor positivo (`DIV_BY_ZERO_RISK`).

2. **Auditor de Planillas de Cálculo (XLSX):**
   - Detección de sobreescrituras manuales (`MANUAL_OVERRIDE`): celdas escalares fijas incrustadas en columnas homogéneas de cálculo.
   - Constantes numéricas ocultas en fórmulas (`HARDCODED_CONSTANT`, como `=C3*1.21*9.81`).
   - Detección de dependencias externas no controladas (`EXTERNAL_LINK` referenciando libros externos que se quiebran silenciosamente).
   - Visor interactivo en navegador con conmutación entre *Valores Numéricos* y *Fórmulas Analíticas*.

3. **Auditor de Jupyter Notebooks (IPYNB):**
   - Detección de ejecución fuera de orden (`OUT_OF_ORDER_EXECUTION` con `execution_count` desfasado que genera estado oculto o zombi).
   - Detección de celdas no ejecutadas (`UNEXECUTED_CELL`).
   - Simulador de *Clean Re-execution* desde un kernel limpio.

4. **Grafo de Cadena de Evidencia (DAG de Lineage):**
   - Representación SVG interactiva de 4 capas:
     $$\text{Fuentes Primarias / Sensores} \longrightarrow \text{Constantes \& Metrología} \longrightarrow \text{Transformaciones Analíticas} \longrightarrow \text{Resultados}$$
   - Resaltado visual en tiempo real de nodos con cadena rota donde un número carece de procedencia.

5. **Índice Cuantitativo de Cadena de Evidencia ($I_{\text{evidencia}}$):**
   $$I_{\text{evidencia}} = 0.35 \cdot S_{\text{prov}} + 0.25 \cdot S_{\text{dim}} + 0.20 \cdot S_{\text{prec}} + 0.20 \cdot S_{\text{repro}}$$
   - **Trazabilidad y Procedencia ($S_{\text{prov}}$ - 35%):** porcentaje de constantes con citas o metadatos explícitos.
   - **Rigor Dimensional ($S_{\text{dim}}$ - 25%):** coherencia SI sin factores inline.
   - **Integridad Numérica ($S_{\text{prec}}$ - 20%):** precisión completa en float64.
   - **Reproducibilidad ($S_{\text{repro}}$ - 20%):** determinismo y linealidad del grafo.

6. **Dictamen Formal de Auditoría (Estándar Boxmark):**
   - Encabezado técnico institucional, matriz de pilares, registro pormenorizado de hallazgos con severidad, dictamen de aprobación (*APROBADO*, *OBSERVADO*, *RECHAZADO*) y cuadro de firmas.
   - Diseñado para impresión y generación de PDF en un clic (`@media print`).

### Uso Local y CLI en Python

```bash
# Clonar el repositorio
git clone https://github.com/lorenhey/scientific-calculation-auditor.git
cd scientific-calculation-auditor

# Instalar en entorno editable
pip install -e .

# Ejecutar auditoría sobre un script Python
sca audit calculo_bomba.py

# Auditar una planilla Excel
sca audit balance_vapor.xlsx

# Auditar un Jupyter Notebook
sca audit modelo_cinetico.ipynb

# Ejecutar demo interactiva
sca demo
```

#### Ejecución de Pruebas Automatizadas

```bash
python -m pytest
```

### Estructura del Repositorio

```text
scientific-calculation-auditor/
├── index.html                   # Single Page Application interactiva (ES / EN)
├── css/
│   └── style.css                # Tema dark dashboard + @media print normalizado Boxmark
├── js/
│   ├── sca-rules.js             # Catálogo de reglas y presets industriales
│   ├── sca-engine.js            # Motor cliente de auditoría y cálculo de scores
│   ├── evidence-graph.js        # Visualizador SVG de la cadena de evidencia
│   └── app.js                   # Orquestador UI, visor Excel, notebook runner y CLI
├── src/
│   └── scientific_calculation_auditor/
│       ├── cli.py               # CLI implementada con Typer & Rich
│       ├── ir.py                # Modelo de datos intermedio (IR) y esquemas Pydantic
│       └── auditors/            # Auditores de Python (AST), Notebooks y Planillas
├── tests/                       # Suite de tests unitarios pytest
```

### Licencia

- **Licencia:** Dominio público ([CC0 1.0 Universal](LICENSE))

---

## English

> **Reconstructing the chain of evidence.** Automated auditing for scientific scripts, engineering spreadsheets, and Jupyter notebooks. Detects magic numbers, inline unit conversions, early rounding, and manual overrides to certify technical and metrological reproducibility in industrial plants.

### Auditing Capabilities

1. **Python Code Auditor (AST):**
   - Static inspection of the Abstract Syntax Tree (AST) without silent execution.
   - Detection of undocumented numeric constants (`UNDOCUMENTED_CONSTANT`).
   - Identification of empirical inline multipliers or divisors (`INLINE_CONVERSION`, such as `/ 3600`, `* 1000`).
   - Detection of precision truncation (`EARLY_ROUNDING` via intermediate `round()` calls).
   - Verification of divisions lacking prior positive-divisor assertions (`DIV_BY_ZERO_RISK`).

2. **Spreadsheet Auditor (XLSX):**
   - Detection of manual overrides (`MANUAL_OVERRIDE`): fixed scalar cells embedded inside homogeneous formula columns.
   - Hidden numeric constants inside formulas (`HARDCODED_CONSTANT`, such as `=C3*1.21*9.81`).
   - Detection of uncontrolled external dependencies (`EXTERNAL_LINK` referencing external workbooks that break silently).
   - Interactive browser viewer switching between *Numeric Values* and *Analytical Formulas*.

3. **Jupyter Notebook Auditor (IPYNB):**
   - Detection of out-of-order execution (`OUT_OF_ORDER_EXECUTION` with non-monotonic `execution_count` introducing hidden/zombie state).
   - Detection of unexecuted code cells (`UNEXECUTED_CELL`).
   - *Clean Re-execution* simulator from a fresh kernel.

4. **Chain of Evidence Graph (Lineage DAG):**
   - Interactive 4-layer SVG representation:
     $$\text{Primary Sources / Sensors} \longrightarrow \text{Constants \& Metrology} \longrightarrow \text{Analytical Transforms} \longrightarrow \text{Results}$$
   - Real-time visual highlighting of broken-chain nodes where a number lacks provenance.

5. **Quantitative Chain of Evidence Index ($I_{\text{evidence}}$):**
   $$I_{\text{evidence}} = 0.35 \cdot S_{\text{prov}} + 0.25 \cdot S_{\text{dim}} + 0.20 \cdot S_{\text{prec}} + 0.20 \cdot S_{\text{repro}}$$
   - **Traceability & Provenance ($S_{\text{prov}}$ - 35%):** percentage of constants with explicit citations or metadata.
   - **Dimensional Rigor ($S_{\text{dim}}$ - 25%):** SI coherence without inline conversion factors.
   - **Numerical Integrity ($S_{\text{prec}}$ - 20%):** full float64 precision without premature rounding.
   - **Reproducibility ($S_{\text{repro}}$ - 20%):** determinism and graph linearity.

6. **Formal Audit Memorandum (Boxmark Standard):**
   - Institutional technical header, pillar score matrix, detailed findings log with severity, approval verdict (*APPROVED*, *OBSERVED*, *REJECTED*), and signature block.
   - Designed for one-click printing and PDF export (`@media print`).

### Local Usage and Python CLI

```bash
# Clone the repository
git clone https://github.com/lorenhey/scientific-calculation-auditor.git
cd scientific-calculation-auditor

# Install in editable mode
pip install -e .

# Run an audit on a Python script
sca audit calculo_bomba.py

# Audit an Excel spreadsheet
sca audit balance_vapor.xlsx

# Audit a Jupyter Notebook
sca audit modelo_cinetico.ipynb

# Run the interactive demo
sca demo
```

#### Running Automated Tests

```bash
python -m pytest
```

### Repository Structure

```text
scientific-calculation-auditor/
├── index.html                   # Interactive Single Page Application (ES / EN)
├── css/
│   └── style.css                # Dark dashboard theme + Boxmark @media print report
├── js/
│   ├── sca-rules.js             # Rule catalog and industrial presets
│   ├── sca-engine.js            # Client-side audit engine and scoring
│   ├── evidence-graph.js        # Chain of evidence SVG visualizer
│   └── app.js                   # UI controller, Excel viewer, notebook runner, and CLI
├── src/
│   └── scientific_calculation_auditor/
│       ├── cli.py               # CLI built with Typer & Rich
│       ├── ir.py                # Intermediate representation (IR) and Pydantic schemas
│       └── auditors/            # Python (AST), Notebook, and Spreadsheet auditors
├── tests/                       # pytest unit test suite
```

### License

- **License:** Public Domain ([CC0 1.0 Universal](LICENSE))
