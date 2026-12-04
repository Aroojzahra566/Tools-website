import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "how-to-create-strong-passwords";
export const metadata = postMetadata(SLUG);

const s = {
  looks: "What a strong password looks like",
  guessed: "How weak passwords get guessed",
  length: "How long a password should be",
  decide: "Step 1: Decide whether you’ll store it or type it",
  generate: "Step 2a: Generate a random password",
  passphrase: "Step 2b: Create a passphrase with dice",
  rules: "Step 3: Fit the website’s password rules",
  save: "Step 4: Save it before you submit",
  method: "How our Password Generator creates a password",
  accounts: "Which password for which account",
  protect: "Keep it secure: strong isn’t the same as secure",
  stolen: "How passwords are actually stolen",
  reuse: "Never reuse a password",
  managers: "Use a password manager",
  mfa: "Turn on multifactor authentication or passkeys",
  phishing: "Don’t hand your password to a fake page",
  breach: "What to do if a password is exposed",
  change: "Should you change passwords regularly?",
  plan: "A simple plan for securing your accounts",
  faq: "Frequently asked questions",
};

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)}>
      <p>
        A strong password is long, random and used for one account only. For passwords a password manager fills in
        for you, generate 16 or more random characters. For the few you have to type from memory, pick five or more
        words at random and join them into a passphrase. Then keep it secure: save it in a password manager, turn on
        multifactor authentication, and never type it into a page you reached from an unexpected link.
      </p>
      <p>
        This guide starts with why weak passwords fail, walks through both ways of making a strong one, explains
        exactly how our generator works, and then covers the habits that stop a good password being reused, phished
        or leaked.
      </p>

      <h2 id="looks">{s.looks}</h2>
      <p>
        Weak passwords tend to look sensible to people, which is exactly why attackers try them first. Strong ones
        look meaningless.
      </p>
      <blockquote>
        <strong>Don’t use these examples.</strong> Any password published online, including every one on this page,
        should be treated as already known to attackers. Use them to see the difference, then create your own.
      </blockquote>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Example</th>
              <th scope="col">Verdict</th>
              <th scope="col">Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>password123</code>
              </td>
              <td>Weak</td>
              <td>One of the most common passwords in breach lists</td>
            </tr>
            <tr>
              <td>
                <code>Summer2026!</code>
              </td>
              <td>Weak</td>
              <td>A season, a year and a symbol: a textbook pattern</td>
            </tr>
            <tr>
              <td>
                <code>P@ssw0rd</code>
              </td>
              <td>Weak</td>
              <td>Swaps like @ for a and 0 for o are tried automatically</td>
            </tr>
            <tr>
              <td>
                <code>Jennifer1987</code>
              </td>
              <td>Weak</td>
              <td>A name and a birth year are often findable online</td>
            </tr>
            <tr>
              <td>
                <code>{"Dd}RcK35KAx_sOdb"}</code>
              </td>
              <td>Strong</td>
              <td>16 random characters from all four character types</td>
            </tr>
            <tr>
              <td>
                <code>znZgR9WQwrtt4a3fuB</code>
              </td>
              <td>Strong</td>
              <td>18 random characters; long enough not to need symbols</td>
            </tr>
            <tr>
              <td>
                <code>plaza-ember-mostly-crater-violin</code>
              </td>
              <td>Strong</td>
              <td>Five unrelated words chosen at random</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The strong examples were made by a random process, not invented by a person. How a password was created
        matters more than how complicated it looks.
      </p>
      <h2 id="guessed">{s.guessed}</h2>
      <p>
        Attackers rarely type guesses into a login page one at a time. More often they test enormous numbers of
        guesses against a leaked password database, starting with passwords already leaked from other sites and
        dictionary words, then applying the changes people usually make:
      </p>
      <ul>
        <li>
          <strong>A capital first and a number or symbol last:</strong> <code>Welcome1!</code>
        </li>
        <li>
          <strong>Years and dates:</strong> <code>Football2026</code>, <code>march0315</code>
        </li>
        <li>
          <strong>Keyboard patterns:</strong> <code>qwertyuiop</code>, <code>1qaz2wsx</code>
        </li>
        <li>
          <strong>Character swaps:</strong> <code>$unsh1ne</code>
        </li>
        <li>
          <strong>The site’s own name:</strong> <code>Netflix2026</code>
        </li>
        <li>
          <strong>One base password with a small change per site:</strong> <code>Holiday2025</code>,{" "}
          <code>Holiday2025fb</code>
        </li>
      </ul>
      <p>
        Each of these follows rules a computer can predict, so it takes a tiny fraction of the guesses a random
        password of the same length would need. That is why <code>Summer2026!</code> is far weaker than its 11
        characters suggest.
      </p>
      <h2 id="length">{s.length}</h2>
      <p>
        For a random password, length matters most. With uppercase and lowercase letters, numbers and symbols
        switched on, each extra character multiplies the number of possible passwords by 87. The table shows what our{" "}
        <Link href="/password-generator">Password Generator</Link> reports for each length. Entropy is measured in
        bits, and each extra bit doubles the number of guesses needed to try every combination.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Length</th>
              <th scope="col">Entropy</th>
              <th scope="col">Strength shown</th>
              <th scope="col">Use for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>8 characters</td>
              <td>about 52 bits</td>
              <td>Weak</td>
              <td>Only sites that refuse anything longer</td>
            </tr>
            <tr>
              <td>12 characters</td>
              <td>about 77 bits</td>
              <td>Fair</td>
              <td>Sites with a 12-character maximum</td>
            </tr>
            <tr>
              <td>16 characters</td>
              <td>about 103 bits</td>
              <td>Strong</td>
              <td>Most accounts</td>
            </tr>
            <tr>
              <td>20 characters</td>
              <td>about 129 bits</td>
              <td>Very strong</td>
              <td>Email, banking and work accounts</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        These figures apply only to passwords that are truly random. Symbols help less than you might expect: an
        18-character password without symbols (about 107 bits) is stronger than a 16-character one with them. So if a
        site rejects symbols, turn them off and add two or three characters.
      </p>
      <p>
        Official guidance points the same way. The US Cybersecurity and Infrastructure Security Agency (CISA)
        recommends{" "}
        <a href="https://www.cisa.gov/secure-our-world/use-strong-passwords" rel="noopener">
          at least 16 characters
        </a>
        , and NIST’s{" "}
        <a href="https://pages.nist.gov/800-63-4/sp800-63b.html" rel="noopener">
          Digital Identity Guidelines
        </a>{" "}
        set a minimum of 15 characters for passwords used without a second factor.
      </p>
      <h2 id="decide">{s.decide}</h2>
      <p>Before you create anything, decide how the password will be used:</p>
      <ul>
        <li>
          <strong>Stored:</strong> most passwords. A password manager fills them in, so they can be long strings of
          random characters you never need to read. Follow step 2a.
        </li>
        <li>
          <strong>Typed from memory:</strong> a handful, such as your computer or phone login and your password
          manager’s main password. These need to be strong and memorable. Follow step 2b.
        </li>
      </ul>
      <h2 id="generate">{s.generate}</h2>
      <p>
        A generator does the one thing people are bad at: being random. Use one built into your browser or password
        manager, or a standalone tool when you want to choose the exact settings.
      </p>
      <h3>With the QuickToolsWorld Password Generator</h3>
      <ol>
        <li>
          Open the <Link href="/password-generator">Password Generator</Link>. The length is set to 16 by default;
          use the quick buttons, the slider, or type any number from 4 to 128.
        </li>
        <li>
          Keep uppercase, lowercase, numbers and symbols ticked unless the website restricts them. The generator
          always includes at least one character of each ticked type.
        </li>
        <li>
          Select <strong>Generate password</strong>. Changing the length or a character type afterwards creates a
          new password to match.
        </li>
        <li>
          Select <strong>Copy password</strong>, then go to step 4 before you submit it anywhere.
        </li>
      </ol>
      <p>
        The password is created in your browser with its secure random number generator and isn’t sent anywhere.
      </p>
      <h3>With your browser’s suggestion</h3>
      <p>
        Browsers can suggest a strong password when you fill in a sign-up form, and save it in the same step. In
        Google Chrome, according to{" "}
        <a href="https://support.google.com/chrome/answer/7570435" rel="noopener">
          Chrome’s help page
        </a>
        :
      </p>
      <ol>
        <li>Sign in to Chrome on your computer.</li>
        <li>On the website’s sign-up page, select the password box.</li>
        <li>
          Select <strong>Use strong password</strong>. If it doesn’t appear, right-click the box and choose{" "}
          <strong>Generate password</strong>.
        </li>
        <li>
          Review the preview and select <strong>Use suggested password</strong>.
        </li>
      </ol>
      <p>
        Safari on iPhone, iPad and Mac offers a strong password in a new-password box when password AutoFill is on,
        with an <strong>Other Options</strong> menu for sites with strict rules. Edge, Firefox and dedicated password
        managers have similar features. If no suggestion appears, the usual causes are that password saving is turned
        off, another password manager’s extension is replacing the browser’s own, or the website doesn’t mark the
        box as a new password. In that case, use a standalone generator and save the result yourself.
      </p>
      <h2 id="passphrase">{s.passphrase}</h2>
      <p>
        A passphrase is a password made of several random words. It is long, so it’s strong, and words are easier to
        remember and type than random characters. The words must be chosen at random, not by you. Our Password Generator creates random-character passwords only, not passphrases, so use dice or a password
        manager’s passphrase option for this method. The Electronic
        Frontier Foundation publishes{" "}
        <a href="https://www.eff.org/dice" rel="noopener">
          word lists designed for dice
        </a>{" "}
        that make this easy:
      </p>
      <ol>
        <li>Download the EFF’s long word list. It has 7,776 words, one for every result of rolling five dice.</li>
        <li>Roll five dice and read the numbers in order, for example 4-1-3-6-2.</li>
        <li>Find that number in the list and write down the word.</li>
        <li>Repeat until you have at least five words. Use six for your password manager’s main password.</li>
        <li>
          Join the words with a separator such as a hyphen. If a site requires it, capitalize one word and add a
          number.
        </li>
        <li>Practise typing it a few times, and keep a copy somewhere safe until you know it by heart.</li>
      </ol>
      <p>Each word chosen this way adds about 12.9 bits of entropy:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Random words</th>
              <th scope="col">Entropy</th>
              <th scope="col">About as strong as</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>4 words</td>
              <td>about 52 bits</td>
              <td>8 random characters</td>
            </tr>
            <tr>
              <td>5 words</td>
              <td>about 65 bits</td>
              <td>10 random characters</td>
            </tr>
            <tr>
              <td>6 words</td>
              <td>about 78 bits</td>
              <td>12 random characters</td>
            </tr>
            <tr>
              <td>7 words</td>
              <td>about 90 bits</td>
              <td>14 random characters</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The comparison assumes all four character types (87 options). Words you pick yourself, a favourite quote or
        song lyrics are far easier to guess, because they appear in the phrase lists attackers use. The UK National
        Cyber Security Centre’s{" "}
        <a
          href="https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/three-random-words"
          rel="noopener"
        >
          three random words
        </a>{" "}
        advice is a simpler version of the same idea.
      </p>
      <h2 id="rules">{s.rules}</h2>
      <p>
        Many websites still insist on at least one uppercase letter, lowercase letter, number and symbol. A generated
        password with all four types ticked meets these rules automatically. NIST’s guidelines now tell services not
        to require character mixtures, because people satisfy them in predictable ways, but until every site follows
        that advice:
      </p>
      <ul>
        <li>
          <strong>Symbols rejected?</strong> Some sites accept only certain symbols. Turn symbols off and add two or
          three characters of length.
        </li>
        <li>
          <strong>Maximum length too short?</strong> Use the longest password the site allows, and turn on two-step
          sign-in.
        </li>
        <li>
          <strong>Passphrase rejected?</strong> Replace spaces with hyphens, capitalize one word and add a digit.
        </li>
        <li>
          <strong>Refused as “too common” or “breached”?</strong> Create a new random password rather than adjusting
          the old one.
        </li>
      </ul>
      <p>Don’t edit a generated password by hand to make it fit. Change the settings and generate a new one.</p>

      <h2 id="save">{s.save}</h2>
      <p>
        Save the new password in your password manager <em>before</em> you submit the form. If the page fails or you
        close the tab, a random password that only exists on your clipboard is gone, and you’ll need to reset it.
      </p>
      <ul>
        <li>
          Keep it in a password manager, not a notes app, spreadsheet, screenshot or email to yourself. Those are
          rarely encrypted and often synced to several places.
        </li>
        <li>
          Windows clipboard history (Win + V), some phone keyboards and clipboard apps keep copied text. Our generator
          doesn’t clear your clipboard, so copy something else afterwards if that applies to you.
        </li>
        <li>
          Turn on two-step sign-in for important accounts, starting with your email, which can reset most of your
          other passwords.
        </li>
      </ul>

      <h2 id="method">{s.method}</h2>
      <p>
        If you use our <Link href="/password-generator">Password Generator</Link>, you should be able to check how it
        works rather than take it on trust. This is exactly what happens when you select <strong>Generate
        password</strong>, taken from the tool’s source code:
      </p>
      <ol>
        <li>
          <strong>The character pool is built</strong> from the types you ticked: 26 uppercase letters, 26 lowercase
          letters, 10 digits and 25 symbols (<code>{"!@#$%^&*()-_=+[]{};:,.?/~"}</code>), 87 characters in total. With{" "}
          <strong>Avoid look-alike characters</strong> on, <code>I</code>, <code>O</code>, <code>l</code>,{" "}
          <code>0</code> and <code>1</code> are removed, leaving 82.
        </li>
        <li>
          <strong>Random numbers come from <code>crypto.getRandomValues()</code></strong>, the browser’s
          cryptographically secure generator, which draws on the operating system’s randomness. JavaScript’s{" "}
          <code>Math.random()</code>, which is predictable and not designed for security, is never used.
        </li>
        <li>
          <strong>Each character is picked without bias.</strong> A random 32-bit number is turned into a position in
          the pool. Simply taking the remainder would make the first few characters slightly more likely, so numbers
          from the uneven top end of the range are thrown away and drawn again (rejection sampling). Every character
          is equally likely.
        </li>
        <li>
          <strong>One character from each ticked type is placed first,</strong> so the result always passes “must
          contain a number and a symbol” rules. The rest are drawn from the whole pool, and then the positions are
          shuffled with a Fisher–Yates shuffle using the same secure randomness, so the guaranteed characters
          don’t sit at the start.
        </li>
        <li>
          <strong>Strength is calculated, not guessed:</strong> length × log<sub>2</sub>(pool size). For 16
          characters from 87, that is 16 × 6.44 ≈ 103 bits. Guaranteeing one character of each type removes a tiny
          fraction of the possible passwords, so the true figure is a fraction of a bit lower than the one shown.
        </li>
        <li>
          <strong>Nothing leaves your device.</strong> The password exists only in the page. It isn’t sent to our
          server, saved in your browser’s storage or logged, and closing the tab discards it.
        </li>
      </ol>
      <p>
        We checked this behaviour by generating 5,000 twenty-character passwords with look-alike characters
        switched off: none contained <code>I</code>, <code>O</code>, <code>l</code>, <code>0</code> or{" "}
        <code>1</code>, and every one contained all four character types. What the meter can’t do is judge a
        password you made up yourself. A person-made password like <code>Summer2026!</code> follows patterns, so its
        real strength is far below what its length and character types suggest.
      </p>

      <h2 id="accounts">{s.accounts}</h2>
      <p>Every account needs its own password, but not every account needs the same kind:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Account</th>
              <th scope="col">What to create</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Password manager</td>
              <td>A six-word random passphrase you memorize, plus two-step sign-in</td>
            </tr>
            <tr>
              <td>Computer or phone login</td>
              <td>A passphrase of five or more words, because you type it often</td>
            </tr>
            <tr>
              <td>Email and banking</td>
              <td>20 or more random characters, stored in your manager, plus two-step sign-in</td>
            </tr>
            <tr>
              <td>Shopping, social media and other websites</td>
              <td>16 or more random characters, stored in your manager</td>
            </tr>
            <tr>
              <td>Home Wi-Fi</td>
              <td>
                A long passphrase that is easy to read aloud, or share it with a{" "}
                <Link href="/blog/how-to-create-a-qr-code">Wi-Fi QR code</Link>
              </td>
            </tr>
            <tr>
              <td>Work accounts</td>
              <td>Follow your employer’s policy and tools</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="protect">{s.protect}</h2>
      <p>
        A strong password protects against guessing. Many accounts are taken over without anyone guessing anything:
        the password is reused, phished or leaked. Strength is a property of the password; security depends on how
        it is used and protected. The sections below cover the habits that keep a strong password secure.
      </p>
      <h3 id="stolen">{s.stolen}</h3>
      <p>Knowing how attackers get passwords shows which habits matter most:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Attack</th>
              <th scope="col">How it works</th>
              <th scope="col">What protects you</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Credential stuffing</td>
              <td>Email and password pairs leaked from one site are tried automatically on many others.</td>
              <td>A unique password for every account</td>
            </tr>
            <tr>
              <td>Phishing</td>
              <td>A fake sign-in page, email or message tricks you into entering your password.</td>
              <td>Password manager autofill, multifactor authentication, passkeys</td>
            </tr>
            <tr>
              <td>Cracking a leaked database</td>
              <td>Stolen password hashes are tested offline against billions of guesses.</td>
              <td>Long, random passwords</td>
            </tr>
            <tr>
              <td>Guessing</td>
              <td>Common passwords and personal details are tried against a login page.</td>
              <td>Random passwords with no personal information</td>
            </tr>
            <tr>
              <td>Malware</td>
              <td>Software on your device records keystrokes or steals saved data.</td>
              <td>Updated software, multifactor authentication</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Only two of these five attacks are stopped by a strong password alone. The rest need the habits below.
      </p>

      <h2 id="reuse">{s.reuse}</h2>
      <p>
        Data breaches happen to large and small companies alike, and leaked email and password pairs are bought, sold
        and shared. Attackers load them into tools that try each pair on email providers, shops, banks and social
        networks. This is credential stuffing, and it works because many people use the same password in several
        places.
      </p>
      <p>
        Reusing a password with a small change, such as <code>Holiday2025</code> becoming <code>Holiday2026</code>, is
        not much better. Once attackers have one version, the variations are easy to try. A unique, unrelated password
        for every account means a breach at one site exposes that site only.
      </p>

      <h2 id="managers">{s.managers}</h2>
      <p>
        Nobody can remember dozens of random passwords, and nobody should try. A password manager generates, stores
        and fills in your passwords, so you only need to remember one strong main password. Your saved passwords are
        stored encrypted.
      </p>
      <ul>
        <li>
          <strong>Built-in managers</strong> come with Chrome, Edge, Firefox, Safari and Apple, Google and Microsoft
          accounts. They are free and easy to start with.
        </li>
        <li>
          <strong>Dedicated password managers</strong> work across different browsers and devices and often add
          features such as secure sharing and breach alerts.
        </li>
      </ul>
      <p>Whichever you choose, protect it properly:</p>
      <ul>
        <li>Give it a long, unique main password or passphrase that you use nowhere else.</li>
        <li>Turn on multifactor authentication for the password manager or the account it belongs to.</li>
        <li>Set up its recovery method, because losing access to it means losing access to everything inside.</li>
        <li>
          Use its sharing feature when someone else needs a password, instead of sending it by text message, chat or
          email.
        </li>
      </ul>
      <p>
        The UK National Cyber Security Centre recommends password managers in its{" "}
        <a href="https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online" rel="noopener">
          top tips for staying secure online
        </a>
        .
      </p>

      <h2 id="mfa">{s.mfa}</h2>
      <p>
        Multifactor authentication (MFA), also called two-step verification, asks for a second proof that it’s you
        after your password. If your password is stolen, the attacker still needs that second factor. Not every option
        is equally strong:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Second factor</th>
              <th scope="col">How it works</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Passkey or security key</td>
              <td>Your device or a physical key confirms the sign-in</td>
              <td>Designed to resist phishing</td>
            </tr>
            <tr>
              <td>Authenticator app</td>
              <td>A code that changes every 30 seconds, or a prompt to approve</td>
              <td>A good choice for most accounts</td>
            </tr>
            <tr>
              <td>Text message (SMS) code</td>
              <td>A one-time code sent to your phone number</td>
              <td>Much better than nothing, but codes can be phished or intercepted</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Start with your email account, because it can reset the passwords of almost everything else. Then add MFA to
        banking, shopping, social media and cloud storage. CISA’s guide to{" "}
        <a href="https://www.cisa.gov/secure-our-world/turn-mfa" rel="noopener">
          turning on MFA
        </a>{" "}
        explains the options.
      </p>
      <p>
        A <strong>passkey</strong> can also replace the password entirely. It is stored on your device or in your
        password manager and unlocked with your fingerprint, face or device PIN. Passkeys can’t be reused across
        sites or typed into a fake page, so they are worth turning on wherever they are offered.
      </p>

      <h2 id="phishing">{s.phishing}</h2>
      <p>
        No password is strong enough to survive being typed into a fake website. Phishing messages create urgency, such
        as a locked account, a failed delivery or an unpaid invoice, and link to a convincing copy of a real sign-in
        page. CISA’s guide to{" "}
        <a href="https://www.cisa.gov/secure-our-world/recognize-and-report-phishing" rel="noopener">
          recognizing and reporting phishing
        </a>{" "}
        lists the warning signs. A few habits help:
      </p>
      <ul>
        <li>Go to important sites by typing the address or using a bookmark, not by following links in messages.</li>
        <li>
          Treat it as a warning if your password manager doesn’t offer to fill in your password. Managers match the
          exact web address, so a lookalike domain gets nothing.
        </li>
        <li>Never share a sign-in code with anyone who contacts you, even if they claim to be from the company.</li>
      </ul>

      <h2 id="breach">{s.breach}</h2>
      <p>
        If a service tells you about a breach, your password manager shows an alert, or you notice activity you don’t
        recognize, act quickly:
      </p>
      <ol>
        <li>Change the password for that account to a new, randomly generated one.</li>
        <li>Change it anywhere else you used the same or a similar password.</li>
        <li>Turn on multifactor authentication if it wasn’t on already.</li>
        <li>Sign out of other sessions and review connected apps, forwarding rules and recovery details.</li>
      </ol>
      <p>
        You can check whether your email address appears in known breaches at{" "}
        <a href="https://haveibeenpwned.com/" rel="noopener">
          Have I Been Pwned
        </a>
        .
      </p>

      <h2 id="change">{s.change}</h2>
      <p>
        Not on a fixed schedule. NIST’s{" "}
        <a href="https://pages.nist.gov/800-63-4/sp800-63b.html" rel="noopener">
          Digital Identity Guidelines (SP 800-63B)
        </a>{" "}
        tell services not to force periodic password changes, because people respond with small, predictable edits.
        Change a password when there’s a reason: a breach, suspicious activity, or after sharing it with someone. The
        same guidelines ask services to accept long passwords, allow pasting so password managers work, and reject
        passwords known to have been breached.
      </p>

      <h2 id="plan">{s.plan}</h2>
      <p>You don’t have to fix every account at once. Work through them in order of importance:</p>
      <ol>
        <li>Choose a password manager and give it a strong, unique main password.</li>
        <li>Secure your main email account: a new random password and multifactor authentication.</li>
        <li>Do the same for banking, payment apps and your phone’s app store or cloud account.</li>
        <li>Replace any password you have used on more than one site, starting with the most important accounts.</li>
        <li>Check your email address on Have I Been Pwned and change any password that appears in a breach.</li>
        <li>Add new accounts to the password manager as you sign in to them over the following weeks.</li>
      </ol>

      <ArticleFaq
        items={[
          {
            q: "How do I create a strong password?",
            a: (
              <>
                Decide whether you need to remember it. If not, generate 16 or more random characters with a tool such
                as our <Link href="/password-generator">Password Generator</Link> or your browser, and save it in a
                password manager. If you do, roll dice to pick five or more random words and join them into a
                passphrase. Either way, use it for one account only.
              </>
            ),
          },
          {
            q: "How long should a password be?",
            a: "At least 16 random characters for most accounts, and 20 or more for email, banking and anything you never type yourself. For a passphrase, use five or more random words. Use a shorter password only when a website won’t accept a longer one, and turn on two-step sign-in for that account.",
          },
          {
            q: "Can I make a strong password from a word I like?",
            a: "Not really. Attackers test dictionary words with the usual changes, such as a capital letter, swapped characters and a number on the end, before anything else. If you want something memorable, use several words chosen at random instead of one word you picked yourself.",
          },
          {
            q: "Is a passphrase better than a random password?",
            a: "It is easier to remember and type, not stronger. Five random words are about as strong as 10 random characters, so a passphrase needs more length to match a 16-character random password. Use passphrases for the few passwords you type and random characters for everything a password manager stores.",
          },
          {
            q: "Is it safe to use a password suggested by my browser?",
            a: "Yes. Suggestions from Chrome, Safari, Edge and Firefox are randomly generated and saved straight away, which is safer than inventing a password. Protect the account they are saved to with a strong password and two-step sign-in.",
          },
          {
            q: "Can I use one of the example passwords on this page?",
            a: "No. Any password published online should be treated as known to attackers, however random it looks. Use the examples to see what strong passwords look like, then generate your own.",
          },
          {
            q: "What is the safest way to manage passwords?",
            a: "Use a reputable password manager with a strong, unique main password and multifactor authentication turned on. It stores your passwords encrypted, fills them in only on the matching website, and lets you use a different random password everywhere without remembering any of them.",
          },
          {
            q: "Why should I avoid reusing passwords?",
            a: "When one website is breached, attackers try the leaked email and password on many other websites automatically. If you reused the password, those accounts are exposed too. A unique password limits the damage to the one site that was breached.",
          },
          {
            q: "Are password managers safe to use?",
            a: "Security agencies including the UK’s NCSC recommend them, because the alternative is usually reused or weak passwords. Passwords are stored encrypted, and a manager won’t fill them in on a lookalike phishing site. Protect the manager itself with a strong main password and multifactor authentication.",
          },
          {
            q: "Is it safe to save passwords in my browser?",
            a: "For most people, yes, provided your device has a screen lock, your browser account has multifactor authentication, and nobody else uses your browser profile. Built-in managers in Chrome, Safari, Edge and Firefox store passwords encrypted and can generate strong ones for you.",
          },
          {
            q: "Can a strong password guarantee my account is safe?",
            a: "No. A strong, unique password protects against guessing and reuse attacks, but not against phishing, malware or a breach at the service itself. Combine it with multifactor authentication and care about where you sign in.",
          },
        ]}
      />
    </ArticleLayout>
  );
}
