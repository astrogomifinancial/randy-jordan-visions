import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { inquirySchema } from "@/lib/inquiry-schema";
import { submitInquiry } from "@/lib/inquiry.functions";

export function PricingGuide({ full = false }: { full?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [emailSent, setEmailSent] = useState(true);
  const send = useServerFn(submitInquiry);
  const field = "mt-2 w-full border-b border-input bg-background py-3 text-base outline-none focus:border-gold";
  return <Dialog onOpenChange={() => { setSent(false); setError(""); }}>
    <DialogTrigger asChild><Button variant="link" className="h-auto whitespace-normal p-0 text-left text-sm font-normal text-muted-foreground hover:text-gold">{full ? "Want the full price list? Get the pricing guide." : "Get the pricing guide"}</Button></DialogTrigger>
    <DialogContent className="w-[calc(100%-2rem)] border-gold/30 sm:rounded-none">
      <DialogTitle className="font-head text-3xl uppercase">{sent ? "Got it." : "Get the pricing guide"}</DialogTitle>
      <DialogDescription>{sent ? emailSent ? "Check your inbox." : "Your request is saved. Please call 478-578-4072 if you don't hear from us." : "A little about you and what you're planning."}</DialogDescription>
      {!sent && <form className="mt-2 space-y-5" onSubmit={async (e) => {
        e.preventDefault(); const values = new FormData(e.currentTarget); setBusy(true); setError("");
        try { const data = inquirySchema.parse({ kind: "pricing-guide", fullName: values.get("name"), email: values.get("email"), planning: values.get("planning"), website: values.get("website") });
          const result = await send({ data }); setEmailSent(result.emailSent); setSent(true);
        } catch { setError("We couldn't send that request. Please try again or call 478-578-4072."); } finally { setBusy(false); }
      }}>
        <label className="block text-sm">Name<input name="name" autoComplete="name" required minLength={2} maxLength={100} className={field} /></label>
        <label className="block text-sm">Email<input name="email" type="email" autoComplete="email" required maxLength={255} className={field} /></label>
        <label className="block text-sm">What are you planning? (optional)<textarea name="planning" rows={3} maxLength={3000} className={field} /></label>
        <input name="website" className="hidden" tabIndex={-1} aria-hidden="true" autoComplete="off" defaultValue="" />
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="submit" disabled={busy} className="min-h-12 bg-gold px-7 text-gold-foreground hover:bg-gold/90">{busy ? "Sending…" : "Send Request"}</Button>
      </form>}
    </DialogContent>
  </Dialog>;
}