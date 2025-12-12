#!/usr/bin/env python3
"""
Génération des graphiques comparatifs des constructeurs automobiles
"""

import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import numpy as np

# Configuration matplotlib pour meilleur rendu
plt.rcParams['figure.dpi'] = 150
plt.rcParams['savefig.dpi'] = 150
plt.rcParams['font.family'] = 'sans-serif'
plt.rcParams['font.sans-serif'] = ['DejaVu Sans']

# Données constructeurs
oems = ['Volvo', 'BMW', 'Renault-Nissan', 'Toyota']
architectures = ['Centralisée PLM', 'Digital Twin', 'Fédérée multi-PLM', 'Lean SBCE']

# Métriques clés
roi_5ans = [5.0, 7.0, 3.5, 6.0]  # ROI médian sur 5 ans (x)
payback_months = [16, 21, 13.5, 12]  # Payback en mois
ttm_reduction = [15, 20, 0, 10]  # Réduction time-to-market (%)
rework_reduction = [40, 35, 25, 50]  # Réduction rework (%)
conformity_rate = [95, 92.5, 87.5, 94.5]  # Taux conformité ISO 26262 (%)
overhead = [7.5, 12.5, 17.5, 7.5]  # Overhead coordination (%)

# Couleurs par constructeur
colors = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728']

# ===== GRAPHIQUE 1 : ROI vs Payback =====
fig1, ax1 = plt.subplots(figsize=(10, 6))

scatter = ax1.scatter(payback_months, roi_5ans, s=[r*10 for r in rework_reduction], 
                      c=colors, alpha=0.7, edgecolors='black', linewidth=1.5)

for i, oem in enumerate(oems):
    ax1.annotate(oem, (payback_months[i], roi_5ans[i]), 
                xytext=(10, 5), textcoords='offset points',
                fontsize=10, fontweight='bold',
                bbox=dict(boxstyle='round,pad=0.5', facecolor=colors[i], alpha=0.3))

ax1.set_xlabel('Payback Period (mois)', fontsize=12, fontweight='bold')
ax1.set_ylabel('ROI sur 5 ans (x)', fontsize=12, fontweight='bold')
ax1.set_title('ROI vs Payback Period - Constructeurs Automobiles\n(Taille bulle = Réduction rework %)', 
             fontsize=14, fontweight='bold', pad=20)
ax1.grid(True, alpha=0.3, linestyle='--')
ax1.set_xlim(10, 24)
ax1.set_ylim(2, 8)

# Zone optimale (payback < 18 mois, ROI > 4x)
optimal_rect = mpatches.Rectangle((10, 4), 8, 4, linewidth=2, 
                                 edgecolor='green', facecolor='green', alpha=0.1)
ax1.add_patch(optimal_rect)
ax1.text(14, 7.5, 'Zone Optimale', fontsize=11, color='green', 
        fontweight='bold', ha='center')

plt.tight_layout()
plt.savefig('/home/ubuntu/hackathon_requirements_orchestration/diagrams/oem_roi_payback.png', 
           bbox_inches='tight', dpi=150)
print("✓ Graphique ROI vs Payback généré")
plt.close()

# ===== GRAPHIQUE 2 : Radar Chart Comparatif =====
categories = ['ROI\n(5 ans)', 'Payback\n(rapidité)', 'Réduction\nTime-to-Market', 
              'Réduction\nRework', 'Conformité\nISO 26262', 'Faible\nOverhead']

# Normalisation des données (0-100)
def normalize(values, higher_better=True):
    if higher_better:
        return [(v - min(values)) / (max(values) - min(values)) * 100 for v in values]
    else:
        return [(max(values) - v) / (max(values) - min(values)) * 100 for v in values]

volvo_scores = [
    normalize(roi_5ans)[0],
    normalize(payback_months, False)[0],
    normalize(ttm_reduction)[0],
    normalize(rework_reduction)[0],
    normalize(conformity_rate)[0],
    normalize(overhead, False)[0]
]

bmw_scores = [
    normalize(roi_5ans)[1],
    normalize(payback_months, False)[1],
    normalize(ttm_reduction)[1],
    normalize(rework_reduction)[1],
    normalize(conformity_rate)[1],
    normalize(overhead, False)[1]
]

renault_scores = [
    normalize(roi_5ans)[2],
    normalize(payback_months, False)[2],
    normalize(ttm_reduction)[2],
    normalize(rework_reduction)[2],
    normalize(conformity_rate)[2],
    normalize(overhead, False)[2]
]

toyota_scores = [
    normalize(roi_5ans)[3],
    normalize(payback_months, False)[3],
    normalize(ttm_reduction)[3],
    normalize(rework_reduction)[3],
    normalize(conformity_rate)[3],
    normalize(overhead, False)[3]
]

# Fermer le radar
volvo_scores += volvo_scores[:1]
bmw_scores += bmw_scores[:1]
renault_scores += renault_scores[:1]
toyota_scores += toyota_scores[:1]

angles = np.linspace(0, 2 * np.pi, len(categories), endpoint=False).tolist()
angles += angles[:1]

fig2, ax2 = plt.subplots(figsize=(10, 10), subplot_kw=dict(polar=True))

ax2.plot(angles, volvo_scores, 'o-', linewidth=2, label='Volvo (Centralisée)', color=colors[0])
ax2.fill(angles, volvo_scores, alpha=0.15, color=colors[0])

