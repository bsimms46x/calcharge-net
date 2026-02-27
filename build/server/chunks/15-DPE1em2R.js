import { f as fail, r as redirect } from './index-B2LGyy1l.js';
import { i as isAdminEmail, a as auth } from './auth-D1j1nG-y.js';
import 'jose';
import 'jose/errors';
import './prisma-BxT1E6Q4.js';
import '@prisma/client';
import './root-VNb-LWWO.js';
import './index-zn2GAhdb.js';
import './attributes-BkpMuMEJ.js';
import 'clsx';
import './shared-Cn61TZq7.js';

const load = async ({ url, locals }) => {
  if (locals.user) throw redirect(302, "/admin");
  return { next: url.searchParams.get("next") || "/admin" };
};
const actions = {
  signIn: async ({ request, url }) => {
    const form = await request.formData();
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");
    const next = String(form.get("next") || "/admin");
    const result = await auth.api.signInEmail({
      headers: request.headers,
      body: { email, password }
    });
    if (!result?.user) return fail(400, { message: "Invalid credentials", email, next });
    if (!isAdminEmail(result.user.email)) return fail(403, { message: "This account is not allowlisted for admin.", email, next });
    throw redirect(303, next);
  },
  signUp: async ({ request }) => {
    const form = await request.formData();
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");
    if (!isAdminEmail(email)) return fail(403, { message: "Email not allowlisted in ADMIN_EMAILS", email });
    const result = await auth.api.signUpEmail({
      headers: request.headers,
      body: { name: name || "Admin", email, password }
    });
    if (!result?.user) return fail(400, { message: "Unable to create account", email });
    throw redirect(303, "/admin");
  }
};

var _page_server_ts = /*#__PURE__*/Object.freeze({
  __proto__: null,
  actions: actions,
  load: load
});

const index = 15;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-BWrtmlRL.js')).default;
const server_id = "src/routes/login/+page.server.ts";
const imports = ["_app/immutable/nodes/15.CGfQi_uv.js","_app/immutable/chunks/B1EaTQHD.js","_app/immutable/chunks/105-2-Fm.js","_app/immutable/chunks/__3f-HtR.js","_app/immutable/chunks/Dt6AUUZl.js","_app/immutable/chunks/BON55iW9.js","_app/immutable/chunks/B03p8uHT.js"];
const stylesheets = ["_app/immutable/assets/15.eEpgD1mn.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=15-DPE1em2R.js.map
