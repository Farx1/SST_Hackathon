#!/usr/bin/env python3
import matplotlib.pyplot as plt
import numpy as np

# Configuration du style
plt.style.use('seaborn-v0_8-whitegrid')
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(16, 7))

# Données ROI sur 5 ans
years = np.array([0, 1, 2, 3, 4, 5])

# Scénario Centralisé
centralized_investment = -1.1  # M€
centralized_opex = -0.23  # M€/an
centralized_benefits = 4.1  # M€/an

centralized_cashflow = [centralized_investment]
cumulative_centralized = [centralized_investment]
for year in range(1, 6):
    annual_cf = centralized_benefits - centralized_opex
    centralized_cashflow.append(annual_cf)
    cumulative_centralized.append(cumulative_centralized[-1] + annual_cf)

# Scénario Fédéré
federated_investment = -0.95  # M€
federated_opex = -0.30  # M€/an
federated_benefits = 3.9  # M€/an

federated_cashflow = [federated_investment]
cumulative_federated = [federated_investment]
for year in range(1, 6):
    annual_cf = federated_benefits - federated_opex
    federated_cashflow.append(annual_cf)
    cumulative_federated.append(cumulative_federated[-1] + annual_cf)

# Graphique 1: ROI Cumulé
ax1.plot(years, cumulative_centralized, marker='o', linewidth=3, markersize=10, 
         color='#4CAF50', label='Architecture Centralisée', linestyle='-')
ax1.plot(years, cumulative_federated, marker='s', linewidth=3, markersize=10, 
         color='#2196F3', label='Architecture Fédérée', linestyle='-')
ax1.axhline(y=0, color='red', linestyle='--', linewidth=2, alpha=0.7, label='Break-even')
ax1.fill_between(years, 0, cumulative_centralized, where=(np.array(cumulative_centralized) >= 0), 
                  alpha=0.2, color='#4CAF50', interpolate=True)
ax1.fill_between(years, 0, cumulative_federated, where=(np.array(cumulative_federated) >= 0), 
                  alpha=0.2, color='#2196F3', interpolate=True)

ax1.set_xlabel('Années', fontsize=13, fontweight='bold')
ax1.set_ylabel('ROI Cumulé (M€)', fontsize=13, fontweight='bold')
ax1.set_title('Évolution du ROI Cumulé sur 5 Ans', fontsize=15, fontweight='bold', pad=15)
ax1.legend(fontsize=11, loc='upper left')
ax1.grid(True, alpha=0.3, linestyle='--')
ax1.set_xticks(years)

# Annotations des valeurs finales
ax1.annotate(f'{cumulative_centralized[-1]:.1f} M€', 
             xy=(5, cumulative_centralized[-1]), xytext=(4.3, cumulative_centralized[-1] + 3),
             fontsize=11, fontweight='bold', color='#2E7D32',
             bbox=dict(boxstyle='round,pad=0.5', facecolor='#4CAF50', alpha=0.3),
             arrowprops=dict(arrowstyle='->', color='#2E7D32', lw=2))
ax1.annotate(f'{cumulative_federated[-1]:.1f} M€', 
             xy=(5, cumulative_federated[-1]), xytext=(4.3, cumulative_federated[-1] - 3),
             fontsize=11, fontweight='bold', color='#1565C0',
             bbox=dict(boxstyle='round,pad=0.5', facecolor='#2196F3', alpha=0.3),
             arrowprops=dict(arrowstyle='->', color='#1565C0', lw=2))

# Graphique 2: Comparaison Coûts vs Bénéfices
categories = ['Investissement\nInitial', 'Coûts Annuels\n(OPEX)', 'Bénéfices\nAnnuels', 'ROI 5 ans']
centralized_values = [abs(centralized_investment), abs(centralized_opex), centralized_benefits, cumulative_centralized[-1]]
federated_values = [abs(federated_investment), abs(federated_opex), federated_benefits, cumulative_federated[-1]]

x = np.arange(len(categories))
width = 0.35

bars1 = ax2.bar(x - width/2, centralized_values, width, label='Architecture Centralisée', 
                color='#4CAF50', alpha=0.8, edgecolor='#2E7D32', linewidth=2)
bars2 = ax2.bar(x + width/2, federated_values, width, label='Architecture Fédérée', 
                color='#2196F3', alpha=0.8, edgecolor='#1565C0', linewidth=2)

# Ajout des valeurs sur les barres
for bars in [bars1, bars2]:
    for bar in bars:
        height = bar.get_height()
        ax2.text(bar.get_x() + bar.get_width()/2., height,
                f'{height:.2f}',
                ha='center', va='bottom', fontsize=10, fontweight='bold')

ax2.set_xlabel('Métriques Financières', fontsize=13, fontweight='bold')
ax2.set_ylabel('Montant (M€)', fontsize=13, fontweight='bold')
ax2.set_title('Comparaison Coûts et Bénéfices', fontsize=15, fontweight='bold', pad=15)
ax2.set_xticks(x)
ax2.set_xticklabels(categories, fontsize=11)
ax2.legend(fontsize=11, loc='upper left')
ax2.grid(axis='y', alpha=0.3, linestyle='--')

plt.tight_layout()
plt.savefig('/home/ubuntu/hackathon_requirements_orchestration/diagrams/roi_analysis.png', 
            dpi=300, bbox_inches='tight')
print("Graphique ROI généré avec succès!")
