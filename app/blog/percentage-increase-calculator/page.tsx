import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { PercentageIncreaseCalculator } from "@/components/tools/percentage-calculator";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "percentage-increase-calculator";
export const metadata = postMetadata(SLUG);

const s = {
  calculator: "Percentage increase calculator",
  use: "How to use the calculator",
  formula: "The percentage increase formula",
  examples: "Worked examples",
  situations: "Prices, pay, marks and business figures",
  years: "Increases over several years",
  excel: "Percentage increase in Excel and Google Sheets",
  difference: "Percentage increase versus percentage difference",
  mistakes: "Common calculation mistakes",
  faq: "Frequently asked questions",
};

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)}>
      <p>
        To find the percentage increase between two numbers, subtract the original value from the new value, divide
        the result by the original value and multiply by 100. A price that rises from $48 to $54 has gone up by 6, and
        6 ÷ 48 × 100 = <strong>12.5%</strong>.
      </p>
      <p>
        Enter your own numbers in the calculator below to get the answer straight away. The rest of this page shows
        the formula, examples for prices, salaries, marks and sales, Excel formulas, and the mistakes that give wrong
        answers.
      </p>

      <h2 id="calculator">{s.calculator}</h2>
      <PercentageIncreaseCalculator />
      <p>
        This is the same calculation as the increase panel in the{" "}
        <Link href="/percentage-calculator">Percentage Calculator</Link>, which also finds a percentage of a number,
        what percent one number is of another, decreases and percentage differences.
      </p>

      <h2 id="use">{s.use}</h2>
      <ol>
        <li>
          Type the value you started with in <strong>Starting value (X)</strong>, for example last year’s price.
        </li>
        <li>
          Type the value you ended with in <strong>New value (Y)</strong>.
        </li>
        <li>
          Read the result. It updates as you type, with a sentence that describes it, such as “Going from 48 to 54 is
          an increase of 12.5%”.
        </li>
        <li>
          Select <strong>Copy result</strong> to copy the percentage, or <strong>Clear</strong> to start again.
        </li>
      </ol>
      <p>A few details are worth knowing:</p>
      <ul>
        <li>
          You can type decimals and thousands separators, such as <code>1,250.50</code>. Use a full stop for the
          decimal point: a decimal comma such as <code>12,5</code> isn’t accepted.
        </li>
        <li>
          If the new value is smaller, the calculator tells you it is a decrease rather than showing a confusing
          negative increase.
        </li>
        <li>
          If the starting value is 0, it explains that the change can’t be expressed as a percentage, instead of
          showing “Infinity”.
        </li>
        <li>Results show up to six decimal places. Round them yourself to suit money, grades or reports.</li>
      </ul>
      <p>The numbers you enter are calculated in your browser and are not sent anywhere.</p>

      <h2 id="formula">{s.formula}</h2>
      <p>
        <strong>Percentage increase = (new value − original value) ÷ original value × 100</strong>
      </p>
      <p>
        The part in brackets is the size of the increase. Dividing by the original value expresses that increase as a
        fraction of where you started, and multiplying by 100 turns the fraction into a percentage.
      </p>
      <p>
        The calculator uses the absolute value of the original (written |X| in its formula) so that the answer still
        makes sense when the starting value is negative. For example, a loss of −20 improving to −10 is shown as a 50%
        increase. For ordinary positive numbers, the two formulas are identical.
      </p>
      <p>
        If you want to understand each step, practise without a calculator or work backwards from a percentage, read{" "}
        <Link href="/blog/how-to-calculate-percentage-increases">our step-by-step guide to calculating percentage
        increases</Link>.
      </p>

      <h2 id="examples">{s.examples}</h2>
      <p>Each of these has been checked with the formula above:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Situation</th>
              <th scope="col">Original</th>
              <th scope="col">New</th>
              <th scope="col">Working</th>
              <th scope="col">Increase</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Price of a product</td>
              <td>$48</td>
              <td>$54</td>
              <td>6 ÷ 48 × 100</td>
              <td>12.5%</td>
            </tr>
            <tr>
              <td>Annual salary</td>
              <td>$52,000</td>
              <td>$55,640</td>
              <td>3,640 ÷ 52,000 × 100</td>
              <td>7%</td>
            </tr>
            <tr>
              <td>Test score (marks)</td>
              <td>62</td>
              <td>74</td>
              <td>12 ÷ 62 × 100</td>
              <td>19.35%</td>
            </tr>
            <tr>
              <td>Monthly sales</td>
              <td>1,250 units</td>
              <td>1,600 units</td>
              <td>350 ÷ 1,250 × 100</td>
              <td>28%</td>
            </tr>
            <tr>
              <td>Website visitors</td>
              <td>3,400</td>
              <td>5,100</td>
              <td>1,700 ÷ 3,400 × 100</td>
              <td>50%</td>
            </tr>
            <tr>
              <td>A value that doubles</td>
              <td>75</td>
              <td>150</td>
              <td>75 ÷ 75 × 100</td>
              <td>100%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The last row is a useful reference point: doubling is a 100% increase, not 200%. Tripling, from 75 to 225, is a
        200% increase.
      </p>

      <h2 id="situations">{s.situations}</h2>
      <h3>Prices</h3>
      <p>
        Compare the same item, in the same quantity, at two points in time. If a 500 g pack goes from $3.20 to $3.60,
        the increase is 0.40 ÷ 3.20 × 100 = 12.5%. If the pack size also changed, compare the price per 100 g instead,
        or the figure will hide the change.
      </p>
      <h3>Salaries and hourly pay</h3>
      <p>
        Use the pay before the raise as the original value. A raise from $52,000 to $55,640 is 7%. To go the other way
        and find a new salary from a percentage raise, multiply by 1 plus the percentage as a decimal: $52,000 × 1.07 =
        $55,640. Make sure both figures are on the same basis, such as both before tax and both annual.
      </p>
      <h3>Marks and grades</h3>
      <p>
        A score rising from 62 to 74 marks on the same test is a 19.35% increase. Be careful when the scores are already
        percentages. Going from 60% to 72% is a rise of 12 <em>percentage points</em>, but a 20% increase, because 12 ÷
        60 × 100 = 20. Say which one you mean. If two tests have different totals, convert each score to a percentage
        before comparing them.
      </p>
      <h3>Sales, revenue and other business figures</h3>
      <p>
        Business reports often compare the same period in two years (year over year) so that seasonal changes don’t
        distort the result. If revenue for the third quarter was $184,000 last year and $211,600 this year, the
        year-over-year increase is 27,600 ÷ 184,000 × 100 = 15%. Month-over-month comparisons work the same way, using
        the previous month as the original value.
      </p>

      <h2 id="years">{s.years}</h2>
      <p>
        When a value grows over several years, you can report the total increase or the average increase per year. They
        are not the same thing.
      </p>
      <p>
        Suppose an investment grows from $10,000 to $14,641 over four years. The <strong>total increase</strong> is
        4,641 ÷ 10,000 × 100 = 46.41%. Dividing that by four gives 11.6%, but that overstates the yearly rate, because
        each year’s growth builds on the previous year’s.
      </p>
      <p>
        The <strong>average annual growth rate</strong>, often called the compound annual growth rate (CAGR), is:
      </p>
      <p>
        <strong>(end value ÷ start value)<sup>1 ÷ years</sup> − 1</strong>
      </p>
      <p>
        Here that is (14,641 ÷ 10,000)<sup>1/4</sup> − 1 = 0.10, or 10% a year. You can check it: 10,000 × 1.1 × 1.1 ×
        1.1 × 1.1 = 14,641. A spreadsheet works this out with <code>=(B2/A2)^(1/4)-1</code>.
      </p>

      <h2 id="excel">{s.excel}</h2>
      <p>
        If the original value is in cell A2 and the new value in B2, enter this formula in C2 and format the cell as a
        percentage:
      </p>
      <pre>
        <code>=(B2-A2)/A2</code>
      </pre>
      <p>Variations for common situations:</p>
      <ul>
        <li>
          <code>=B2/A2-1</code> gives the same answer with a shorter formula.
        </li>
        <li>
          <code>=(B2-A2)/ABS(A2)</code> keeps the direction right when the original value can be negative.
        </li>
        <li>
          <code>=IF(A2=0,&quot;&quot;,(B2-A2)/A2)</code> leaves the cell blank instead of showing a #DIV/0! error when
          the original value is 0.
        </li>
        <li>
          <code>=(B2-A2)/A2*100</code> gives a plain number such as 12.5 instead of a formatted percentage. Don’t
          combine this with percentage formatting, or you will see 1250%.
        </li>
      </ul>
      <p>These formulas work the same way in Microsoft Excel and Google Sheets.</p>

      <h2 id="difference">{s.difference}</h2>
      <p>
        Percentage increase has a direction: it measures change from an original value to a new one. Percentage
        difference compares two values that have equal standing, such as the prices of one item in two shops, and
        divides the gap by their average.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Measure</th>
              <th scope="col">Formula</th>
              <th scope="col">For 40 and 60</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Percentage increase (40 to 60)</td>
              <td>(60 − 40) ÷ 40 × 100</td>
              <td>50%</td>
            </tr>
            <tr>
              <td>Percentage decrease (60 to 40)</td>
              <td>(60 − 40) ÷ 60 × 100</td>
              <td>33.33%</td>
            </tr>
            <tr>
              <td>Percentage difference</td>
              <td>|60 − 40| ÷ ((60 + 40) ÷ 2) × 100</td>
              <td>40%</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Use the increase when one value clearly came first. Use the difference when neither value is the starting point.
        Our <Link href="/blog/how-to-calculate-percentages">guide to calculating percentages</Link> covers the
        difference formula and percentage points in more detail.
      </p>

      <h2 id="mistakes">{s.mistakes}</h2>
      <ul>
        <li>
          <strong>Dividing by the new value.</strong> From 80 to 100, the increase is 20 ÷ 80 = 25%, not 20 ÷ 100 = 20%.
        </li>
        <li>
          <strong>Adding up successive increases.</strong> A 10% rise followed by a 20% rise is a 32% rise in total
          (1.1 × 1.2 = 1.32), not 30%.
        </li>
        <li>
          <strong>Expecting a decrease to undo an increase.</strong> A 25% increase followed by a 25% decrease leaves
          you below where you started: 100 becomes 125, then 93.75.
        </li>
        <li>
          <strong>Mixing up percent and percentage points</strong> when the values are already rates, such as interest
          rates or pass rates.
        </li>
        <li>
          <strong>Comparing figures on different bases,</strong> such as monthly and annual pay, or prices for different
          pack sizes.
        </li>
        <li>
          <strong>Rounding too early.</strong> Keep full figures until the last step, then round the final percentage.
        </li>
      </ul>

      <ArticleFaq
        items={[
          {
            q: "How do I calculate the percentage increase between two numbers?",
            a: "Subtract the original number from the new number, divide by the original number and multiply by 100. From 1,250 to 1,600, the increase is 350, and 350 ÷ 1,250 × 100 = 28%.",
          },
          {
            q: "Can a percentage increase be more than 100%?",
            a: "Yes. Any value that more than doubles has increased by more than 100%. Going from 8 to 20 is a 150% increase, because the increase of 12 is one and a half times the original 8.",
          },
          {
            q: "What if the original value is zero?",
            a: "The percentage increase can’t be calculated, because the formula divides by the original value and you can’t divide by zero. Describe the change in absolute terms instead, such as “up from 0 to 40 sign-ups”.",
          },
          {
            q: "How do I calculate a percentage increase in Excel?",
            a: "With the original value in A2 and the new value in B2, enter =(B2-A2)/A2 and format the cell as a percentage. The formula works the same way in Google Sheets.",
          },
          {
            q: "Is percentage increase the same as percentage change?",
            a: "Percentage change is the general term. It is positive when a value rises, which is a percentage increase, and negative when it falls, which is a percentage decrease. The formula is the same.",
          },
          {
            q: "How do I find the average yearly percentage increase?",
            a: "Use the compound annual growth rate: (end value ÷ start value) to the power of (1 ÷ number of years), minus 1. Growth from 10,000 to 14,641 over four years is an average of 10% a year, even though the total increase is 46.41%.",
          },
        ]}
      />

      <p>
        For other percentage questions, open the full <Link href="/percentage-calculator">percentage calculator</Link>,
        or browse the other <Link href="/tools">free tools</Link> on the site.
      </p>
    </ArticleLayout>
  );
}
