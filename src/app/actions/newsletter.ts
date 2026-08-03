"use server";

import { subscribeToNewsletter, type SubscribeResult } from "@/lib/newsletter";

export type NewsletterState = SubscribeResult | null;

export async function subscribeAction(
  _previous: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const email = String(formData.get("email") ?? "").trim();
  return subscribeToNewsletter(email);
}
