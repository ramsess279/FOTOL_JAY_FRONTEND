# 🎨 Guide de Style - Palette de Couleurs FOTOL JAY

## Vue d'ensemble
Ce guide définit la palette de couleurs officielle à utiliser dans toute l'application FOTOL JAY pour maintenir une cohérence visuelle.

## 🎯 Palette Principale

### Couleurs Orangées (Primaire)
Utilisées pour les titres principaux et éléments importants.

```css
/* Variables CSS centralisées */
--primary-orange: #e67e22;      /* Orange principal */
--secondary-orange: #f39c12;    /* Orange secondaire */
--tertiary-orange: #d35400;     /* Orange tertiaire */

/* Dégradé principal pour les titres */
--gradient-primary: linear-gradient(135deg, #e67e22 0%, #f39c12 50%, #d35400 100%);
```

### Couleurs Dorées (Accents)
Utilisées pour les éléments décoratifs et accents.

```css
/* Variables CSS centralisées */
--primary-gold: #ffd700;        /* Doré principal */
--secondary-gold: #ffed4e;      /* Doré secondaire */
--tertiary-gold: #d4af37;       /* Doré tertiaire */
```

## 📝 Utilisation Pratique

### Titres Principaux
```css
.titre-important {
   background: var(--gradient-primary);
   -webkit-background-clip: text;
   -webkit-text-fill-color: transparent;
   background-clip: text;
}
```

### Boutons d'Action
```css
.bouton-principal {
   background: var(--primary-gold);
   color: #0a0a0a;
   border: 2px solid var(--primary-orange);
}

.bouton-secondaire {
   background: rgba(26, 26, 26, 0.8);
   color: #ffffff;
   border: 2px solid var(--primary-orange);
}
```

### Éléments Décoratifs
```css
.element-accent {
   background: linear-gradient(135deg, var(--primary-gold) 0%, var(--tertiary-gold) 100%);
   color: #0a0a0a;
}
```

## 🌟 Classes Utilitaires

### Dégradés Prêts à l'Emploi
```css
.text-gradient {
   background: var(--gradient-primary);
   -webkit-background-clip: text;
   -webkit-text-fill-color: transparent;
   background-clip: text;
}
```

### Fond Glassmorphism
```css
.glass-card {
   background: rgba(255, 255, 255, 0.08);
   backdrop-filter: blur(20px);
   border: 1px solid rgba(228, 126, 34, 0.2);
}
```

## 🚫 À Éviter

- ❌ Ne pas utiliser d'autres nuances d'orange/doré
- ❌ Ne pas coder en dur les couleurs dans les nouveaux fichiers
- ❌ Ne pas créer de nouvelles variables pour des couleurs similaires

## ✅ Bonnes Pratiques

- ✅ Toujours importer `FRONTEND/src/styles.css` en premier
- ✅ Utiliser les variables CSS définies
- ✅ Tester sur les modes clair/sombre
- ✅ Maintenir la hiérarchie visuelle

## 📋 Checklist pour Nouvelles Pages

- [ ] Importer les variables CSS globales
- [ ] Utiliser `--gradient-primary` pour les titres principaux
- [ ] Utiliser `--primary-gold` pour les boutons principaux
- [ ] Utiliser `--primary-orange` pour les bordures
- [ ] Tester la responsivité
- [ ] Vérifier la cohérence avec l'existant

---

*Dernière mise à jour : 2025-10-12*
*Application : FOTOL JAY - Plateforme de vente d'occasion*