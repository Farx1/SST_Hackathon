#!/usr/bin/env python3
import matplotlib.pyplot as plt
import numpy as np

# Configuration matplotlib pour un rendu professionnel
plt.style.use('seaborn-v0_8-darkgrid')
plt.rcParams['figure.facecolor'] = '#0B0E14'
plt.rcParams['axes.facecolor'] = '#05060A'
plt.rcParams['text.color'] = '#F5F7FA'
plt.rcParams['axes.labelcolor'] = '#F5F7FA'
plt.rcParams['xtick.color'] = '#9AA4BC'
plt.rcParams['ytick.color'] = '#9AA4BC'
plt.rcParams['grid.color'] = '#1A1D26'
plt.rcParams['font.size'] = 10

# Données des 3 scénarios
scenarios = ['Pessimiste', 'Médian', 'Optimiste']
colors = ['#FF6B6B', '#2272FF', '#4ADE80']

# Bénéfices annuels (en M€) - avec montée en charge
pessimiste_benefits = [2.01, 2.01, 2.01, 2.01, 2.01]  # Stable
median_benefits = [1.85, 4.32, 6.16, 6.16, 6.16]  # Montée en charge
optimiste_benefits = [4.62, 9.74, 12.32, 12.32, 12.32]  # Montée en charge rapide

# ROI cumulé sur 5 ans
pessimiste_roi_cumul = np.cumsum(pessimiste_benefits) - 1.2  # CAPEX déduit
median_roi_cumul = np.cumsum(median_benefits) - 1.2
optimiste_roi_cumul = np.cumsum(optimiste_benefits) - 1.2

# Graphique 1 : ROI Cumulé sur 5 ans
fig1, ax1 = plt.subplots(figsize=(12, 7))
years = np.arange(1, 6)

ax1.plot(years, pessimiste_roi_cumul, marker='o', linewidth=2.5, markersize=8, 
         color=colors[0], label='Pessimiste (ROI 2,27x)')
ax1.plot(years, median_roi_cumul, marker='s', linewidth=2.5, markersize=8, 
         color=colors[1], label='Médian (ROI 5,32x)')
ax1.plot(years, optimiste_roi_cumul, marker='^', linewidth=2.5, markersize=8, 
         color=colors[2], label='Optimiste (ROI 12,16x)')

# Ligne de break-even
ax1.axhline(y=0, color='#9AA4BC', linestyle='--', linewidth=1.5, alpha=0.5, label='Break-even')

ax1.set_xlabel('Année', fontsize=12, fontweight='bold')
ax1.set_ylabel('Bénéfice Net Cumulé (M€)', fontsize=12, fontweight='bold')
ax1.set_title('ROI Cumulé sur 5 Ans - Comparaison des 3 Scénarios', 
              fontsize=14, fontweight='bold', pad=20)
ax1.legend(loc='upper left', framealpha=0.9, fontsize=11)
ax1.grid(True, alpha=0.3)
ax1.set_xticks(years)

# Annotations pour les valeurs finales
for i, (y_vals, color, scenario) in enumerate([(pessimiste_roi_cumul, colors[0], 'Pessimiste'),
                                                  (median_roi_cumul, colors[1], 'Médian'),
                                                  (optimiste_roi_cumul, colors[2], 'Optimiste')]):
    ax1.annotate(f'{y_vals[-1]:.1f}M€', 
                xy=(5, y_vals[-1]), 
                xytext=(10, 10 if i == 1 else (-10 if i == 0 else 20)),
                textcoords='offset points',
                fontsize=10,
                fontweight='bold',
                color=color,
                bbox=dict(boxstyle='round,pad=0.5', facecolor='#0B0E14', edgecolor=color, alpha=0.9))

plt.tight_layout()
plt.savefig('/home/ubuntu/hackathon_requirements_orchestration/diagrams/roi_cumul_5ans.png', 
            dpi=300, facecolor='#0B0E14', edgecolor='none')
print("✓ Graphique ROI cumulé généré")

# Graphique 2 : Bénéfices Annuels par Scénario
fig2, ax2 = plt.subplots(figsize=(12, 7))

x = np.arange(len(years))
width = 0.25

bars1 = ax2.bar(x - width, [2.01]*5, width, label='Pessimiste', color=colors[0], alpha=0.8)
bars2 = ax2.bar(x, median_benefits, width, label='Médian', color=colors[1], alpha=0.8)
bars3 = ax2.bar(x + width, optimiste_benefits, width, label='Optimiste', color=colors[2], alpha=0.8)

