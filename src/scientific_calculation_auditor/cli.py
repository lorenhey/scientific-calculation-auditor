"""Interfaz CLI de scientific-calculation-auditor / Command-line interface for scientific-calculation-auditor."""

import typer
from rich.console import Console
from rich.table import Table
from rich.panel import Panel
from pathlib import Path
import json

from .ir import AuditReport
from .auditors.python_auditor import PythonAuditor
from .auditors.notebook_auditor import NotebookAuditor
from .auditors.spreadsheet_auditor import SpreadsheetAuditor

app = typer.Typer(
    help="scientific-calculation-auditor: Audita cálculos científicos y verifica la cadena de evidencia / Audits scientific calculations and verifies the chain of evidence."
)
console = Console()


def print_report(report: AuditReport, lang: str = "es"):
    is_en = lang == "en"
    if not report.findings:
        msg = (
            f"[bold green]No issues found in {report.target}[/bold green]"
            if is_en
            else f"[bold green]Sin hallazgos en {report.target}[/bold green]"
        )
        console.print(msg)
        return

    header = (
        f"[bold]Audit Report for {report.target}[/bold]\n"
        if is_en
        else f"[bold]Informe de Auditoría para {report.target}[/bold]\n"
    )
    console.print(header)

    table = Table(show_header=True, header_style="bold magenta")
    table.add_column("Severity" if is_en else "Severidad")
    table.add_column("Rule" if is_en else "Regla")
    table.add_column("Message" if is_en else "Mensaje")
    table.add_column("Evidence" if is_en else "Evidencia")

    for f in report.findings:
        sev_color = "red" if f.severity == "ERROR" or f.severity == "BLOCKING" else "yellow" if f.severity == "WARNING" else "blue"
        evidence_str = ""
        if f.evidence.line_number:
            evidence_str += f"{'Line' if is_en else 'Línea'} {f.evidence.line_number} "
        if f.evidence.cell_reference:
            evidence_str += f"{f.evidence.cell_reference} "
        if f.evidence.context:
            evidence_str += f"\n{'Context' if is_en else 'Contexto'}: {f.evidence.context}"

        table.add_row(
            f"[{sev_color}]{f.severity.value}[/{sev_color}]",
            f.rule_id,
            f.message,
            evidence_str,
        )

    console.print(table)

    errors = sum(1 for f in report.findings if f.severity in ("ERROR", "BLOCKING"))
    warnings = sum(1 for f in report.findings if f.severity == "WARNING")
    if is_en:
        console.print(f"\n[bold red]{errors} errors[/bold red], [bold yellow]{warnings} warnings[/bold yellow]")
    else:
        console.print(f"\n[bold red]{errors} errores[/bold red], [bold yellow]{warnings} advertencias[/bold yellow]")


@app.command()
def audit(
    file_path: Path = typer.Argument(..., help="Ruta al archivo a auditar / Path to file to audit"),
    fail_on_error: bool = typer.Option(False, help="Retornar código de error si hay hallazgos críticos / Exit non-zero on critical errors"),
    lang: str = typer.Option("es", help="Idioma de salida (es|en) / Output language (es|en)"),
):
    """Audita un artefacto de cálculo (script Python, Jupyter Notebook o planilla Excel) / Audit a calculation artifact (Python script, Jupyter Notebook, or Excel Spreadsheet)."""
    is_en = lang == "en"
    if not file_path.exists():
        console.print(f"[red]{'File' if is_en else 'Archivo'} {file_path} {'not found.' if is_en else 'no encontrado.'}[/red]")
        raise typer.Exit(1)

    if file_path.suffix == ".py":
        auditor = PythonAuditor(file_path)
        report = auditor.audit()
    elif file_path.suffix == ".ipynb":
        auditor = NotebookAuditor(file_path)
        report = auditor.audit()
    elif file_path.suffix == ".xlsx":
        auditor = SpreadsheetAuditor(file_path)
        report = auditor.audit()
    else:
        console.print(f"[red]{'Unsupported file extension' if is_en else 'Extensión de archivo no soportada'}: {file_path.suffix}[/red]")
        raise typer.Exit(1)

    print_report(report, lang=lang)

    if fail_on_error and any(f.severity in ("ERROR", "BLOCKING") for f in report.findings):
        raise typer.Exit(1)


