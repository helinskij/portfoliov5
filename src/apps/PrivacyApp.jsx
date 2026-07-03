import { PERSONAL } from '../data/content'

const H = ({ children }) => (
  <h3 className="mt-5 mb-1.5 font-mono text-[11px] font-bold tracking-[0.25em] text-neon uppercase">{children}</h3>
)
const P = ({ children }) => <p className="text-xs leading-relaxed text-ink/85">{children}</p>

export default function PrivacyApp() {
  return (
    <div className="p-5 sm:p-6">
      <h2 className="font-display text-sm font-bold tracking-[0.25em] text-ink">PRIVACY POLICY</h2>
      <p className="mt-1 font-mono text-[10px] text-dim">last updated: July 2026 · applies to {PERSONAL.website}</p>

      <H>1. Who I am</H>
      <P>
        This website is the personal portfolio of {PERSONAL.name}, {PERSONAL.location}. Contact:{' '}
        {PERSONAL.email}.
      </P>

      <H>2. What data is collected</H>
      <P>
        This site has no user accounts, no advertising and no analytics. The only personal data processed is
        what you voluntarily submit through the contact form: your name, email address and message content.
      </P>

      <H>3. Contact form (Formspree)</H>
      <P>
        The contact form is processed by Formspree Inc. (formspree.io). When you submit the form, your name,
        email and message are transmitted to Formspree's servers and forwarded to my inbox. Formspree acts as
        a data processor; see their privacy policy at formspree.io/legal/privacy-policy. Legal basis: your
        consent (Art. 6(1)(a) GDPR), given by actively submitting the form.
      </P>

      <H>4. TryHackMe badge</H>
      <P>
        The About window embeds a public profile badge served by tryhackme.com. Loading it causes your browser
        to request a resource from TryHackMe's servers, which may log your IP address like any web request.
      </P>

      <H>5. Local storage</H>
      <P>
        This site stores a few technical preferences in your browser's localStorage/sessionStorage (sound
        on/off, cookie notice dismissed, snake high score and grid-record champion flag, boot-seen flag).
        These never leave your device and contain no personal data. No tracking cookies are set.
      </P>

      <H>6. Fonts</H>
      <P>Fonts are self-hosted and bundled with the site — no requests are made to Google Fonts servers.</P>

      <H>7. Your rights</H>
      <P>
        Under the GDPR you have the right to access, rectify, erase and port your data, and to withdraw consent
        at any time. If you emailed me or used the form and want your message deleted, write to {PERSONAL.email}.
        You may also lodge a complaint with your supervisory authority (in Poland: UODO).
      </P>
    </div>
  )
}
