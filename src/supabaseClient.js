import { createClient } from '@supabase/supabase-js';

// Replace these with your actual project credentials from the Supabase Dashboard
// Path: Settings > API
const supabaseUrl = 'https://zluwgtgrhenzyzfkwfxy.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpsdXdndGdyaGVuenl6Zmt3Znh5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg1Nzg1ODksImV4cCI6MjA5NDE1NDU4OX0.4AFJGmuN51aqOJ-N6_uzrwOEik9VDgd0iGziE6vhG30';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
