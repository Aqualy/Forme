import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import { secureSession } from './secureSession';
import type { Database } from '@/types/database';
import { request } from '@/data/repositories/network';
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const configured = !!(
  url?.match(/^https:\/\/[a-z0-9]+\.supabase\.co\/?$/) && key?.startsWith('sb_publishable_')
);
export const supabase = createClient<Database>(
  configured ? url! : 'https://unconfigured.invalid',
  configured ? key! : 'unconfigured',
  {
    auth: {
      storage: secureSession,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
      flowType: 'implicit',
    },
    global: {
      fetch: async (input, init) => {
        const address =
          typeof input === 'string' ? input : 'url' in input ? input.url : input.toString();
        const method = init?.method?.toUpperCase() ?? 'GET';
        const safe =
          method === 'GET' ||
          method === 'HEAD' ||
          /\/rpc\/(search_designs|taste|facets|related_designs)$/.test(new URL(address).pathname);
        return request(address, init, safe);
      },
    },
  },
);
