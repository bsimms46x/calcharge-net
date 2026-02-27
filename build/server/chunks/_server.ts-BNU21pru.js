import { r as redirect } from './index-B2LGyy1l.js';
import { a as auth } from './auth-CG9NA0RP.js';
import 'jose';
import 'jose/errors';
import './prisma-BxT1E6Q4.js';
import '@prisma/client';
import './root-CCVyjiN2.js';
import './index-BrS9Qg4I.js';
import './attributes-B1PJBKSq.js';
import 'clsx';
import './shared-Nl3oiqAU.js';

const GET = async ({ request }) => {
  await auth.api.signOut({ headers: request.headers });
  throw redirect(302, "/");
};

export { GET };
//# sourceMappingURL=_server.ts-BNU21pru.js.map
