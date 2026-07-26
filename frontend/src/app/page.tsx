/**
 * CS CAMPUS — Home Page Redirect
 * Redirects to dashboard or login based on auth state
 */
import { redirect } from "next/navigation";

export default function Home() {
  redirect("/dashboard");
}
