import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const site = join(root, 'site');
const out = join(site, 'dist');
const docs = [
  ['Overview', 'Repository introduction', 'README.md'], ['Overview', 'Executive summary', 'EXECUTIVE_SUMMARY.md'], ['Overview', 'Birth of the ledger', 'THE_BIRTH_OF_THE_LEDGER.md'], ['Overview', 'Timestamp proof', 'TIMESTAMP_PROOF.md'], ['Overview', 'Time capsule', 'TIMECAPSULE.txt'],
  ['Chronology', 'Chronological ledger', 'timeline/timeline.md'], ['Protocol', 'Handover protocol', 'docs/handover-protocol.md'], ['Protocol', 'Key concepts', 'docs/key-concepts.md'], ['Protocol', 'Observations', 'docs/observations.md'], ['Evidence', 'Evidence log', 'docs/EVIDENCE_LOG.md'], ['Evidence', 'Exhibit quick guide', 'docs/EXHIBIT_QUICK_GUIDE.md'], ['Evidence', 'Courtroom analysis', 'docs/courtroom.md'], ['Evidence', 'Prior art', 'docs/prior-art.md'], ['Evidence', 'Prior-art claim', 'docs/PRIOR_ART_CLAIM.md'], ['Replication', 'Replication kit', 'docs/REPLICATION_KIT.md'], ['Replication', 'Key prompts', 'prompts/key-prompts.md'], ['Replication', 'Visual prompts', 'prompts/VISUAL_PROMPTS.md'], ['Archive', 'Archive guide', 'archive/README.md'], ['Archive', 'Technical paper (PDF)', 'paper/paper.pdf', 'pdf'], ['Manifestos', 'Archaeologist report', 'manifesto/ARCHAEOLOGIST_REPORT.md'], ['Manifestos', 'Challenge', 'manifesto/CHALLENGE.md'], ['Manifestos', 'Last will', 'manifesto/LAST_WILL.md'], ['Related', 'Franchise bible', 'franchise/FRANCHISE_BIBLE.md'], ['Related', 'Citation metadata', 'CITATION.cff']
].map(([group, title, path, type = 'markdown']) => ({ group, title, path, type }));

await mkdir(out, { recursive: true });
for (const file of ['index.html', 'styles.css', 'fix.css', 'redesign.css', 'app.js', 'locale-map.js', 'favicon.svg', 'robots.txt', 'sitemap.xml']) await cp(join(site, file), join(out, file));
await cp(join(root, 'assets'), join(out, 'assets'), { recursive: true });
for (const doc of docs) { const target = join(out, 'record', doc.path); await mkdir(dirname(target), { recursive: true }); await writeFile(target, await readFile(join(root, doc.path))); }
await mkdir(join(out, 'record'), { recursive: true });
await writeFile(join(out, 'record', 'manifest.json'), JSON.stringify({ source: 'https://github.com/axamir/persistent-ai-lineage', documents: docs }, null, 2));
console.log(`Built Persistent AI Lineage reading room with ${docs.length} local documents.`);