@app.command()
def reproduce(
    file_path: Path = typer.Argument(..., help="Ruta al notebook a reproducir / Path to notebook to reproduce"),
    lang: str = typer.Option("es", help="Idioma de salida (es|en) / Output language (es|en)"),
):
    """Intenta reproducir limpiamente un cálculo (especialmente notebooks) / Attempt to cleanly reproduce a calculation (specifically notebooks)."""
    is_en = lang == "en"
    if not file_path.exists():
        console.print(f"[red]{'File' if is_en else 'Archivo'} {file_path} {'not found.' if is_en else 'no encontrado.'}[/red]")
        raise typer.Exit(1)

    if file_path.suffix == ".ipynb":
        console.print(
            f"Executing notebook {file_path} from a clean kernel..."
            if is_en
            else f"Ejecutando notebook {file_path} desde un kernel limpio..."
        )
        auditor = NotebookAuditor(file_path)
        report = auditor.audit(reproduce=True)
        print_report(report, lang=lang)
    else:
        console.print(
            "[yellow]Reproduce is currently only supported for Jupyter Notebooks.[/yellow]"
            if is_en
            else "[yellow]La reproducción limpia actualmente solo está soportada para Jupyter Notebooks.[/yellow]"
        )


@app.command()
def demo(
    lang: str = typer.Option("es", help="Idioma de salida (es|en) / Output language (es|en)"),
):
    """Ejecuta una demostración completa del auditor / Run a flagship demo of the auditor."""
    is_en = lang == "en"
    subtitle = "Reconstructing the chain of evidence." if is_en else "Reconstruyendo la cadena de evidencia."
    console.print(Panel(f"[bold magenta]scientific-calculation-auditor[/bold magenta]\n{subtitle}"))

    import tempfile

    console.print(
        "\n[bold cyan]--- Python Auditor Demo ---[/bold cyan]"
        if is_en
        else "\n[bold cyan]--- Demo del Auditor Python ---[/bold cyan]"
    )
    code = (
        "# calculation.py\n"
        "import math\n\n"
        "g = 9.81 # undocumented constant\n"
        "flow_rate_m3_h = 2500\n"
        "flow_rate_m3_s = flow_rate_m3_h / 3600 # inline conversion\n\n"
        "# early rounding\n"
        "pressure_drop = round(0.5 * 1000 * flow_rate_m3_s**2, 2)\n"
        "print(pressure_drop)\n"
    )

    with tempfile.NamedTemporaryFile("w", suffix=".py", delete=False) as f:
        f.write(code)
        path = Path(f.name)

    console.print(
        "Auditing a thermal/hydraulic Python script with deliberate errors:"
        if is_en
        else "Auditando un script Python termo-hidráulico con errores deliberados:"
    )
    console.print(f"[dim]{code}[/dim]")

    report = PythonAuditor(path).audit()
    print_report(report, lang=lang)
    path.unlink()

    console.print(
        "\n[bold cyan]--- Spreadsheet Auditor Demo ---[/bold cyan]"
        if is_en
        else "\n[bold cyan]--- Demo del Auditor de Planillas ---[/bold cyan]"
    )
    import openpyxl
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = "Sizing"
    ws["A1"] = "=B1*C1"
    ws["A2"] = "=B2*C2"
    ws["A3"] = 42.5  # Manual override
    ws["A4"] = "=B4*C4"
    ws["B5"] = "=A1*9.81"  # Hardcoded constant
    ws["C6"] = "=[External.xlsx]Sheet1!A1"  # External link

    with tempfile.NamedTemporaryFile("wb", suffix=".xlsx", delete=False) as f:
        wb.save(f.name)
        path_xlsx = Path(f.name)

    console.print(
        "Auditing an Excel spreadsheet with deliberate errors..."
        if is_en
        else "Auditando una planilla Excel con errores deliberados..."
    )
    report2 = SpreadsheetAuditor(path_xlsx).audit()
    print_report(report2, lang=lang)
    path_xlsx.unlink()


def main():
    app()


if __name__ == "__main__":
    main()
