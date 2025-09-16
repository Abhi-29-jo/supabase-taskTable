import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

const SUPABASE_URL = 'https://supabase.com/dashboard/project/ultopdmijghfqbgtvphm';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVsdG9wZG1pamdoZnFiZ3R2cGhtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgwMTc4ODAsImV4cCI6MjA3MzU5Mzg4MH0.BCZ2fTLoLeWhuic-3-SNS2YMpqOZ45MMSiYc0YD25Xw ';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
