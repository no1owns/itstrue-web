# Removing the two withdrawn images from the public repository and its history

**Status: documentation only. Nothing here has been run.** No history has been rewritten, no force-push made, no file deleted. Each step that rewrites history needs the project owner's written go-ahead first.

## Facts

| Item              | Detail                                                                                                                                                                                                                                                                |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repository        | `no1owns/itstrue-web`, **public**                                                                                                                                                                                                                                     |
| Files             | `public/photos/113567A6-D519-4172-B6FD-682AD4781B0C.jpeg` (733,418 bytes) and `public/photos/IMG_9399.jpeg` (534,850 bytes)                                                                                                                                           |
| SHA-256           | `76b67c916dae4acf14ad1db60f82059468bae3da1c41c6061b4a50ad88ff0b96` and `ebdf2a117ab101910216dd31a08fdd90247d28bcdbe6fa18faea3a5d602f95c6`                                                                                                                             |
| Added in          | commit `0d1fcae` ("photos", 2026-10-26), the only commit that touches either path. Every later commit descends from it (32 commits in the repository in total)                                                                                                        |
| On the website?   | No. The build removes unused photos (`scripts/prune-unused-media.mjs`), so neither file is published. They are still viewable and downloadable on GitHub                                                                                                              |
| Other copies      | The Figma export board original 47 (`03781314`) is byte-identical to the first file. Figma is separate from GitHub. It was removed from every Figma layout, component and the production board on 2026-11-27 (see [asset-reconciliation.md](asset-reconciliation.md)) |
| Pull requests     | PR #1, #2 and #3 are merged. GitHub keeps `refs/pull/<n>/head` for each, and those refs keep the old commits reachable by SHA after a force-push                                                                                                                      |
| Branches and tags | Only `main` (local and remote). No tags                                                                                                                                                                                                                               |

Taking the files out of the website, or deleting them in a new commit, does not remove them from GitHub: the old commit, every clone and every fork still contain them.

## Recommended approach

The cleanest, safest result is to rewrite history **once**, on a fresh mirror clone, verify it, and only then replace `main`. Do it in this order. Stop after any step if something looks wrong.

### Step 0. Decide, before anything else (owner)

1. Is the concern a rights problem, a privacy problem, or just "not approved for use"? A rights or privacy problem justifies steps 5 and 6. "Not approved" may only need steps 1 to 4.
2. Is a short outage of the staging site acceptable? Making the repository private is a stop-gap with a cost: GitHub Pages on a private repository needs a paid plan, so staging may go offline.
3. Agree a quiet window. Nobody pushes to the repository while this happens, and anyone with a clone is told to discard it afterwards.

### Step 1. Stop-gap that does not rewrite history (can be done now, reversible)

- Remove the two files from the working tree in a normal commit on `main` (`git rm`), so the tip no longer shows them. They remain in history.
- Optionally set the repository to **private** until step 4 is finished (Settings, General, Danger Zone, Change visibility). This stops casual viewing and clones immediately. It does not undo copies already made.
- Do not rely on `.gitignore`, the prune script or a later "delete" commit as the fix.

### Step 2. Back up, then rewrite on a mirror clone (needs approval)

```bash
# 2a. Full backup of the current state (keep it private, outside GitHub)
git clone --mirror https://github.com/no1owns/itstrue-web.git itstrue-web-backup.git

# 2b. Work on a second, fresh mirror
git clone --mirror https://github.com/no1owns/itstrue-web.git itstrue-web-clean.git
cd itstrue-web-clean.git

# 2c. Rewrite: remove only the two paths from every commit
pip install git-filter-repo        # or use the package manager
git filter-repo --invert-paths \
  --path public/photos/113567A6-D519-4172-B6FD-682AD4781B0C.jpeg \
  --path public/photos/IMG_9399.jpeg
```

`git filter-repo` is preferred over BFG or `git filter-branch`: it is maintained, fast and handles refs correctly. Commit `0d1fcae` and every commit after it get new SHAs (the other photos in `0d1fcae` stay).

### Step 3. Verify before anything is pushed

```bash
git log --all --oneline -- public/photos/113567A6-D519-4172-B6FD-682AD4781B0C.jpeg public/photos/IMG_9399.jpeg   # must print nothing
git rev-list --all --objects | grep -E '113567A6|IMG_9399'                                                         # must print nothing
git count-objects -vH                                                                                              # size should drop by about 1.2 MB
```

Then check out the rewritten `main` in a scratch folder and confirm it matches the current `main` except for those two files: `diff -r` of the two trees, `npm ci`, `npm run validate` and a `BASE_PATH=/itstrue-web` build must pass.

### Step 4. Replace `main` (needs explicit approval, at the agreed time)

- If branch protection blocks force-pushes, allow them for the duration only, then restore the protection.
- Push only `main`, with `git push --force-with-lease origin main`. Do not use `--mirror` or `--all`.
- Confirm the Pages deployment and CI run on the new head and are green.
- Everyone with a clone runs `git fetch origin && git reset --hard origin/main` (or re-clones). Open branches and pull requests based on old commits must be recreated.

### Step 5. Remove what a force-push cannot reach (GitHub Support)

A force-push leaves the old commits in these places:

- the `refs/pull/1/head`, `refs/pull/2/head` and `refs/pull/3/head` refs and their merge refs;
- cached views of the old commit SHAs and the raw file URLs;
- any fork or clone.

Ask GitHub Support to remove cached views and run garbage collection, giving them the commit SHAs (`0d1fcae` and its descendants, from the backup), the two file paths and the PR numbers. Their procedure and contact form are in "Removing sensitive data from a repository" in the GitHub documentation. Also check Insights, Forks for forks of the repository: a fork keeps everything and can only be removed by its owner or by GitHub Support.

**If the images must be gone with no doubt** (a legal or privacy reason), the only complete option is to create a new repository with the cleaned history, move the Pages setting and secrets across, and delete the old repository. That loses PR and issue history and changes the URL, but it removes the PR refs and the old objects together.

### Step 6. Keep it from coming back

- Replace the two files with approved images, with a rights record for each (`src/content/media/`).
- Keep raw owner photos and videos out of the public repository altogether: a private repository, private storage, or Git LFS in a private repository. Only optimized, approved web images belong here.
- Add a CI check that fails if either SHA-256 above (or any file listed as withdrawn) appears in the tree.
- Board original 47 and both photographs are already removed from Figma (2026-11-27), so nothing built from the design can bring them back.

## What cannot be undone

Anyone who has already cloned, forked or downloaded the files keeps them, and so may caches and search engines. No step above recalls those copies. If the images are sensitive, treat them as exposed since the commit date, 2026-10-26 and follow the legal or privacy process that applies.

## What was and was not done in this change

Not done: any `git filter-repo` or BFG run, any force-push, any visibility change, any contact with GitHub Support, any deletion of the two files. Done: this document, the hashes and commit above, and a note in [BASELINE.md](BASELINE.md).
