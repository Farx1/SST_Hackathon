#!/usr/bin/env python3
import matplotlib.pyplot as plt
import numpy as np

# Configuration du style
plt.style.use('seaborn-v0_8-darkgrid')
fig, ax = plt.subplots(figsize=(14, 8))

# Données de scoring
categories = ['Cohérence\nDonnées', 'Traçabilité', 'Agilité\nÉquipes', 'Résilience', 
              'Coût\nImplémentation', 'Coût\nMaintenance', 'Scalabilité', 'Conformité\nRéglementaire']
centralized_scores = [10, 10, 6, 5, 4, 8, 7, 10]
federated_scores = [6, 7, 10, 9, 7, 5, 9, 6]

x = np.arange(len(categories))
width = 0.35

# Création des barres
bars1 = ax.bar(x - width/2, centralized_scores, width, label='Architecture Centralisée', 
               color='#4CAF50', alpha=0.8, edgecolor='#2E7D32', linewidth=2)
bars2 = ax.bar(x + width/2, federated_scores, width, label='Architecture Fédérée', 
               color='#2196F3', alpha=0.8, edgecolor='#1565C0', linewidth=2)

# Ajout des valeurs sur les barres
for bars in [bars1, bars2]:
    for bar in bars:
        height = bar.get_height()
        ax.text(bar.get_x() + bar.get_width()/2., height,
                f'{int(height)}',
                ha='center', va='bottom', fontsize=10, fontweight='bold')

# Configuration des axes
ax.set_xlabel('Critères d\'Évaluation', fontsize=13, fontweight='bold')
ax.set_ylabel('Score (sur 10)', fontsize=13, fontweight='bold')
ax.set_title('Comparaison SWOT des Scénarios d\'Architecture\nOrchestration Requirements avec Single Source of Truth', 
             fontsize=16, fontweight='bold', pad=20)
ax.set_xticks(x)
ax.set_xticklabels(categories, fontsize=11)
ax.set_ylim(0, 11)
ax.legend(fontsize=12, loc='upper right')
ax.grid(axis='y', alpha=0.3, linestyle='--')

# Ajout de la ligne de score total
total_centralized = sum(centralized_scores) / len(centralized_scores)
total_federated = sum(federated_scores) / len(federated_scores)
ax.axhline(y=total_centralized, color='#4CAF50', linestyle='--', linewidth=2, alpha=0.5, 
           label=f'Moyenne Centralisée: {total_centralized:.1f}')
ax.axhline(y=total_federated, color='#2196F3', linestyle='--', linewidth=2, alpha=0.5, 
           label=f'Moyenne Fédérée: {total_federated:.1f}')

plt.tight_layout()
plt.savefig('/home/ubuntu/hackathon_requirements_orchestration/diagrams/swot_comparison.png', 
            dpi=300, bbox_inches='tight')
print("Graphique SWOT généré avec succès!")
