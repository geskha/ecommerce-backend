import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { PrismaService } from '../database/prisma.service';
import { PrismaClient } from '@prisma/client';
import { admin, bearer, jwt } from 'better-auth/plugins';

const prisma = new PrismaService();
export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),
  admin: {
    disableAdminProtection: true,
  },
  emailAndPassword: {
    enabled: true,
    disableSignUp: false,
    requireEmailVerification: false,
    maxPasswordLength: 100,
    minPasswordLength: 6,
  },
  plugins: [bearer(), jwt(), admin()],
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 60 * 60,
      strategy: 'jwt',
      refreshCache: true,
    },
  },
  account: {
    storeStateStrategy: 'cookie',
    storeAccountCookie: true,
  },
  advanced: {
    disableCSRFCheck: true,
  },
});
