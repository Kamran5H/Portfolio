---
title: "Setting Up a Reproducible Quantum ESPRESSO Workflow for MOF Electrocatalysis"
date: "2026-12-04"
category: "Curricular"
tags: ["Quantum ESPRESSO", "DFT", "MOF", "Electrocatalysis", "Reproducibility"]
excerpt: "A template for structuring DFT calculations for Ce-doped NiCo-MOFs — from input generation to convergence testing and result archival."
---

> **Note:** This post is a template/guide. Parameter values (ecutwfc 60, ecutrho 240, SG15 ONCV, QE 7.2, DFT-D3) are illustrative — `TODO(owner)` confirm they match the actual computational setup.

When modelling Ce-doped NiCo-MOFs for OER/HER electrocatalysis, reproducibility isn't optional — it's the difference between a usable dataset and a frustrating dead end. Here's a template workflow for structuring such calculations.

## 1. Project Structure

```
NiCo-MOF-Ce/
├── inputs/
│   ├── scf/          # Self-consistent field calculations
│   ├── nscf/         # Non-SCF for band structures
│   ├── dos/          # Density of states
│   └── relax/        # Geometry optimization
├── pseudo/           # Pseudopotentials (SG15/ONCV)
├── scripts/
│   ├── generate_inputs.py
│   ├── submit_jobs.sh
│   └── parse_results.py
├── results/
│   ├── YYYY-MM-DD_jobid/
│   └── archive/
└── metadata.json     # Composition, k-points, cutoff, versions
```

## 2. Pseudopotential Consistency

Use **one pseudopotential set per project**. Standardizing on SG15 ONCV (PBE) for transition metals and Ce is a common choice. Mixing pseudo families introduces systematic errors larger than doping effects.

```bash
# Verify pseudo versions in metadata.json
{
  "pseudopotentials": {
    "Ni": "Ni_ONCV_PBE-1.2.upf",
    "Co": "Co_ONCV_PBE-1.2.upf",
    "Ce": "Ce_ONCV_PBE-1.2.upf",
    "C": "C_ONCV_PBE-1.2.upf",
    "N": "N_ONCV_PBE-1.2.upf",
    "O": "O_ONCV_PBE-1.2.upf",
    "H": "H_ONCV_PBE-1.2.upf"
  }
}
```

## 3. Convergence Protocol (Non-Negotiable)

Before any production run:

| Parameter | Test Range | Target |
|-----------|------------|--------|
| `ecutwfc` | 40–100 Ry | ΔE < 1 meV/atom |
| `ecutrho` | 4× ecutwfc | Fixed ratio |
| k-points  | Γ-only → 4×4×4 | ΔE < 2 meV/atom |

**Automate this.** A `scripts/convergence_test.py` script can run the grid and output a CSV. No manual checking.

## 4. Geometry Optimization First

Never run electronic properties on unoptimized structures. For MOFs:

```python
# relax input template
&control
  calculation = 'relax'
  prefix = 'NiCo_Ce_MOF'
  outdir = './tmp/'
  pseudo_dir = '../pseudo/'
  forc_conv_thr = 1.0d-4
  etot_conv_thr = 1.0d-6
/
&system
  ibrav = 0
  nat = ...
  ntyp = ...
  ecutwfc = 60
  ecutrho = 240
  occupations = 'smearing'
  smearing = 'gaussian'
  degauss = 0.01
  vdw_corr = 'dft-d3'   # Critical for MOF interlayer forces
/
&ions
  ion_dynamics = 'bfgs'
/
```

The `vdw_corr = 'dft-d3'` is non-negotiable for layered MOFs. Standard PBE underbinds.

## 5. Electronic Structure on Relaxed Geometry

After relaxation, **copy the final coordinates** to `scf/`, `nscf/`, `dos/` inputs. Don't re-relax.

```bash
# Extract final coordinates from relax.out
grep -A 100 "ATOMIC_POSITIONS" relax.out | tail -n +2 | head -n $NATOMS > final_coords.txt
```

## 6. Band Structure & DOS

- SCF on dense k-grid (e.g., 6×6×6 for primitive cell)
- NSCF on high-symmetry path (SeeK-path for automatic path generation)
- DOS with `dosproj` for orbital-projected analysis (Ce 4f, Ni/Co 3d)

## 7. Adsorption Calculations (OER Intermediates)

For *OH, *O, *OOH on Ce-doped sites:

1. Build supercell (≥ 10 Å vacuum if slab)
2. Place adsorbate on Ce, Ni, Co sites separately
3. Constrain MOF framework, relax adsorbate + 1st coordination shell
4. Calculate adsorption free energy: ΔG = ΔE + ΔZPE - TΔS + ΔG_U + ΔG_pH

## 8. Archival & Metadata

Every calculation directory gets a `metadata.json`:

```json
{
  "composition": "Ni0.5Co0.5Ce0.05_MOF",
  "calculation_type": "scf",
  "ecutwfc": 60,
  "ecutrho": 240,
  "kpoints": [6,6,6],
  "pseudopotentials": "SG15_ONCV_PBE_v1.2",
  "qe_version": "7.2",
  "date": "2026-12-04",
  "git_commit": "<commit>",
  "converged": true,
  "total_energy": "<energy>"
}
```

This makes it trivial to answer "which calculation was this?" six months later.

## 9. Automation Skeleton

```python
# scripts/generate_inputs.py
from pathlib import Path
import json

def make_scf_input(structure, params, outdir):
    template = Path("templates/scf.in.template").read_text()
    content = template.format(**params, positions=structure.to_qe_positions())
    Path(outdir / "scf.in").write_text(content)
```

Templates + metadata = zero copy-paste errors.

## 10. Version Control Everything

Inputs, scripts, metadata → Git. Results → Git LFS or institutional storage (Zenodo/Figshare with DOI). Never rely on local `/scratch` directories.

---

Questions? Open an issue on [GitHub](https://github.com/Kamran5H) or email [chkamran32b@gmail.com](mailto:chkamran32b@gmail.com).