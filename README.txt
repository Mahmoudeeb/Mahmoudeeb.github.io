SITE STRUCTURE
  index.html                      landing page (name, three sections)
  projects/index.html             all projects (cards)
  projects/heatsink-cfd/          the heat sink project site, unchanged
  research/index.html             research, split into Ongoing / Completed
  about/index.html                about page (plain HTML, edit directly)
  assets/css/site.css             styles for the pages above
  assets/js/site.js               menus + lists, built from ONE data block at the top

ADD A PROJECT
  1. Copy the project folder into projects/ (it needs its own index.html).
  2. Add an entry to SITE.projects in assets/js/site.js.
  The dropdown menu, landing page and Projects page update by themselves.

ADD RESEARCH
  Add an entry to SITE.research.ongoing or SITE.research.completed.
  Move an entry from ongoing to completed when it finishes.

GITHUB PAGES
  Upload the contents of this folder to the repository root. Keep your CNAME
  file (custom domain) in the root. The old root index.html (the heat sink
  page) now lives in projects/heatsink-cfd/.
