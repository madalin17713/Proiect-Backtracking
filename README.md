# 🌌 backtracking în viața de zi cu zi - Proiect Informatică - Ignat Mădălin și Ozarchevici Mihai

## Backtracking în Viața de Zi cu Zi

### Ce este Backtracking-ul și de ce e Important?

Backtracking-ul nu este doar un concept abstract din informatică - îl folosim **zilnic** fără să ne dăm seama! Este o strategie de rezolvare a problemelor care constă în:

1. **Alegerea unei cărări** - Încercăm o soluție
2. **Explorarea în adâncime** - Mergem cât de departe putem
3. **Validarea soluției** - Verificăm dacă funcționează
4. **Întoarcerea în spate (backtrack)** - Dacă nu funcționează, revenimos și încercăm altceva

### Exemple Zilnice de Backtracking

#### 🧩 **Labirint**
Când ești într-un labirint și ajungi într-o cul-de-sac:
- Iei un drum
- Mergi înainte
- Realizezi că nu e drumul corect
- Te întorci și încerci altul
- Repet până găsești ieșirea

#### 📍 **GPS Navigation**
Aplicația de hartă calculează mai multe rute și "explorează" fiecare:
- Încearcă ruta 1
- Verifică dacă e cea mai scurtă
- Dacă nu, se întoarce și încearcă ruta 2
- Selectează cea mai bună

#### 🧩 **Sudoku**
Când rezolvi Sudoku:
- Umpi o celulă cu o cifră
- Mergi mai departe și construit pe ea
- Dacă ajungi la o contradicție (două numere la fel pe rând)
- Te întorci la celula anterioară și încerci alt număr

#### 🎮 **Jocuri Video (Chess, Poker)**
Când calculatorul joacă șah:
- Incearcă o mutare
- Explorezează toate mutările opponentului posibile
- Dacă mutarea duce la înfrângere, se întoarce
- Alege cea mai bună strategie

#### 📦 **Logistics - Planificarea Rutelor de Livrare**
Un șofer de curier:
- Pleacă cu un traseu planificat
- Dacă drumul e închis sau circulație
- Se întoarce și alege altă rută
- Continuă până termină livrările

#### 🔍 **Gasit Cheia Perdute Acasă**
Dacă pierzi cheia:
- Cauți în sufragerie (prima locație)
- Cauți sub perne, pe masă, la telefon
- Nu o găsești
- Te întorci și cauți în bucătărie
- Și tot așa până o găsești

#### 🎬 **Găsirea unui Cuvânt în Dicționar**
Când cauți rapid un cuvânt:
- Deschizi cartea la jumătate (pe cuvintele cu C, D, E)
- Dacă cuvântul incepe cu A, te întorci la jumătatea din stânga
- Repeți până găsești

---

## 📊 Structura Proiectului

Proiectul este organizat în **3 fișiere principale**:

### 1. **index.html** - Structura (HTML)
Conține elementele vizuale și structura paginii:
- Header cu titlu și navigație
- Secțiuni cu informații despre backtracking
- Carduri interactive
- Secțiuni cu probleme
- Jocuri interactive

### 2. **styles.css** - Aparență (CSS)
Continene stilurile și efectele vizuale:
- Animații (stelari scintitoare, efecte de glow, animații de bounce)
- Design responsive (funcționează pe telefon, tablă, computer)
- Culori și gradienți (tema cosmic cu culori cyan și roz)
- Hover effects și tranziții
- Grilă pentru jocuri și puzzle-uri

### 3. **script.js** - Funcționalitate (JavaScript)
Conține toată logica interactivă și jocurile

---

## 🎮 Componente și Funcționalități

### **Secțiunea 1: Backtracking - Introducere**

Această secție explică conceptul de backtracking prin:

#### 📚 **4 Carduri Educative**
1. **Ce este Backtracking?** - Definiție și principii
2. **Caracteristici Cheie** - Probleme care folosesc backtracking (N-Queens, Sudoku, Labirinti, etc.)
3. **Pași Algoritm** - Pas cu pas cum funcționează
4. **Performanță** - Complexitate timp/spațiu

#### 💻 **Exemplu Cod C++: N-Queens**
Prezintă cod complet pentru Problema N-Queens cu comentarii și explicații

