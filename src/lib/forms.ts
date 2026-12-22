import { toast } from "sonner";
import { t } from "@/i18n";
import { supabase } from "@/integrations/supabase/client";
import { CONTACT_EMAIL } from "@/data/company";

type IntakeTable = "contact_inquiries" | "job_applications" | "beta_access_requests";

const MAX_BODY = 1500;

/** The visitor's own text as a ready-to-send email, so nothing they typed is lost. */
function emailLink(subject: string, row: Record<string, string | null>) {
  const body = Object.entries(row)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`)
    .join("\n");
  const text = body.length > MAX_BODY ? `${body.slice(0, MAX_BODY)}\n\n(Please paste the rest of your message here.)` : body;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}

/** Every public form goes through here. Returns true once the entry is stored. */
export async function submitForm(table: IntakeTable, row: Record<string, string | null>, subject: string): Promise<boolean> {
  let code: string | undefined;
  try {
    const { error } = await supabase.from(table).insert(row as never);
    if (!error) return true;
    code = error.code;
  } catch {
    // Network failure: offer email below.
  }
  if (code === "P0001") {
    toast.error(t("You have sent several messages in a short time. Please try again in 15 minutes."));
    return false;
  }
  toast.error(t("We could not send this right now. Your text is still here."), {
    duration: 20000,
    description: `${t("You can send it by email instead:")} ${CONTACT_EMAIL}`,
    action: { label: t("Email it"), onClick: () => { window.location.href = emailLink(subject, row); } },
  });
  return false;
}
