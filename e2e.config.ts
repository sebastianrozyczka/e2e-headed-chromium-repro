import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

export default {
  targets: [
    {
      engine: web(),
      app: {
        url: 'http://localhost:47913',
        command: { executable: 'node', args: ['server.ts'] },
      },
    },
  ],
} satisfies E2EConfig;
