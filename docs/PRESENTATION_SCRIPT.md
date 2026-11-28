# CSE103 Lab 4 Presentation Script & Viva Guide (8–10 Minutes)

**Presenter**: Piyush Jain | **Roll No.**: `2601730208` | **Section**: B | **Course**: CSE103  
**University**: K.R. Mangalam University, Gurugram

---

## 1. Timed Presentation Flow (~9 Minutes Total)

### Minute 0:00 – 1:15 | Introduction & Academic Identity (Q4.1)
> "Good morning/afternoon faculty. I am Piyush Jain, a first-year B.Tech CSE (AI & ML) student in Section B, Roll No. `2601730208`. In Semester 1, I secured an **8.73 SGPA**, received the **Dean's Honour Certificate**, currently serve as **Class Representative**, and helped organise **AI Buildathon 2.0** on campus.
>
> For Question 4.1, I updated my GitHub profile README cleanly without animated clutter, documented exact profile settings (fixing location typos to Gurugram), and prepared `LINKEDIN_PROFILE.md` with copy-ready About, Education, Experience, and Project sections plus the networking checklist."

### Minute 1:15 – 2:30 | ATS-Friendly One-Page Resume (Q4.2)
> "For Question 4.2, I created `my_resume_v1.pdf` from an editable HTML source (`docs/resume_v1.html`). It adheres strictly to ATS rules: single A4 page, single-column black-and-white layout, Arial font, no photographs, no objective block, no skill percentage bars, and verified details including my `8.73 SGPA` explicitly labelled as SGPA rather than CGPA, Dean's Honour Certificate, PJ Study, EMG-Controlled Bionic Hand, and verified links."

### Minute 2:30 – 4:45 | Live Demo — Lab 3 Reorganisation & CLI/Tests (Q4.3)
Run these exact commands live in Terminal inside `cse103-lab-LAB3`:

```bash
cd /Users/piyush/Desktop/csf/cse103-lab-LAB3
git log --oneline -n 8
python3 src/main.py
python3 src/main.py --github-user Piyushjain1857
pytest -v
./scripts/sys_report.sh
./scripts/api_check.sh Piyushjain1857
```

**What to explain while commands run**:
- "We preserved every Lab 3 commit (`b910530` through `1dd46c9`), moved code cleanly with `git mv`, expanded `.gitignore`, added `tests/test_main.py` and `tests/test_coding_practice.py` (passing via `pytest`), and included non-destructive Bash utility scripts and `docs/setup.md`."

### Minute 4:45 – 6:30 | Coding Platforms & Six-Semester AI/ML Roadmap (Q4.4 & Q4.5)
- Open `PROGRESS.md` and `LEARNING_ROADMAP.md` inside `developer-portfolio`:
  - Show truthful verified platform data (`LeetCode: 406 solved — 109 Easy / 224 Medium / 73 Hard`, `HackerRank Python Basic: Pending` with local tested starter modules in `src/hackerrank_practice.py` and `src/leetcode_practice.py`, `freeCodeCamp: Pending`).
  - Highlight weekly targets (`3 HackerRank + 1 LeetCode Easy + 10 freeCodeCamp steps`) and 3-month milestones.
  - Walk through **Track B (Data Science & AI/ML)** 1–4 self-assessment table and Semesters 1–6 progression from Python & Git to PyTorch EMG gesture classification and LLM/RAG systems.

### Minute 6:30 – 8:30 | Live Portfolio Website Walkthrough (Q4.6)
- Open `developer-portfolio/index.html` in Chrome (locally or at `https://piyushjain1857.github.io/developer-portfolio/`).
- Demonstrate:
  - Semantic HTML5 sections (`About`, `Skills`, `Projects`, `Learning Roadmap`, `Achievements & Leadership`, `Coding Profiles & Contact`).
  - Zero-framework pure CSS3 editorial layout & responsive inspection at Desktop (`1440px`), Tablet (`768px`), and Mobile (`375px`).
  - Working project filter tabs and clean theme toggle (vanilla JS) plus accessible keyboard navigation (`Tab`, visible `:focus-visible` outline, skip link).

### Minute 8:30 – 9:00 | Wrap-Up & Question Readiness
> "All artifacts are organised cleanly across `Piyushjain1857`, `cse103-lab-LAB3`, `developer-portfolio`, and `LAB4_SUBMISSION`. I am ready for your questions."

---