#### 🎮 **Vizualizare Interactivă: 4-Queens**
Utilizatorul poate:
- Clica pe pătrățele pentru a plasa regine (👑)
- Vedea conflictele în timp real (când două regine se atacă)
- Apăsa "Auto-Rezolvă" - algoritmul backtracking găsește o soluție
- Vedea status: Valid/Invalid, numărul de conflicte

### **Secțiunea 2: Galaxii de Cunoștințe (Cards Grid)**

6 carduri cu teme generale:
- 🚀 Inovație
- 🌌 Creativitate
- 💻 Tehnologie
- 🎨 Design
- ⚡ Performanță
- 🌠 Viitor

Fiecare card are efect de hover cu gluo se mișcă după mouse

### **Secțiunea 3: De Ce Să Alegi Cosmic Explorer?**

Listează 4 caracteristici principale cu emoji:
- 🎯 Precis
- ⚙️ Eficient
- 🎪 Divertisant
- 📱 Responsiv

### **Secțiunea 4: Probleme de Informatică**

Două probleme practice cu minijocuri:

#### **Problema 1: 🐭 Soarece1 (BFS - Breadth First Search)**
**Descriere:** Un șoarece trebuie să găsească brânza într-un labirint.

**Jocul Interactiv:**
- Grilă 8x8 cu celule
- Șoarecele (🐭) la poziția (0,0)
- Brânza (🧀) la poziția (7,7)
- Peții (🧱) ca obstacole
- Utilizatorul clică pe celule pentru a marca pereți
- Apasă "Arată Soluția" - algoritmul BFS găsește cea mai scurtă cale
- Cale afișată cu ✨

**Algoritm:** BFS (explores level by level)
**Complexitate:** 
- Timp: O(n*m)
- Spațiu: O(n*m)

#### **Problema 2: 🔤 Palindrom (String Validation)**
**Descriere:** Verific dacă un cuvânt este palindrom (se citește la fel invers).

**Jocul Interactiv:**
- Input text in timp real
- Verifi instant dacă e palindrom
- Afișează lungime cuvânt
- Exemplu: "radar", "ana" = PALINDROM ✅
- Exemplu: "hello", "python" = NU e palindrom ❌

**Algoritm:** 
- Elimină caractere speciale
- Compară cu inversul
**Complexitate:**
- Timp: O(n)
- Spațiu: O(1) optimizat (sau O(n) cu inversare)

---

## 🎯 Detalierea Codului

### **script.js - Jocurile și Funcționalitățile**

#### **1. N-Queens Game** (Liniile ~1-130)
```javascript
queensState = {
    board: 4x4 matrix,
    placedQueens: counter,
    conflicts: number,
    solving: boolean
}
```

**Funcții principale:**
- `initQueensBoard()` - Renderizează tabla 4x4
- `toggleQueen(row, col)` - Plasează/scoate regina
- `checkQueensConflict()` - Detectează atacuri între regine
- `solveQueens()` - Backtracking pentru a găsi o soluție validă
- `resetQueens()` - Resetează jocul

**Logica Backtracking:**
```
Pentru fiecare rând (0 la 3):
  - Pentru fiecare coloană (0 la 3):
    - Dacă e sigur să plaseez regina:
      - O plaseaz
      - Recursive, continuu cu rândul următor
      - BACKTRACK: o scot și încerc coloană următoare
```

#### **2. Soarece1 Game (BFS)** (Liniile ~135-280)
```javascript
game1State = {
    grid: 8x8 maze,
    mousePos: [0, 0],
    cheesePos: [7, 7],
    solution: [],
    distance: 0
}
```

**Funcții principale:**
- `initGame1()` - Inițializează labirintul gol
- `renderGame1()` - Redisează grilă
- `toggleWall(i, j)` - Adaugă/elimină perete
- `bfs()` - Algoritmul BFS pentru cea mai scurtă cale
- `showSolution1()` - Găsește și afișează soluția
- `resetGame1()` - Resetează jocul

**Logica BFS:**
```
Coadă = [poziția șoarecului]
Vizitate = {poziția șoarecului}

Până coadă e goală:
  - Iau primeiro element
  - Dacă e la brânză, returnez cale
  - Explor toți vecinii (sus, jos, stânga, dreapta)
  - Adaug în coadă dacă nu e perete și neexplorat
```

