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
  accounts: "Which password for which account",
  faq: "Frequently asked questions",
};

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)}>
      <p>
        A strong password is long, random and used for one account only. For passwords a password manager fills in
        for you, generate 16 or more random characters. For the few you have to type from memory, pick five or more
        words at random and join them into a passphrase. Save the password before you submit it, and turn on
        two-step sign-in for important accounts.
      </p>
      <p>
        Most weak passwords fail for the same few reasons, so the guide starts with those. Then it covers both ways
        of making a strong password, and what to do when a website rejects the one you made.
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
        remember and type than random characters. The words must be chosen at random, not by you. The Electronic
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
      <p>
        Password managers, two-step sign-in, phishing and what to do after a breach are covered in our guide to{" "}
        <Link href="/blog/how-to-create-a-secure-password">keeping your passwords and accounts secure</Link>.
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
        ]}
      />
    </ArticleLayout>
  );
}
