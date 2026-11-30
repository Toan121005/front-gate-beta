# CP3 Beta Submission

* **Project:** AIU Front Gate Restaurant Website
* **Beta URL:** https://toan121005.github.io/front-gate-beta/
* **Hosting:** GitHub Pages
* **Repository:** `front-gate-beta` (mirror of `it363-project-toan121005`)
* **Branch:** `main`
* **Initial Beta Commit Hash:** `602e19f4197de0140e2d19aca99d5fd8d3d1b34c`
* **Updated Commit Hash (after user testing changes):** `ffd3e5b9af0a0a45c5788425f633dc57216b2a1e`
* **Status:** Beta version deployed via GitHub Pages, user-tested with 3 participants, and updated based on test findings.

---

# 1. User Testing Report

* **Project:** AIU Front Gate Restaurant Website
* **Beta URL:** https://toan121005.github.io/front-gate-beta/
* **Testing Date:** 24 November 2026
* **Participants:** 3 AIU Students (`P1`, `P2`, `P3`)

## 1.1 Testing Tasks
Participants were asked to explore the beta website independently and provide feedback on its content, usability, and available restaurant information. The testing focused on three tasks:
1. Finding the **Tom Yum Goong** dish.
2. Switching the website language from **English to Thai**.
3. Finding information about the **restaurant's history**.

## 1.2 Testing Results

| Participant | Completed Without Help | Notes |
| :--- | :---: | :--- |
| P1 – AIU Student | Yes | Completed all 3 tasks independently |
| P2 – AIU Student | Yes | Completed all 3 tasks independently |
| P3 – AIU Student | Yes | Completed all 3 tasks independently |

* **Summary:** **3 out of 3 participants (100%)** completed all tasks independently without assistance.

## 1.3 Participant Feedback & Changes Made

### P1 – AIU Student
* **Feedback:** Suggested adding the restaurant's physical address.
* **Action / Change Made:** Added the restaurant's physical location and a Google Maps directions link to the Contact section.

### P2 – AIU Student
* **Feedback:** Suggested adding a phone number for customers who want to place orders and requested the restaurant's address.
* **Action / Change Made:** Added the restaurant's public phone number and a direct calling link (`tel:`) alongside the address.

### P3 – AIU Student
* **Feedback:** Asked whether customers could order food directly through the website.
* **Analysis & Action:** Direct online ordering is outside the current project scope (which focuses on introducing the restaurant, traditional Thai dishes, and food culture). Logged as a **Future Enhancement** for a later release rather than implemented in CP3.

## 1.4 Summary Table of Improvements

| Feedback Item | Improvement / Decision | Status |
| :--- | :--- | :--- |
| Missing restaurant address | Added physical address and Google Maps directions link to the Contact section | Implemented |
| Missing phone number | Added public phone number and direct calling link (`tel: 0852822565`) | Implemented |
| Direct online food ordering request | Deferred as out-of-scope for current beta; recorded for future enhancement | Future Enhancement |

## 1.5 Conclusion
All three AIU student participants navigated the beta site and completed every task without help (100% independent completion). The session highlighted practical contact details—specifically the physical address, map link, and phone number—that were added to the `main` branch to make the beta version more useful while keeping the core focus on Thai culinary heritage and the AIU Front Gate Restaurant.

---

# 2. Partner Feedback Form Draft

**Form Title:** AIU Front Gate Restaurant Website – Partner & User Feedback Form

1. **Overall First Impression:** On a scale of 1 to 5, how clear, welcoming, and representative of the restaurant's identity is the beta website?
2. **Task & Navigation Ease:** Were you able to find the menu, restaurant history, contact details, and language switch easily without getting lost? (Yes / No — please note any friction points.)
3. **Bilingual Content (English & Thai):** How accurate and readable are the English and Thai versions? Did you notice any awkward phrasing, missing translations, or font/layout issues?
4. **Layout & Responsiveness:** How did the pages look on your screen size (mobile vs. desktop), and did any sections overlap or feel crowded?
5. **Cultural Storytelling:** Does the site communicate the cultural background and story behind the dishes effectively?
6. **Improvements & Bugs:** What specific changes, additions, or bug fixes would you recommend before the final version?

---

# 3. Peer Code Reviews (Pull Requests)

## 3.1 Reviews Given to Classmates (2 Pull Requests)
1. **PR Link 1:** https://github.com/Poe123ei/mae-meow-heritage/pull/1
   * **Comments Given:** Reviewed the opening hours update in `contact.html` (`Every day`, `10:00 - 20:00`), suggested removing the leftover `TODO` comment above line 217 once confirmed, and recommended checking spacing on smaller screens.
2. **PR Link 2:** https://github.com/Poe123ei/mae-meow-heritage/pull/2
   * **Comments Given:** Reviewed the homepage typo fixes (`Noodle` and `Khanom Thuai` in `index.html`), pointed out an extra trailing space inside `alt="Khanom Thuai "` on line 305, and suggested making the `alt` attribute slightly more descriptive for better accessibility.

## 3.2 Reviews Received from Classmates (2 Pull Requests)
1. **PR Link 1:** https://github.com/Frontend-Web-Development-2026/it363-project-toan121005/pull/1
   * **Comments Received:** "Your User Testing Report is super clear, well-structured, and covers all key details—especially the 100% completion rate across the three participants and the summary table of improvements. One quick thing to catch before merging: in Section 6 (Implementation Evidence), the Updated Commit field still has the placeholder text (Replace this line with the latest commit hash...). Be sure to replace it with your actual latest commit hash!"
2. **PR Link 2:** https://github.com/Frontend-Web-Development-2026/it363-project-toan121005/pull/2
   * **Comments Received:** Adding the restaurant address, Google Maps link, and phone calling link makes the Contact section much more practical for visitors. Just check that the text and buttons align cleanly on mobile screens and match both English and Thai translations.
---

# 4. Cultural Documentation Draft

* **Sources:** Information on the restaurant's history, background story, and signature traditional Thai dishes (including Tom Yum Goong) was gathered through an on-site interview with the AIU Front Gate Restaurant manager in Muak Lek, Saraburi, Thailand (November 2026), supplemented by general culinary background on traditional Thai dishes.
* **Permissions:** Verbal permission was obtained from the restaurant manager to feature the restaurant's story, menu items, cultural context, and location/contact details in this academic web project.
* **Credits:**
  * **Research, Writing & Translation (EN/TH):** Nguyen Huu Toan (based on interview notes with the restaurant manager).
  * **Photography / Media:**
    ![Restaurant manager's permission message](docs/screenshot/accept-message.jfif)
  