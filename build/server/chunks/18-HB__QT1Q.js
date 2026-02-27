import { f as fail, r as redirect } from './index-B2LGyy1l.js';
import { i as isAdminEmail, a as auth } from './auth-CG9NA0RP.js';
import 'jose';
import 'jose/errors';
import './prisma-BxT1E6Q4.js';
import '@prisma/client';
import './root-CCVyjiN2.js';
import './index-BrS9Qg4I.js';
import './attributes-B1PJBKSq.js';
import 'clsx';
import './shared-Nl3oiqAU.js';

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

const index = 18;
let component_cache;
const component = async () => component_cache ??= (await import('./_page.svelte-CD7BC77v.js')).default;
const server_id = "src/routes/login/+page.server.ts";
const imports = ["_app/immutable/nodes/18.6y8u1l82.js","_app/immutable/chunks/S7BMpcSa.js","_app/immutable/chunks/DgG3ffAx.js","_app/immutable/chunks/ZOOa9T0x.js","_app/immutable/chunks/BRRCfdy9.js","_app/immutable/chunks/CssGN5He.js","_app/immutable/chunks/DWDCkr5E.js"];
const stylesheets = ["_app/immutable/assets/18.eEpgD1mn.css"];
const fonts = [];

export { component, fonts, imports, index, _page_server_ts as server, server_id, stylesheets };
//# sourceMappingURL=18-HB__QT1Q.js.map
