import { r as redirect } from './index-B2LGyy1l.js';
import { g as getServerSession, i as isAdminEmail, s as svelteKitHandler, a as auth } from './auth-D1j1nG-y.js';
import 'jose';
import 'jose/errors';
import './prisma-BxT1E6Q4.js';
import '@prisma/client';
import './root-VNb-LWWO.js';
import './index-zn2GAhdb.js';
import './attributes-BkpMuMEJ.js';
import 'clsx';
import './shared-Cn61TZq7.js';

let building = false;

const handle = async ({ event, resolve }) => {
  const session = await getServerSession(event.request.headers);
  event.locals.user = session?.user ? {
    sub: session.user.id,
    email: session.user.email,
    roles: isAdminEmail(session.user.email) ? ["admin"] : []
  } : null;
  if (event.url.pathname.startsWith("/admin")) {
    if (!session?.user) throw redirect(302, `/login?next=${encodeURIComponent(event.url.pathname)}`);
    if (!isAdminEmail(session.user.email)) throw redirect(302, "/");
  }
  return svelteKitHandler({ auth, event, resolve, building });
};

export { handle };
//# sourceMappingURL=hooks.server-BrnrIrsS.js.map
