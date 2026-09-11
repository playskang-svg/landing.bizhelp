// One-time, keyless CI setup. Uses the existing local Firebase login.
// Default mode prints the exact plan. --apply creates the scoped resources.
import { createRequire } from 'node:module';
import { dirname } from 'node:path';
import { realpathSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { setTimeout } from 'node:timers/promises';

const project = 'landing-bizhelp';
const number = '180102015628';
const pool = 'github-bizhelp';
const provider = 'github';
const account = 'github-hosting';
const email = `${account}@${project}.iam.gserviceaccount.com`;
const resource = `projects/${number}/locations/global/workloadIdentityPools/${pool}`;
const condition = "assertion.repository_owner_id == '312365757' && assertion.repository_id == '1365143619' && assertion.ref == 'refs/heads/main' && assertion.workflow_ref == 'playskang-svg/landing.bizhelp/.github/workflows/deploy.yml@refs/heads/main'";
const roles = ['roles/firebasehosting.admin', 'roles/serviceusage.serviceUsageConsumer'];
console.log(JSON.stringify({ project, email, provider: `${resource}/providers/${provider}`, condition, roles, serviceAccountKeys: 'none' }, null, 2));
if (!process.argv.includes('--apply')) process.exit(0);

const lib = dirname(dirname(realpathSync(execFileSync('which', ['firebase'], { encoding: 'utf8' }).trim())));
const require = createRequire(`${lib}/`);
const acct = require('./auth.js').getGlobalDefaultAccount();
if (!acct) throw new Error('Existing local Firebase login required');
await require('./requireAuth.js').requireAuth({ user: acct.user, tokens: acct.tokens });
const token = await require('./apiv2.js').getAccessToken();
async function api(host, path, method = 'GET', body) {
  const response = await fetch(`https://${host}/${path}`, {
    method,
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(`${method} ${path}: HTTP ${response.status} ${result.error?.message || ''}`);
    error.status = response.status;
    throw error;
  }
  return result;
}
async function finish(host, operation) {
  let current = operation;
  for (let i = 0; !current.done && current.name && i < 30; i++) {
    await setTimeout(3000);
    current = await api(host, `v1/${current.name}`);
  }
  if (current.error) throw new Error(current.error.message);
  if (current.name && !current.done) throw new Error('Operation still pending; rerun after propagation');
}
await finish('serviceusage.googleapis.com', await api('serviceusage.googleapis.com', `v1/projects/${number}/services:batchEnable`, 'POST', {
  serviceIds: ['iam.googleapis.com', 'iamcredentials.googleapis.com', 'sts.googleapis.com'],
}));
console.log('Identity APIs enabled; billing unchanged');
const iam = 'iam.googleapis.com';
try {
  await api(iam, `v1/${resource}`);
} catch (error) {
  if (error.status !== 404) throw error;
  await finish(iam, await api(iam, `v1/projects/${number}/locations/global/workloadIdentityPools?workloadIdentityPoolId=${pool}`, 'POST', {
    displayName: 'Bizhelp GitHub deployment',
  }));
}
const mapping = { 'google.subject': 'assertion.sub', 'attribute.repository_id': 'assertion.repository_id' };
try {
  const existing = await api(iam, `v1/${resource}/providers/${provider}`);
  if (existing.attributeCondition !== condition) throw new Error('Existing provider condition differs; review it before continuing');
} catch (error) {
  if (error.status !== 404) throw error;
  await finish(iam, await api(iam, `v1/${resource}/providers?workloadIdentityPoolProviderId=${provider}`, 'POST', {
    displayName: 'Bizhelp main workflow only',
    oidc: { issuerUri: 'https://token.actions.githubusercontent.com' },
    attributeMapping: mapping,
    attributeCondition: condition,
  }));
}
try {
  await api(iam, `v1/projects/${project}/serviceAccounts/${email}`);
} catch (error) {
  if (error.status !== 404) throw error;
  await api(iam, `v1/projects/${project}/serviceAccounts`, 'POST', {
    accountId: account,
    serviceAccount: { displayName: 'Bizhelp keyless GitHub Hosting deploy' },
  });
}
const manager = 'cloudresourcemanager.googleapis.com';
const policy = await api(manager, `v1/projects/${project}:getIamPolicy`, 'POST', {});
policy.bindings ||= [];
for (const role of roles) {
  let binding = policy.bindings.find(b => b.role === role && !b.condition);
  if (!binding) { binding = { role, members: [] }; policy.bindings.push(binding); }
  const member = `serviceAccount:${email}`;
  if (!binding.members.includes(member)) binding.members.push(member);
}
await api(manager, `v1/projects/${project}:setIamPolicy`, 'POST', { policy });
const path = `v1/projects/${project}/serviceAccounts/${email}`;
const saPolicy = await api(iam, `${path}:getIamPolicy`);
saPolicy.bindings ||= [];
let binding = saPolicy.bindings.find(b => b.role === 'roles/iam.workloadIdentityUser' && !b.condition);
if (!binding) { binding = { role: 'roles/iam.workloadIdentityUser', members: [] }; saPolicy.bindings.push(binding); }
const principal = `principalSet://iam.googleapis.com/${resource}/attribute.repository_id/1365143619`;
if (!binding.members.includes(principal)) binding.members.push(principal);
await api(iam, `${path}:setIamPolicy`, 'POST', { policy: saPolicy });
const keys = await api(iam, `${path}/keys?keyTypes=USER_MANAGED`);
if (keys.keys?.length) throw new Error('Unexpected user-managed service account key');
console.log('PASS: keyless identity configured; only this repository/main/workflow can deploy; zero user-managed keys');
