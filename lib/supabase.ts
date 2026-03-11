
import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = 'https://tjfqlutqsxhdraoraoyb.supabase.co';
export const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRqZnFsdXRxc3hoZHJhb3Jhb3liIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2ODE0ODk0MiwiZXhwIjoyMDgzNzI0OTQyfQ.Ch5IpM7iBV_JSvtMR8qoTnx1osx4Jx11wkKIwBYKCzM';

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
  global: {
    headers: { 'x-application-name': 'foodie-premium-spa' }
  }
});
