# Plan: Refactor to Unified Index and Modular Structure

## Goal
Unify the application into a single `index.html` and migrate all CSS and JavaScript into dedicated modular files to improve maintainability and follow best practices.

## Current context / assumptions
- Current structure in `C:/Users/P/Desktop/Olivia/Source/`: `catalog.html` contains all HTML, CSS, and JS.
- Project uses TDD and git version control.
- All functional requirements (i18n, Splash, Parallax) must be preserved.

## Architecture / proposed approach
- Create a clean `assets/` structure (`assets/css/`, `assets/js/`, `assets/img/`).
- Migrate styles to `assets/css/style.css`.
- Migrate scripts to `assets/js/main.js` and `assets/js/i18n.js`.
- Create `index.html` as the new entry point, importing these modules.
- Ensure `manifest.json` points to `index.html`.

## Step-by-step tasks

### Task 1: Create modular directory structure
- Create the necessary folders.
```bash
mkdir C:/Users/P/Desktop/Olivia/assets
mkdir C:/Users/P/Desktop/Olivia/assets/css
mkdir C:/Users/P/Desktop/Olivia/assets/js
```
- Verification: `ls -d C:/Users/P/Desktop/Olivia/assets/*` should show `css`, `js`.

### Task 2: Migrate Styles
- Extract the `<style>` content from `Source/catalog.html` into `C:/Users/P/Desktop/Olivia/assets/css/style.css`.
- Update `Source/catalog.html` to link this file: `<link rel="stylesheet" href="assets/css/style.css">`.
- *Note:* Ensure `@import` for fonts remains at the top of the CSS file.

### Task 3: Migrate Scripts
- Extract the JS logic into two files:
    - `C:/Users/P/Desktop/Olivia/assets/js/i18n.js`: Contains `translations` object and `setLang`/`toggleLang` functions.
    - `C:/Users/P/Desktop/Olivia/assets/js/main.js`: Contains `DOMContentLoaded` event, splash, stagger, parallax, and `toggleFicha`.
- Update `Source/catalog.html` to reference these:
    ```html
    <script src="assets/js/i18n.js"></script>
    <script src="assets/js/main.js"></script>
    ```

### Task 4: Unify and Rename Entry Point
- Rename `Source/catalog.html` to `index.html` and move it to `C:/Users/P/Desktop/Olivia/`.
- Update all internal asset links (e.g., `<script src="assets/...">` instead of `Source/assets/...`).
- Update `manifest.json`: `start_url` should be `index.html`.

### Task 5: Cleanup and Verification
- Remove empty `Source/` folder.
- Run the existing test suite: `python C:/Users/P/Desktop/Olivia/Source/test_catalog.py` (ensure test file path is updated).
- Commit changes.

## Tests / validation
- TDD cycle per task:
    - Task 2 (CSS): Verify styles are applied in browser.
    - Task 3 (JS): Verify interactive elements (Menu, Accordion, Splash) work.
    - Final Validation: Run `python C:/Users/P/Desktop/Olivia/Source/test_catalog.py` to ensure all functionality is preserved.

## Risks, tradeoffs, and open questions
- Risk: Incorrect path references in new `index.html`. Mitigation: Careful path verification after move.
- Open question: None.
