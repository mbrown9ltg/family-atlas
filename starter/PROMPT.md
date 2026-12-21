# Prompt for Claude

Attach `family-atlas-starter.zip` to a new chat, fill in the four blanks and paste everything below the line.

---

I want you to build a family atlas for my family from the attached starter kit. Read `README.md` in the zip first. It documents the data format, the settings in `family.js`, and the mistakes to look for.

**About my family**

- The atlas should lead down to: ______ (for example "our kids Ada and Ben, born 2015 and 2018 in Denver", or "me, born 1984 in Minneapolis")
- My FamilySearch person ID: ______ (it looks like ABCD-123 and is on your profile page)
- If the atlas leads to children, the other parent's FamilySearch ID: ______
- How far back to go: ______ (12 generations is a good start)

**What to build**

1. Unpack the kit. Do not change `index.html` or the map files. Replace `data.json` and `family.js` with my family.
2. Read my tree from FamilySearch, working upward from the IDs above. I will sign in myself in the browser; never ask for or type my password. For each ancestor collect the name, birth and death years, birthplace with coordinates, the places they lived with dates, the number of records attached, and their ID. If you cannot reach FamilySearch, tell me and I will attach a GEDCOM export instead.
3. Only read from FamilySearch. Do not edit my tree, even to fix an obvious mistake. Tell me about the mistake instead.
4. Fill in `family.js`: the four grandparents, the eight branches, heritage percentages worked out from where each line's earliest known ancestor was born, and a first set of 15 to 30 stories.
5. Publish the atlas as an artifact so I can open it, then show me the list of problems you found.

**Checks to run before you show me anything**

- Compare each birthplace as typed against the standardized place and its coordinates. Fix any that land in the wrong country.
- Flag any parent who was under 13 or over 60 (mothers) or 75 (fathers) when the child was born, or who died before the birth.
- Remove any stop on a person's path that does not fit the date, such as the western United States before 1800.
- Where a birthplace is only a country, put the dot with the nearest relatives and flag it as estimated.
- For every famous ancestor, royal line, war service or rank, look for a source outside the tree. Mark each story as sound, unproven or doubtful, and say which it is.

**Living people**

Show living people by name and birth year only. No day or month, no photos, and never list them under events. Ask me before publishing anything outside Claude.

**How to work**

Ask me when something is unclear instead of guessing. Do not invent facts to fill a gap: an empty field is better than a wrong one. When you finish a round of changes, tell me what you checked and what you could not check.
