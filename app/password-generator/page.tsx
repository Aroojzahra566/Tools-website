import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { PasswordGenerator } from "@/components/tools/password-generator";
import { toolMetadata } from "@/lib/metadata";
import { AMBIGUOUS, CHARACTER_SETS } from "@/lib/tools/password";

export const metadata = toolMetadata("password-generator");

export default function Page() {
  return (
    <ToolPage
      slug="password-generator"
      intro="Generate a strong, random password in one click. Choose the length and which characters to include, then copy it straight into your account or password manager."
      tool={<PasswordGenerator />}
      faqs={[
        {
          question: "How do I generate a strong password with this tool?",
          answer:
            "Leave the length at 16 characters or more, keep all four character types ticked, and select Generate password. Every option change creates a fresh password, so you can try again until a site accepts it. Then copy it into the account you are creating or into your password manager.",
        },
        {
          question: "Can I include symbols, numbers and uppercase letters?",
          answer:
            "Yes. Tick any combination of uppercase letters, lowercase letters, numbers and symbols. The generator always includes at least one character from every type you tick, which satisfies most “complex password” rules. If a site rejects some symbols, untick Symbols and make the password longer instead.",
        },
        {
          question: "How do I copy and use the generated password?",
          answer:
            "Select Copy password, then paste it into the sign-up or change-password form. Save it in a password manager at the same time, because a random password is hard to remember and this page does not keep a copy once you leave.",
        },
        {
          question: "Is it safe to generate a password on a website?",
          answer:
            "This generator runs entirely in your browser. The password is created on your device with the Web Crypto API and is never sent to a server, saved or logged. It exists only on this page until you leave or generate a new one.",
        },
        {
          question: "What does the strength estimate mean?",
          answer:
            "It shows the approximate entropy in bits: the password length multiplied by log₂ of the number of possible characters. Each extra bit doubles the number of guesses an attacker would need on average. It applies only to randomly generated passwords. No password is unbreakable, and a strong password still needs to be kept private and unique.",
        },
      ]}
    >
      <h2>How to generate a password</h2>
      <ol>
        <li>Set the length with the slider or type a number from 4 to 128.</li>
        <li>Tick the character types you want: uppercase, lowercase, numbers and symbols. Tick <strong>Avoid look-alike characters</strong> if you will need to read or type the password by hand.</li>
        <li>Select <strong>Generate password</strong>. Changing an option creates a new password that matches it.</li>
        <li>Select <strong>Copy password</strong> and paste it where you need it, ideally into a password manager.</li>
      </ol>

      <h2>How this generator works</h2>
      <p>
        The generator first picks one character from every type you selected, so each one is always represented. It
        fills the remaining length from the combined pool of allowed characters, then shuffles the result with a
        Fisher–Yates shuffle. Every random choice comes from your browser’s cryptographically secure random number
        generator.
      </p>
      <p>The character sets are:</p>
      <ul>
        <li><strong>Uppercase:</strong> <code>{CHARACTER_SETS.uppercase}</code></li>
        <li><strong>Lowercase:</strong> <code>{CHARACTER_SETS.lowercase}</code></li>
        <li><strong>Numbers:</strong> <code>{CHARACTER_SETS.numbers}</code></li>
        <li><strong>Symbols:</strong> <code>{CHARACTER_SETS.symbols}</code></li>
      </ul>
      <p>
        <strong>Avoid look-alike characters</strong> removes <code>{AMBIGUOUS.split("").join(" ")}</code>, which are
        easy to confuse on paper or in some fonts. That shrinks the full pool from 87 to 82 characters, so a 16-character
        password drops from about 103 to about 102 bits: a negligible cost when someone has to copy the password from a
        screen or a printed card. A step-by-step account of how each character is chosen, including how the tool
        avoids modulo bias, is in our{" "}
        <Link href="/blog/how-to-create-strong-passwords#method">password guide</Link>.
      </p>

      <h2>Understanding the strength estimate</h2>
      <p>
        The label under the password is an estimate of its entropy in bits: the length multiplied by log₂ of the
        number of possible characters. With all four types ticked there are 87 possible characters, so each one adds
        about 6.4 bits. The labels use these thresholds:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Label</th>
              <th scope="col">Entropy</th>
              <th scope="col">Example with all four types</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Very weak</td>
              <td>under 36 bits</td>
              <td>4 or 5 characters</td>
            </tr>
            <tr>
              <td>Weak</td>
              <td>36 to 59 bits</td>
              <td>8 characters (about 52 bits)</td>
            </tr>
            <tr>
              <td>Fair</td>
              <td>60 to 79 bits</td>
              <td>12 characters (about 77 bits)</td>
            </tr>
            <tr>
              <td>Strong</td>
              <td>80 to 111 bits</td>
              <td>16 characters (about 103 bits)</td>
            </tr>
            <tr>
              <td>Very strong</td>
              <td>112 bits or more</td>
              <td>20 characters (about 129 bits)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Fewer character types lower the figure: 16 characters using numbers only give about 53 bits. The estimate is
        only meaningful for passwords this tool creates at random. It can’t judge a password you typed yourself, and
        it isn’t a guarantee: a password that is reused, phished or stored carelessly can be stolen however strong it
        is.
      </p>

      <h2>Which length to choose</h2>
      <ul>
        <li>
          <strong>16 characters</strong> (the default) for most accounts. It matches the minimum the US Cybersecurity
          and Infrastructure Security Agency (CISA) recommends.
        </li>
        <li>
          <strong>20 or more</strong> for email, banking and anything a password manager fills in for you.
        </li>
        <li>
          <strong>8 or 12</strong> only when a website won’t accept more. Turn on two-step sign-in for that account.
        </li>
      </ul>
      <p>
        If a site rejects symbols, untick <strong>Symbols</strong> and add two or three characters instead. Our guide
        to <Link href="/blog/how-to-create-strong-passwords">creating a strong password</Link> compares weak and
        strong examples and explains how to make a memorable passphrase for the passwords you type yourself.
      </p>

      <h2>Handling the password safely</h2>
      <ul>
        <li>
          <strong>Save it before you submit it.</strong> Paste it into your password manager first, so it isn’t lost
          if the sign-up page fails.
        </li>
        <li>
          <strong>Mind your clipboard.</strong> This tool doesn’t clear the clipboard after copying. If you use
          clipboard history (Win + V on Windows) or a clipboard app, copy something else afterwards.
        </li>
        <li>
          <strong>Hide it on shared screens.</strong> The password stays visible until you leave the page or
          generate another. Use the eye button to hide it.
        </li>
        <li>
          <strong>Use each password once.</strong> Generate a new one for every account, so a breach at one site
          doesn’t expose the others.
        </li>
      </ul>
      <p>
        Password managers, two-step sign-in and what to do after a data breach are explained in{" "}
        <Link href="/blog/how-to-create-strong-passwords#protect">the second half of our password guide</Link>
        . To share a Wi-Fi password with guests, you can also turn it into a code with the{" "}
        <Link href="/qr-code-generator">QR Code Generator</Link>.
      </p>
    </ToolPage>
  );
}
