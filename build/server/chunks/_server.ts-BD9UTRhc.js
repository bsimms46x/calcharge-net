import { r as redirect } from './index-B2LGyy1l.js';
import { a as auth } from './auth-D1j1nG-y.js';
import 'jose';
import 'jose/errors';
import './prisma-BxT1E6Q4.js';
import '@prisma/client';
import './root-VNb-LWWO.js';
import './index-zn2GAhdb.js';
import './attributes-BkpMuMEJ.js';
import 'clsx';
import './shared-Cn61TZq7.js';

const GET = async ({ request }) => {
  await auth.api.signOut({ headers: request.headers });
  throw redirect(302, "/");
};

export { GET };
//# sourceMappingURL=_server.ts-BD9UTRhc.js.map
