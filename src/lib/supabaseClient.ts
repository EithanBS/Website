import { createClient } from '@supabase/supabase-js';

// Hardcoded — replace the strings below with your keys (risky: will be bundled and possibly committed)
const SUPABASE_URL = 'https://zxsdpitbgbnfkshipqmk.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp4c2RwaXRiZ2JuZmtzaGlwcW1rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE1NjgwODYsImV4cCI6MjA3NzE0NDA4Nn0.VhTTtcyqFg-K1HmKXm2I8ZD6o0sQjdnhswJEeu9afZw';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);