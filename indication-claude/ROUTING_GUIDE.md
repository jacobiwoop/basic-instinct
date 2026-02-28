# 🔀 Guide d'intégration — Routing LuxConnect

## 1. Installer React Router

```bash
npm install react-router-dom
```

---

## 2. Structure des fichiers à créer/modifier

```
src/
├── main.tsx                  ← MODIFIER (remplacer App par AppRouter)
├── router/
│   └── index.tsx             ← CRÉER (le routeur)
├── components/
│   └── AppLayout.tsx         ← CRÉER (remplace App.tsx)
└── pages/
    ├── HomePage.tsx          ← CRÉER
    ├── ProfilePage.tsx       ← CRÉER
    ├── LivePage.tsx          ← CRÉER
    ├── MessagesPage.tsx      ← CRÉER
    ├── CreditsPage.tsx       ← CRÉER
    └── NotFoundPage.tsx      ← CRÉER
```

---

## 3. Modifier main.tsx

```tsx
// AVANT
import App from './App.tsx';
createRoot(...).render(<App />);

// APRÈS
import { AppRouter } from './router';
createRoot(...).render(<AppRouter />);
```

---

## 4. Modifier Sidebar.tsx — Ajouter onNavigate

Ajouter `onNavigate` dans les props et remplacer les `<button>` par des liens :

```tsx
// Ajouter dans les props
interface SidebarProps {
  // ...existant...
  onNavigate: (path: string) => void;
}

// Remplacer les NavItem par des liens cliquables
<NavItem label="Feed"          onClick={() => onNavigate('/')} />
<NavItem label="Messages"      onClick={() => onNavigate('/messages')} />
<NavItem label="Acheter 🪙"   onClick={() => onNavigate('/credits')} />
```

---

## 5. Modifier Header.tsx — Ajouter onNavigateCredits

```tsx
interface HeaderProps {
  // ...existant...
  onNavigateCredits: () => void;
}

// Afficher le solde de crédits et rendre cliquable
<button onClick={onNavigateCredits} className="...">
  350 🪙
</button>
```

---

## 6. Modifier Stories.tsx — Ajouter onClickStory

```tsx
interface StoriesProps {
  onClickStory: (username: string) => void;
}

// Dans le map des stories, rendre cliquable
<div onClick={() => onClickStory(story.name)}>
  ...
</div>
```

---

## 7. Modifier Feed.tsx — Ajouter onClickCard

```tsx
interface FeedProps {
  // ...existant...
  onClickCard: (username: string) => void;
}

// Dans le map des posts, rendre le nom cliquable
<span onClick={() => onClickCard(post.user.name)} className="cursor-pointer hover:underline">
  {post.user.name}
</span>
```

---

## 8. Résultat final — Routes disponibles

| URL | Page |
|-----|------|
| `/` | Feed + Stories |
| `/profile/luna_star` | Profil de luna_star |
| `/live/1` | Page live #1 |
| `/messages` | Page messages |
| `/messages/3` | Conversation avec user #3 |
| `/credits` | Acheter des crédits |
| `/*` | Page 404 |

---

## 9. Navigation dans le code

```tsx
// Depuis n'importe quel composant
import { useNavigate } from 'react-router-dom';

const navigate = useNavigate();

navigate('/profile/luna_star');   // aller au profil
navigate('/credits');              // aller aux crédits
navigate(-1);                      // retour en arrière
```
