import test from 'node:test';
import assert from 'node:assert/strict';

import { PROFILE } from '../src/data/profile.js';
import { DESKTOP_CARDS, PROJECTS, PROJECT_CATEGORIES } from '../src/data/projects.js';
import { OPEN_SOURCE } from '../src/data/openSource.js';
import { NOTES } from '../src/data/notes.js';
import { filterProjects } from '../src/lib/filterProjects.js';

test('desktop cards count and safe portrait-aware bounds', () => {
  assert.equal(DESKTOP_CARDS.length, 6);
  for (const card of DESKTOP_CARDS) {
    assert.ok(card.id && card.desktopLabel && card.kind);
    assert.ok(card.anchorX >= 8 && card.anchorX <= 90, `anchorX out of bounds: ${card.id}`);
    assert.ok(card.anchorY >= 14 && card.anchorY <= 80, `anchorY out of bounds: ${card.id}`);
    // Ensure cards do not overlap Adarsh's face zone (x: 42..74, y: 12..62)
    const inFaceZone =
      card.anchorX >= 42 && card.anchorX <= 74 && card.anchorY >= 12 && card.anchorY <= 62;
    assert.equal(inFaceZone, false, `card ${card.id} overlaps portrait face zone`);
  }
});

test('project catalog integrity and zero banned/dead URLs', () => {
  assert.equal(PROJECTS.length, 16);
  assert.ok(PROJECT_CATEGORIES.includes('All'));

  const liveUrls = PROJECTS.map((p) => p.liveUrl).filter(Boolean);
  assert.deepEqual(liveUrls.sort(), [
    'https://adarsh-gautam-sys.github.io/CurrAlign-AI/',
    'https://clinicareai.web.app',
    'https://spironolactone-atlas.vercel.app',
  ]);

  for (const project of PROJECTS) {
    assert.match(project.repoUrl, /^https:\/\/github\.com\/adarsh-gautam-sys\//);
    assert.ok(Array.isArray(project.techStack) && project.techStack.length > 0);
  }
});

test('privacy and asset hygiene across all data modules', () => {
  const serialized = JSON.stringify({ PROFILE, DESKTOP_CARDS, PROJECTS, OPEN_SOURCE, NOTES });
  assert.equal(serialized.includes('8863069513'), false, 'Phone number must not leak publicly');
  assert.equal(serialized.includes('images.higgs.ai'), false, 'No higgs CDN hotlinks');
  assert.equal(serialized.includes('framerusercontent.com'), false, 'No framer CDN hotlinks');
  assert.equal(serialized.includes('us-central1.run.app'), false, 'No dead Cloud Run links');
  assert.equal(serialized.includes('a.run.app'), false, 'No dead Cloud Run links');
  assert.equal(serialized.toLowerCase().includes('career-pilot'), false, 'career-pilot omitted');
});

test('open source data uses verified merged PRs and links', () => {
  assert.equal(OPEN_SOURCE.stats.mergedPRs, 241);
  const sumMerged = OPEN_SOURCE.repositories.reduce((acc, r) => acc + r.mergedCount, 0);
  assert.equal(sumMerged, OPEN_SOURCE.stats.mergedPRs);
  assert.equal(OPEN_SOURCE.repositories.length, OPEN_SOURCE.stats.repositories);
  assert.ok(OPEN_SOURCE.featuredPRs.length >= 6);
  for (const pr of OPEN_SOURCE.featuredPRs) {
    assert.equal(pr.status, 'merged', `only merged PRs should appear: ${pr.url}`);
    assert.match(pr.url, /^https:\/\/github\.com\/.+\/pull\/\d+$/);
  }
  assert.ok(
    OPEN_SOURCE.repositories.some((r) => r.name.includes('EnterpriseRAG-AI')),
    'EnterpriseRAG-AI must be spotlighted'
  );
});

test('filterProjects filters by category and case-insensitive search query', () => {
  assert.equal(filterProjects(PROJECTS, { category: 'All', query: '' }).length, 16);

  const flagship = filterProjects(PROJECTS, { category: 'Flagship', query: '' });
  assert.ok(flagship.length >= 4);
  assert.ok(flagship.every((p) => p.tier === 'flagship'));

  const pytorchMatches = filterProjects(PROJECTS, { category: 'All', query: 'pytorch' });
  assert.ok(pytorchMatches.some((p) => p.id === 'clinicare-ai'));
  assert.ok(pytorchMatches.some((p) => p.id === 'torchdebug-openenv'));

  const combined = filterProjects(PROJECTS, { category: 'PromptWars', query: 'smog' });
  assert.equal(combined.length, 1);
  assert.equal(combined[0].id, 'clearday');
});
