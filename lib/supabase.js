import { createClient } from '@supabase/supabase-js';
export const db = () => createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY, { auth: { persistSession: false } });
export const BUCKET = 'files';
export const MAX = (Number(process.env.MAX_FILE_MB) || 50) * 1024 * 1024;
export const BLOCKED = ['exe','bat','cmd','com','scr','msi','vbs','ps1','html','htm','php'];
