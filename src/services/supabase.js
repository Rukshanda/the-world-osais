import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://rulgophjwuvftykixwqe.supabase.co";
const supabaseKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ1bGdvcGhqd3V2ZnR5a2l4d3FlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4MzY4ODU4NywiZXhwIjoyMDk5MjY0NTg3fQ.HW9BWAKdcTfLczNonRvAF_IM_TEe7edH07pRq4IteNY"
 const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;



 