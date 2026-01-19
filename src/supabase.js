// src/supabase.js
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
const SUPABASE_URL = 'https://dxabzcflqsprgvhbrigj.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR4YWJ6Y2ZscXNwcmd2aGJyaWdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg0Mzg1MjIsImV4cCI6MjA3NDAxNDUyMn0.gse-1p4u6h7yHlfng7__DG0fYzffYIl7p-f5Ra5FkEQ';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});