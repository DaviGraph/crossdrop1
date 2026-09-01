import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://dxssiyefvhnhlixmduff.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR4c3NpeWVmdmhuaGxpeG1kdWZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU0NDU1MzAsImV4cCI6MjEwMTAyMTUzMH0.YIBDv3utTfrTtmDKf-T9TV-kEZW2bZBmtJ5E3Gkts_8";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);