#### **3. Palindrom Game** (Liniile ~285-350)
```javascript
palindromeState = {
    word: string
}
```

**Funcții principale:**
- `checkPalindrome(word)` - Verifică dacă e palindrom
- `updatePalindromeDisplay()` - Update UI în timp real
- `resetPalindrome()` - Șterge input
- `showPalindromeExamples()` - Arată exemple

**Logica:**
```
1. Elimini caractere speciale (!, @, #, etc.)
2. Transformi tot în minuscule
3. Compari cu inversul
4. Dacă e egal = PALINDROM
```

#### **4. Background Animation** (Liniile ~355-390)
**Funcția `generateStars()`:**
- Creează 100 stele cu poziții random
- Fiecare are o animație de "twinkle" (apare/dispare)
- Creează 5 nebule (blur efect cu culori gradient)
- Fiecare element are delay diferit pentru efect organic

#### **5. Scroll Animation & Effects** (Liniile ~392-450)
**Intersection Observer:**
- Detectează când carduri intră în vizualizare
- Adaugă clasa "visible" care declanșează animație
- Cards cresc în mărime la scroll

**Mouse Effects:**
- Urmărește mișcarea mouse-ului peste carduri
- Creează efect de "glow" care se mișcă cu mouse

**Smooth Scroll:**
- Clicuri pe ancore (#home, #backtracking, etc.)
- Scroll smooth către sekciune respectivă

---

## 🎨 Detalierea CSS (styles.css)

### **1. Layout Principal**
- **Flexbox & Grid:** Layout responsiv
- **Max-width: 1200px:** Container centered
- **Mobile-first:** Media queries pentru telefon

### **2. Animații**
```css
@keyframes twinkle - Stele scintitoare
@keyframes float - Nebule plutitoare
@keyframes glowing-text - Titlu cu efect glow
@keyframes title-pop - Titluri care "sar" la apariție
@keyframes bounce-icon - Iconuri care se mișcă sus-jos
@keyframes spin-icon - Iconuri care se rotesc la hover
@keyframes cheese-pulse - Brânza scintitoare
@keyframes tag-glow - Tag-uri cu aur
@keyframes code-highlight - Cod cu flash de lumină
@keyframes slide-up - Slide up din jos
@keyframes float-problem - Cards care plutesc sus-jos
```

### **3. Culori Principale**
- **Cyan:** `#00d4ff` - Text neon, borders, highlights
- **Magenta:** `#ff006e` - Titluri, accente
- **Dark Blue:** `#0a0e27` - Fundal principal
- **Transparent Cyan:** `rgba(0, 212, 255, 0.1-0.3)` - Backgrounds subtle

### **4. Carduri Interactive**
- Gradient background
- Border glow la hover
- Transform: scale up
- Box-shadow cu blur

### **5. Responsive Design**
```css
@media (max-width: 768px) {
  - Font size-uri mai mici
  - Grid collapse la 1 coloană
  - Game board: 6x6 în loc de 8x8
  - Buttons mai mici
}
```

---

## 🚀 Cum func-ionează Deschiderea Paginii

### **1. Load Event - `window.addEventListener('load', ...)`**
```
1. generateStars() - Creează background cu stelari
2. initGame1() - Inițializează Soarece1
3. initQueensBoard() - Inițializează N-Queens
```

### **2. DOMContentLoaded Event - pentru Palindrom**
```
1. Gaseste input-ul
2. Adaugă event listener pentru "input"
3. Fiecare literă declanșează updatePalindromeDisplay()
```

### **3. Scroll Animation (Dupa Load)**
```
1. IntersectionObserver vede carduri în viewport
2. Adaugă clasa "visible"
3. CSS animație se declanșează
```

---

## 📱 Fișiere și Rol

| Fișier | Rol | Linii |
|--------|-----|-------|
| **index.html** | Structura și conținut | ~800 |
| **styles.css** | Stil și animații | ~900 |
| **script.js** | Logică și interactivitate | ~600 |

---

## 🎓 Ce Ai Învățat

### **Concepte Informatice**
✅ Backtracking algorithm  
✅ BFS (Breadth First Search)  
✅ String manipulation & validation  
✅ Data structures (arrays, grids, queues)  
✅ Algorithm complexity (O notation)  
✅ Recursion (în backtracking și BFS)  

### **Web Development**
✅ HTML semantic structure  
✅ CSS animations & transitions  
✅ CSS Grid & Flexbox layout  
✅ JavaScript DOM manipulation  
✅ Event listeners (click, input, scroll)  
✅ Intersection Observer API  
✅ Responsive design  
✅ Visual effects (gradients, shadows, glows)  

### **Problem Solving**
✅ Decomposing problems  
✅ Interactive algorithm visualization  
✅ User feedback (real-time updates)  
✅ State management (game states)  

---

## 🎮 Cum să Folosești Aplicația

### **Pentru Backtracking:**
1. Scroll la "Backtracking" section
2. Citeste conceptele pe carduri
3. Vează codul C++ exemplu
4. Joacă cu 4-Queens interactive puzzle

### **Pentru Soarece1:**
1. Scroll la "Probleme de Informatică"
2. Clică pe celule pentru a adauga pereți
3. Apasă "Arată Soluția" - BFS va găsi calea
4. Apasă "Resetează" pentru labirint nou

### **Pentru Palindrom:**
1. Tastează un cuvânt în input
2. Vede instant dacă e palindrom
3. Apasă "Exemple" pentru a vedea ilustrări

---

## 💡 Extinderi Posibile

- [ ] Implementa și alte probleme de backtracking (Sudoku, N-Rooks)
- [ ] Adaugă animații pentru step-by-step execution
- [ ] Complezitate timp real cu statistici
- [ ] Salvează și compară soluții
- [ ] Dark/Light mode toggle
- [ ] Multiple languages support
- [ ] Leaderboard pentru tiempo de rezolvare
- [ ] Mobile app version

---

## 📚 Bibliografie și Surse de Informare

### **Resurse Online**

5. **GeeksforGeeks.org**
   - Articole: "Backtracking Algorithms", "Maze Problem (BFS)", "Palindrome checking"
   - URL: https://www.geeksforgeeks.org/
   - Folosit pentru: Explicații și exemplu de cod

6. **LeetCode.com**
   - Probleme practice: N-Queens (#51), Word Search (#79), Sudoku Solver (#37)
   - URL: https://www.leetcode.com/
   - Folosit pentru: Probleme de backtracking și variații

7. **Algorithmica.org**
   - Cursuri interactive despre algoritmi
   - Folosit pentru: Vizualizări și explicații step-by-step

8. **Khan Academy - Computer Science**
   - Curs: "Algorithms: Sorting and Searching"
   - URL: https://www.khanacademy.org/
   - Folosit pentru: Concepte fundamentale de algoritmi

### **Articole Academice și Bloguri**

9. **Hackerrank.com**
   - Tutoriale: "Backtracking", "Search Algorithms"
   - Folosit pentru: Probleme și soluții

10. **TopCoder**
    - Articole despre backtracking și DFS/BFS
    - URL: https://www.topcoder.com/community/
    - Folosit pentru: Explicații detaliate și exemple

11. **Codeforces Blog**
    - Articole: "Backtracking technique", "BFS introduction"
    - URL: https://codeforces.com/blog/
    - Folosit pentru: Sfaturi din comunitatea de programatori

### **Documentație Tehnică**

12. **MDN Web Docs (Mozilla)**
    - Documentare: JavaScript, CSS Grid, CSS Animations, Intersection Observer API
    - URL: https://developer.mozilla.org/
    - Folosit pentru: Web development și APIs

13. **CSS-Tricks.com**
    - Articole: CSS Grid, Flexbox, CSS Animations
    - URL: https://css-tricks.com/
    - Folosit pentru: Animații și layout-uri responsive

14. **JavaScript.info**
    - Curs complet: Modern JavaScript
    - URL: https://javascript.info/
    - Folosit pentru: Concepte JavaScript (DOM, Event Listeners, etc.)

### **Alte Surse Educaționale**

15. **Coursera - Data Structures and Algorithms**
    - Curs de Stanford University
    - Temă: Graph Algorithms, Search Methods
    - Folosit pentru: Teorie academică

16. **YouTube Channels**
    - **Abdul Bari** - "Algorithms & Data Structures"
    - **Neso Academy** - "Video Tutorials on Algorithms"
    - **Jennifer Dewalt** - "Web Development Basics"
    - Folosit pentru: Explicații vizuale și animații

17. **GitHub Repositories**
    - Algoritmi implementați în diferite limbaje
    - Exemple și best practices
    - Folosit pentru: Referință de cod

### **Librării și Framework-uri Utilizate**

18. **Vanilla JavaScript**
    - Documentare: ECMAScript 6+
    - Folosit pentru: Logica jocurilor și animații

19. **CSS3 Specifications**
    - Grid, Flexbox, Animations, Transforms
    - Folosit pentru: Styling și efecte vizuale

---

## 📖 Concepte Principale Explicate

### **Backtracking**
- Surse: Cormen et al., Skiena, GeeksforGeeks
- Backtracking este o tehnică care explorează toate soluțiile posibile
- Folosit în: Puzzle-uri, probleme de constrângeri, generare de permutații

### **BFS (Breadth-First Search)**
- Surse: Introduction to Algorithms, Khan Academy
- Algoritm pentru găsirea celui mai scurt drum
- Complexitate: O(V + E) unde V = noduri, E = muchii

### **Recursion**
- Surse: Knuth, Khan Academy
- Funcție care se apelează pe sine cu parametri diferiți
- Caz de bază și caz recursiv esențiale

### **Complexitate Algoritmi**
- Surse: Big O Analysis (Cormen), GeeksforGeeks
- O(1) = Constant
- O(n) = Linear
- O(n²) = Quadratic
- O(2^n) = Exponential (backward în backtracking)

---

## � Resurse pentru Crearea Site-ului

### **Design & Inspirație**

1. **Dribbble.com**
   - Platformă cu design inspiration
   - Galerii de website-uri cu temă cosmic și dark mode
   - Link: https://dribbble.com/
   - Folosit pentru: Inspirație pentru layout și culori

2. **Behance.net**
   - Portofoliu de designeri profesionisti
   - Animații și efecte vizuale
   - Link: https://www.behance.net/
   - Folosit pentru: Concepte de design interactive

3. **CodePen.io**
   - Galerie de coduri pen cu animații CSS/JS
   - Hover effects, shader effects
   - Link: https://codepen.io/
   - Folosit pentru: Animații și efecte vizuale

4. **Awwwards.com**
   - Premiile pentru web design
   - Site-uri cu design inovator
   - Link: https://www.awwwards.com/
   - Folosit pentru: Standarde de design modern

### **Librării CSS**

5. **Bootstrap 5**
   - Framework CSS responsiv
   - Nu folosit direct, dar inspirație pentru grid
   - Link: https://getbootstrap.com/
   - Alternativă la CSS Grid folosit

6. **Tailwind CSS**
   - Utility-first CSS framework
   - Inspirație pentru design responsiv
   - Link: https://tailwindcss.com/

7. **Animate.css**
   - Librărie cu animații CSS predefinite
   - Nu folosit direct, dar alternativă
   - Link: https://animate.style/
   - Animații bounce, fade, slide

### **Librării JavaScript**

8. **Three.js**
   - Librărie 3D JavaScript
   - Inspirație pentru efectele 3D cu carduri
   - Link: https://threejs.org/

9. **GSAP (GreenSock Animation Platform)**
   - Librărie profesionistă pentru animații
   - Alternativă la CSS animations
   - Link: https://greensock.com/

10. **AOS (Animate On Scroll)**
    - Librărie pentru animații la scroll
    - Inspirație pentru scroll effects
    - Link: https://michalsnik.github.io/aos/

### **Palete de Culori**

11. **Coolors.co**
    - Generator de palete de culori
    - Link: https://coolors.co/
    - Folosit pentru: Selectarea culorilor cyan (#00d4ff) și magenta (#ff006e)

12. **Color-hex.com**
    - Referință pentru coduri hex
    - Paleta cosmic/neon
    - Link: https://www.color-hex.com/

13. **Colordot**
    - Tool interactiv pentru alegerea culorilor
    - Link: https://color.hailpixel.com/

### **Icoane și Emoji**

14. **Emojipedia.org**
    - Referință pentru emoji și utilizare
    - Link: https://emojipedia.org/
    - Folosit pentru: Emoji-urile din design (👑, 🧀, 🐭, etc.)

15. **FontAwesome.com**
    - Icoane SVG și font
    - Link: https://fontawesome.com/
    - Alternativă la emoji pentru icoane

16. **Noun Project**
    - Icoane și simboluri
    - Link: https://thenounproject.com/

### **Animații și Efecte**

17. **Cubic-Bezier.com**
    - Tool pentru fine-tuning easing functions
    - Link: https://cubic-bezier.com/
    - Folosit pentru: Animații smooth (cubic-bezier(0.34, 1.56, 0.64, 1))

18. **Keyframes.app**
    - Visual editor pentru CSS keyframes
    - Link: https://keyframes.app/

19. **Clippy CSS Clip Path**
    - Tool pentru clip-path CSS
    - Link: https://bennettfeely.com/clippy/

### **Typography & Fonts**

20. **Google Fonts**
    - Librărie cu fonturi web gratuite
    - Link: https://fonts.google.com/
    - Folosit pentru: 'Segoe UI', alternative de font-family

21. **Font Pairing Guide**
    - Recomandări pentru combinații de fonturi
    - Link: https://fontpair.co/

### **Desenare și Design Tools**

22. **Figma.com**
    - Tool profesional pentru design UI
    - Link: https://www.figma.com/
    - Folosit pentru: Mockup-uri și prototyping

### **Tools de Développement**

23. **VS Code**
    - Editor de cod gratuit
    - Link: https://code.visualstudio.com/
    - Folosit pentru: Scrierea HTML, CSS, JavaScript

24. **Chrome DevTools**
    - Browser developer tools
    - Link: Ctrl+Shift+I în Chrome
    - Folosit pentru: Testing responsivitate și inspectare CSS

25. **Lighthouse**
    - Tool în Chrome pentru performance testing
    - Folosit pentru: Verificare performanță site

### **Version Control**

26. **Git & GitHub**
    - Sistem de control versiuni
    - Link: https://github.com/
    - Folosit pentru: Backup și versionare cod

### **Web Hosting & Deployment**

27. **Netlify**
    - Platformă pentru hosting site-uri statice
    - Link: https://www.netlify.com/
    - Alternativă pentru deployment

28. **Vercel**
    - Platformă de hosting modern
    - Link: https://vercel.com/

29. **GitHub Pages**
    - Hosting gratuit direct din GitHub
    - Link: https://pages.github.com/

### **Resurse pentru Inspirație Cosmic**

30. **Space.com**
    - Articole și imagini din spațiu
    - Link: https://www.space.com/
    - Folosit pentru: Tema cosmic și conceptul

31. **NASA Official Images**
    - Imagini libere din cosmos
    - Link: https://www.nasa.gov/
    - Inspirație pentru background

32. **Unsplash & Pexels**
    - Imagini libere de licență
    - Link: https://unsplash.com/ și https://www.pexels.com/
    - Folosit pentru: Imagini background

### **Resurse Educational pentru Development**

33. **Scrimba.com**
    - Cursuri interactive de web development
    - Link: https://scrimba.com/

34. **Udemy.com**
    - Cursuri pentru CSS Animations și JavaScript
    - Link: https://www.udemy.com/

35. **FreeCodeCamp YouTube Channel**
    - Tutoriale HTML, CSS, JavaScript
    - Link: https://www.youtube.com/@freecodecamp

36. **CodeCademy.com**
    - Tutorial C++, HTML, CSS, JavaScript, Python, etc.
    - Link: https://www.codecademy.com/

---

## 🎯 Ce Surse au Influențat Fiecare Secțiune

| Secțiune | Surse Principale |
|----------|------------------|
| Backtracking Fundamentals | Cormen, Skiena, GeeksforGeeks |
| N-Queens Problem | LeetCode, TopCoder, algoritmica.org |
| BFS & Maze | Khan Academy, Introduction to Algorithms |
| CSS Animations | CSS-Tricks, MDN Web Docs, CodePen |
| JavaScript DOM | JavaScript.info, MDN Web Docs |
| Design Responsiv | CSS-Tricks, MDN Web Docs, Dribbble |
| Tema Cosmic | NASA, Space.com, Coolors, Dribbble |
| Librării & Tools | NPM, VS Code, Chrome DevTools |

---

## 🌟 Autor

Ignat Mădălin, Ozarchevici Mihai 
Proiect Informatică - 2026  

---

**Succes în înțelegerea informaticii!** 🚀🌌