## 2. Practice Viva Questions & Concise Answers (18 Questions)

1. **What are the Four Zones of Git?**  
   Working Directory (local edits), Staging Area (`git add` index), Local Repository (`git commit` history in `.git/`), and Remote Repository (`git push`/`git pull` on GitHub).
2. **Why did you use `git mv` instead of plain `mv` when reorganising Lab 3?**  
   `git mv` tracks file renames cleanly in Git history rather than showing an unrelated delete + create pair.
3. **What are Conventional Commits and why use them?**  
   Standardised prefixes (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`) that make commit logs machine-readable and quick for teammates to scan.
4. **Why avoid committing `.env`, `__pycache__/`, and `.DS_Store`?**  
   `.env` can leak API keys/secrets; `__pycache__/` contains binary bytecode; `.DS_Store` is macOS Finder metadata irrelevant across operating systems.
5. **What is the difference between `SGPA` and `CGPA`?**  
   SGPA (Semester Grade Point Average) measures performance for one semester (`8.73` in Sem 1); CGPA (Cumulative GPA) averages across all completed semesters.
6. **Why does an ATS resume avoid multi-column layouts, photos, and skill bars?**  
   Automated Applicant Tracking Systems read text top-to-bottom left-to-right; columns, graphics, and progress bars scramble keyword parsing and waste space.
7. **How can a reviewer verify `my_resume_v1.pdf` has selectable text and isn't an image?**  
   Highlighting text directly in Preview/browser, checking via `PDFKit`/`pdftotext`, or inspecting extracted character counts cleanly.
8. **How does `PJ Study` handle document access cleanly?**  
   React 18 + Vite PWA communicates with a Node.js Express API backed by PostgreSQL/Prisma ORM and uses a Google Drive OAuth2 proxy to stream materials without exposing credentials to the browser.
9. **How did you filter noisy muscle signals in the EMG-Controlled Bionic Hand?**  
   We sampled the MyoWare analog voltage on pin `A3`, smoothed high-frequency noise with an Exponential Moving Average (`alpha = 0.12`), and used hysteresis thresholds to drive three MG90S servos without jitter.
10. **Explain the $O(n)$ Two Sum solution vs brute force.**  
    Brute force checks every pair in $O(n^2)$ time; storing seen elements in a dictionary (`value -> index`) checks `target - num` in $O(1)$ average lookup, reducing total time to $O(n)$ at $O(n)$ space cost.
11. **How do you solve Palindrome Number in $O(1)$ extra space?**  
    Reject negatives and trailing zeros (except `0`), reverse only the second half of digits numerically using `% 10` and `// 10`, and stop when `x <= reversed_half`.
12. **Why mock `urllib.request.urlopen` in `tests/test_main.py`?**  
    Unit tests should run deterministically offline without failing when GitHub API rate-limits or network drops occur.
13. **What is the difference between `GET` and `POST` in REST APIs?**  
    `GET` retrieves resources safely and idempotently (like `GET /users/Piyushjain1857`), while `POST` submits payloads to create new server resources.
14. **Why build `developer-portfolio` in pure HTML5, CSS3, and Vanilla JS instead of React?**  
    Lab 4 evaluates foundational semantic markup, CSS Flexbox/Grid responsiveness, Core Web Vitals simplicity, and zero-build GitHub Pages deployment without framework overhead.
15. **How does your portfolio site remain accessible to keyboard and screen reader users?**  
    It uses a single `<h1>`, sequential heading hierarchy, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), a skip-to-content link, `aria-pressed` filter state updates, native `:focus-visible` contrast rings, and `prefers-reduced-motion` safeguards.
16. **How did you handle responsive typography and layout without heavy media-query bloat?**  
    Intrinsic CSS Grid (`repeat(auto-fit, minmax(..., 1fr))`), CSS Custom Properties, dynamic viewport sizing (`dvh`), and `clamp()` fluid typography paired with `prefers-color-scheme` support.
17. **What does GitHub Pages deploy for a project repository?**  
    It serves static files (`index.html`, `style.css`, `script.js`) directly from the selected branch (`main` root `/` or `/docs`) over HTTPS at `https://<username>.github.io/<repo>/`.
18. **Why keep incomplete certifications marked `Pending` in `PROGRESS.md`?**  
    Academic integrity requires truthful reporting: only completed and verified certificates/submissions are marked done, while upcoming milestones carry clear target dates.