ax2.plot(angles, bmw_scores, 's-', linewidth=2, label='BMW (Digital Twin)', color=colors[1])
ax2.fill(angles, bmw_scores, alpha=0.15, color=colors[1])

ax2.plot(angles, renault_scores, '^-', linewidth=2, label='Renault-Nissan (Fédérée)', color=colors[2])
ax2.fill(angles, renault_scores, alpha=0.15, color=colors[2])

ax2.plot(angles, toyota_scores, 'd-', linewidth=2, label='Toyota (Lean SBCE)', color=colors[3])
ax2.fill(angles, toyota_scores, alpha=0.15, color=colors[3])

ax2.set_xticks(angles[:-1])
ax2.set_xticklabels(categories, fontsize=10, fontweight='bold')
ax2.set_ylim(0, 100)
ax2.set_yticks([20, 40, 60, 80, 100])
ax2.set_yticklabels(['20', '40', '60', '80', '100'], fontsize=8)
ax2.set_title('Comparaison Multi-Critères Constructeurs Automobiles\n(Scores normalisés 0-100)', 
             fontsize=14, fontweight='bold', pad=30)
ax2.legend(loc='upper right', bbox_to_anchor=(1.3, 1.1), fontsize=10)
ax2.grid(True, linestyle='--', alpha=0.5)

plt.tight_layout()
plt.savefig('/home/ubuntu/hackathon_requirements_orchestration/diagrams/oem_radar_comparison.png', 
           bbox_inches='tight', dpi=150)
print("✓ Graphique radar comparatif généré")
plt.close()

# ===== GRAPHIQUE 3 : Barres Groupées Métriques Clés =====
fig3, ((ax3a, ax3b), (ax3c, ax3d)) = plt.subplots(2, 2, figsize=(14, 10))

x = np.arange(len(oems))
width = 0.6

# ROI 5 ans
bars1 = ax3a.bar(x, roi_5ans, width, color=colors, alpha=0.7, edgecolor='black')
ax3a.set_ylabel('ROI (x)', fontsize=11, fontweight='bold')
ax3a.set_title('ROI sur 5 ans', fontsize=12, fontweight='bold')
ax3a.set_xticks(x)
ax3a.set_xticklabels(oems, rotation=15, ha='right')
ax3a.grid(axis='y', alpha=0.3, linestyle='--')
ax3a.axhline(y=5.32, color='red', linestyle='--', linewidth=2, label='Notre scénario médian (5,32x)')
ax3a.legend(fontsize=9)
for i, v in enumerate(roi_5ans):
    ax3a.text(i, v + 0.2, f'{v}x', ha='center', fontweight='bold', fontsize=10)

# Payback
bars2 = ax3b.bar(x, payback_months, width, color=colors, alpha=0.7, edgecolor='black')
ax3b.set_ylabel('Mois', fontsize=11, fontweight='bold')
ax3b.set_title('Payback Period', fontsize=12, fontweight='bold')
ax3b.set_xticks(x)
ax3b.set_xticklabels(oems, rotation=15, ha='right')
ax3b.grid(axis='y', alpha=0.3, linestyle='--')
ax3b.axhline(y=15, color='red', linestyle='--', linewidth=2, label='Notre scénario médian (15 mois)')
ax3b.legend(fontsize=9)
for i, v in enumerate(payback_months):
    ax3b.text(i, v + 0.5, f'{v} mois', ha='center', fontweight='bold', fontsize=9)

# Réduction Rework
bars3 = ax3c.bar(x, rework_reduction, width, color=colors, alpha=0.7, edgecolor='black')
ax3c.set_ylabel('Réduction (%)', fontsize=11, fontweight='bold')
ax3c.set_title('Réduction Rework', fontsize=12, fontweight='bold')
ax3c.set_xticks(x)
ax3c.set_xticklabels(oems, rotation=15, ha='right')
ax3c.grid(axis='y', alpha=0.3, linestyle='--')
for i, v in enumerate(rework_reduction):
    ax3c.text(i, v + 1, f'{v}%', ha='center', fontweight='bold', fontsize=10)

# Conformité ISO 26262
bars4 = ax3d.bar(x, conformity_rate, width, color=colors, alpha=0.7, edgecolor='black')
ax3d.set_ylabel('Taux (%)', fontsize=11, fontweight='bold')
ax3d.set_title('Conformité ISO 26262', fontsize=12, fontweight='bold')
ax3d.set_xticks(x)
ax3d.set_xticklabels(oems, rotation=15, ha='right')
ax3d.grid(axis='y', alpha=0.3, linestyle='--')
ax3d.set_ylim(80, 100)
for i, v in enumerate(conformity_rate):
    ax3d.text(i, v + 0.5, f'{v}%', ha='center', fontweight='bold', fontsize=10)

fig3.suptitle('Métriques Clés - Benchmarks Constructeurs Automobiles', 
             fontsize=16, fontweight='bold', y=0.995)
plt.tight_layout()
plt.savefig('/home/ubuntu/hackathon_requirements_orchestration/diagrams/oem_metrics_bars.png', 
           bbox_inches='tight', dpi=150)
print("✓ Graphique barres métriques clés généré")
plt.close()

print("\n✅ Tous les graphiques comparatifs OEM générés avec succès!")