ax2.set_xlabel('Année', fontsize=12, fontweight='bold')
ax2.set_ylabel('Bénéfice Net Annuel (M€)', fontsize=12, fontweight='bold')
ax2.set_title('Bénéfices Nets Annuels - Montée en Charge Progressive', 
              fontsize=14, fontweight='bold', pad=20)
ax2.set_xticks(x)
ax2.set_xticklabels(years)
ax2.legend(loc='upper left', framealpha=0.9, fontsize=11)
ax2.grid(True, alpha=0.3, axis='y')

# Annotations pour les valeurs
for bars in [bars1, bars2, bars3]:
    for bar in bars:
        height = bar.get_height()
        if height > 0:
            ax2.annotate(f'{height:.1f}',
                        xy=(bar.get_x() + bar.get_width() / 2, height),
                        xytext=(0, 3),
                        textcoords="offset points",
                        ha='center', va='bottom',
                        fontsize=9,
                        color='#F5F7FA')

plt.tight_layout()
plt.savefig('/home/ubuntu/hackathon_requirements_orchestration/diagrams/benefits_annuels.png', 
            dpi=300, facecolor='#0B0E14', edgecolor='none')
print("✓ Graphique bénéfices annuels généré")

# Graphique 3 : Comparaison Payback
fig3, ax3 = plt.subplots(figsize=(10, 6))

payback_months = [8, 15, 4]  # Pessimiste, Médian, Optimiste
bars = ax3.barh(scenarios, payback_months, color=colors, alpha=0.8)

ax3.set_xlabel('Payback (mois)', fontsize=12, fontweight='bold')
ax3.set_title('Délai de Retour sur Investissement (Payback)', 
              fontsize=14, fontweight='bold', pad=20)
ax3.grid(True, alpha=0.3, axis='x')

# Ligne de référence industrie (11 mois STRATTEC)
ax3.axvline(x=11, color='#4ADE80', linestyle='--', linewidth=2, alpha=0.6, 
            label='Benchmark Industrie (STRATTEC: 11 mois)')

# Annotations
for i, (bar, months) in enumerate(zip(bars, payback_months)):
    ax3.annotate(f'{months} mois',
                xy=(months, bar.get_y() + bar.get_height() / 2),
                xytext=(10, 0),
                textcoords="offset points",
                ha='left', va='center',
                fontsize=11,
                fontweight='bold',
                color=colors[i])

ax3.legend(loc='lower right', framealpha=0.9, fontsize=10)
plt.tight_layout()
plt.savefig('/home/ubuntu/hackathon_requirements_orchestration/diagrams/payback_comparison.png', 
            dpi=300, facecolor='#0B0E14', edgecolor='none')
print("✓ Graphique payback généré")

# Graphique 4 : Décomposition des bénéfices (scénario médian)
fig4, ax4 = plt.subplots(figsize=(10, 7))

categories = ['Productivité\nIngénierie', 'Qualité &\nRéduction Rework', 'Time-to-Market\n& Business']
values = [1.2, 3.4, 2.1]  # Scénario médian
explode = (0.05, 0.1, 0.05)

wedges, texts, autotexts = ax4.pie(values, explode=explode, labels=categories, autopct='%1.1f%%',
                                     colors=colors, startangle=90, textprops={'color': '#F5F7FA', 'fontsize': 11})

# Améliorer la lisibilité des pourcentages
for autotext in autotexts:
    autotext.set_color('#05060A')
    autotext.set_fontweight('bold')
    autotext.set_fontsize(12)

ax4.set_title('Décomposition des Bénéfices Annuels - Scénario Médian (6,7 M€/an)', 
              fontsize=14, fontweight='bold', pad=20, color='#F5F7FA')

# Légende avec valeurs
legend_labels = [f'{cat}: {val:.1f}M€' for cat, val in zip(categories, values)]
ax4.legend(legend_labels, loc='upper left', bbox_to_anchor=(0.85, 1), framealpha=0.9, fontsize=10)

plt.tight_layout()
plt.savefig('/home/ubuntu/hackathon_requirements_orchestration/diagrams/benefits_decomposition.png', 
            dpi=300, facecolor='#0B0E14', edgecolor='none')
print("✓ Graphique décomposition bénéfices généré")

print("\n✅ Tous les graphiques ROI ont été générés avec succès !")
