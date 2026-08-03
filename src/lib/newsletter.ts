import "server-only";

export interface SubscribeResult {
  ok: boolean;
  message: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Single integration point for newsletter signups.
 * Point NEWSLETTER_ENDPOINT at the provider (Mailchimp, Brevo, RD Station…)
 * and nothing else in the app needs to change.
 */
export async function subscribeToNewsletter(
  email: string,
): Promise<SubscribeResult> {
  if (!EMAIL.test(email)) {
    return { ok: false, message: "Informe um e-mail válido." };
  }

  const endpoint = process.env.NEWSLETTER_ENDPOINT;

  if (!endpoint) {
    console.warn(
      `[newsletter] NEWSLETTER_ENDPOINT não configurado — inscrição de ${email} não foi enviada a nenhum provedor.`,
    );
    return { ok: true, message: "Pronto! Você receberá nossas novidades." };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    return {
      ok: false,
      message: "Não foi possível concluir agora. Tente novamente.",
    };
  }

  return { ok: true, message: "Pronto! Você receberá nossas novidades." };
}
