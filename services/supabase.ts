import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import config from "@/config";

// const supabaseUrl = "https://ueiihkxyuhmhmilnhhwv.supabase.co";
// const supabaseAnonKey =
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVlaWloa3h5dWhtaG1pbG5oaHd2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDA2MDU1NDAsImV4cCI6MjA1NjE4MTU0MH0.uXgKYJ2CjE1cIKdHYJxCIxqvx5V0vROlb1we7Wu-JKQ";
const supabaseUrl = config.supabaseUrl!;
const supabaseAnonKey = config.supabaseAnonKey!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
});
