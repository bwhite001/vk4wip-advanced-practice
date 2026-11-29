# ACMA Advanced theory exam: breakdown

**Last checked:** 15 November 2026. **Source:** ACMA recognition certificate (Advanced) Syllabus and examination information (February 2024). The syllabus is built to the CEPT HAREC syllabus (T/R 61-02).

## Exam format

| | Advanced theory | Regulations (separate paper) |
|---|---|---|
| Questions | 50 multiple choice | 30 multiple choice |
| Time | 90 minutes | 30 minutes |
| Pass mark | 70% = **35/50** | 70% = 21/30 |
| Aids | ACMA formula sheet supplied ("may be used to answer any question") | Reference material may be supplied |

- **Topic coverage:** questions "may be drawn from all parts of the syllabus". The ACMA does not publish how many questions come from each chapter, so the quotas below are the club's own weighting.
- **Other components:** to get the Advanced recognition certificate you also need the practical (once only) and the regulations paper. A regulations pass at Standard or Advanced level (70%+) does not need to be repeated.
- **Assessors:** exams are run by ACMA-accredited assessors, and exams with an accredited assessor are free. The ACMA charges an application fee for the certificate, about $48 from August 2025.

## Syllabus chapters and club practice weighting

| Ch | Chapter | Key topics | Practice quota | Bank |
|---|---|---|---|---|
| 1 | Electrical, electromagnetic & radio theory | Ohm's and Kirchhoff's laws, sources and internal resistance, E and H fields, EM waves and polarisation, sine wave values, harmonics, **noise (kTB)**, modulation (AM/FM/PM/SSB, deviation, index), **digital modulation (FSK, PSK, QAM, bit and symbol rate, CRC, FEC)**, dB and PEP, **DSP basics (sampling, Nyquist, quantisation, ADC/DAC, anti-aliasing)** | 7 | 54 |
| 2 | Components | R, C, L (reactance, Q), transformers (turns and impedance ratio), diodes (rectifier, zener, LED, varicap), transistors (BJT vs FET, CE/CB/CC), **simple thermionic valve and high-power valve stages**, simple ICs and **op-amps** | 6 | 44 |
| 3 | Circuits | Series and parallel networks, non-ideal components at RF, tuned circuits and Q, LP/HP/BP/BS filters, pi/T, crystal and **digital filters**, power supplies (rectifiers, smoothing, regulation, **SMPS**), amplifier classes A/AB/B/C, detectors, oscillators (LC, crystal, overtone, VCO, **phase noise**), **PLL synthesis**, **DSP systems (FIR/IIR, DFT/FFT, DDS)** | 8 | 31 |
| 4 | Receivers | Single and double superhet, **direct conversion**, block diagrams (CW, AM, SSB, FM), stages (RF, mixer, IF, limiter, product detector, AGC, S-meter, squelch), selectivity, sensitivity, **noise figure**, image, **blocking, intermodulation, cross-modulation, reciprocal mixing** | 5 | 25 |
| 5 | Transmitters | With or without frequency translation, block diagrams (CW, SSB, **FM via PLL VCO**), stages, stability, bandwidth, efficiency, deviation, key clicks and chirps, splatter, spurious emissions, **cabinet radiation**, **phase noise** | 5 | 28 |
| 6 | Antennas & transmission lines | Half-wave (centre and end fed), folded dipole, λ/4 vertical, Yagi, **dish and horn**, **trap dipole**, current and voltage distribution, gain, **ERP/EIRP**, F/B ratio, **capture area**, coax, open-wire, **waveguide**, velocity factor, SWR, balun, pi/T tuners | 5 | 27 |
| 7 | Propagation | Attenuation, SNR, line of sight, **inverse square law**, ionosphere and MUF, ground/sky wave, skip, fading, troposphere, **sporadic E, aurora, meteor scatter, EME**, **noise sources**, **link budget** | 4 | 25 |
| 8 | Measurements | V, I, R, DC and RF power (average and **PEP**), SWR, frequency, meter errors, instruments: multimeter, RF power meter, SWR meter, signal generator, frequency counter, **oscilloscope**, **spectrum analyser** | 4 | 23 |
| 9 | Interference & immunity | Blocking, intermodulation, audio detection, field strength, spurious and harmonic emissions, entry paths, filtering, decoupling, shielding | 3 | 10 |
| 10 | Safety | High voltage and current, **interlocks**, mains colours and earthing, fuses, **RCDs**, resuscitation, battery safety, **EMR safe distance vs power, frequency and distance**, working at heights, lightning, headphones | 3 | 15 |
| | **Total** | | **50** | **282** |

**Bold** = new or expanded since the 2020 bank. 76 new questions were written to cover these topics.

**Why this weighting:** chapters 1–3 (theory, components and circuits) are the largest parts of the syllabus and the old bank, so they get 21 of the 50 questions. Each other chapter gets 3–5. Change the quotas in one config object if the training officer prefers a different split.

## What changed since the 2020 bank

- **New syllabus areas** (HAREC alignment): DSP (sampling, Nyquist, ADC/DAC, FFT, FIR/IIR, DDS), digital modulation (PSK, QAM, symbol rate, FEC/CRC), noise (kTB, noise figure), link budgets, reciprocal mixing and blocking, direct-conversion and SDR receivers, aperture antennas and waveguides, sporadic E, aurora, meteor scatter, EME, RCDs, and EMR distance scaling.
- **Valves:** reduced to a generic "simple thermionic device" and "high-power valve stages". Triodes and pentodes are no longer named. The bank keeps 3 generic valve questions and retired the "soft tube" and pentode suppressor-grid questions.
- **Obsolete:** analogue TV interference (cross-hatching, herringbone, 5.5 MHz intercarrier). Analogue TV ended in Australia in 2013.
- **Answers corrected:** see the audit, for example 160 m by day travels by ground wave, not sky wave. The XML key was wrong.

## Audit of the 283 legacy Advanced questions

| Result | Count |
|---|---|
| Kept | 194 |
| Rewritten | 12 |
| Retired (obsolete, duplicate, doubtful answer, beyond the syllabus) | 31 |
| Needs a diagram (the picture isn't in the XML) | 46 |
| New questions added | 76 |
| **Final bank** | **282** (6 flagged for instructor check) |

`review/adv_needs_diagram.csv` lists the 46 diagram questions: amplifier class curves, oscillator circuits (Colpitts, Hartley, Clapp, Pierce), filters, resistor colour bands, network calculations and symbols. They can come back once someone redraws them as SVG. The Standard portal's diagram generator is a template for doing that.

## Formula sheet

The ACMA supplies an Advanced formula sheet in the exam. I couldn't retrieve the official sheet: the ACMA site blocks automated download. `docs/PROMPT-ADVANCED.md` includes a **club draft** of the formulas this bank relies on. **Replace it with the official ACMA sheet text** from the syllabus PDF before going live.
