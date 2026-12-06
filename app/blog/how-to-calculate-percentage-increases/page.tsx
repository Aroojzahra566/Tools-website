import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { PercentageIncreaseCalculator } from "@/components/tools/percentage-calculator";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "how-to-calculate-percentage-increases";
export const metadata = postMetadata(SLUG);

const s = {
  steps: "The three steps",
  why: "Why you divide by the original value",
  price: "Example 1: a price rise",
  salary: "Example 2: a pay rise",
  marks: "Example 3: exam marks",
  business: "Example 4: sales and business figures",
  mental: "Working it out without a calculator",
  multiplier: "The multiplier method",
  backwards: "Working backwards from a percentage increase",
  years: "Increases over several years",
  excel: "Percentage increase in Excel and Google Sheets",
  sheetsTest: "We typed the common mistakes into Google Sheets",
  difference: "Percentage increase versus percentage difference",
  check: "How to check your answer",
  mistakes: "Mistakes to watch for",
  practice: "Practice questions",
  faq: "Frequently asked questions",
};

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)} tool={<PercentageIncreaseCalculator />}>
      <p>
        You can work out any percentage increase in three steps: find the increase, divide it by the original value,
        and multiply by 100. If a number grows from 20 to 25, the increase is 5, 5 ÷ 20 = 0.25, and 0.25 × 100 = 25%.
      </p>
      <p>
        Enter two numbers in the calculator above to get the answer straight away. This guide explains why the method
        works, walks through price, pay, exam and business examples, and shows how to do the calculation in your head,
        work backwards, handle growth over several years, use Excel or Google Sheets, and check your answer. There are
        practice questions at the end.
      </p>
      <p>
        The calculator accepts decimals and thousands separators such as <code>1,250.50</code> (use a full stop for the
        decimal point), tells you when the new value is smaller and the change is really a decrease, and explains why
        a change from 0 can’t be expressed as a percentage. It is the same calculation as the increase panel in the{" "}
        <Link href="/percentage-calculator">Percentage Calculator</Link>, and your numbers stay in your browser.
      </p>

      <h2 id="steps">{s.steps}</h2>
      <ol>
        <li>
          <strong>Subtract</strong> the original value from the new value. This is the increase.
        </li>
        <li>
          <strong>Divide</strong> the increase by the original value. This gives the increase as a decimal.
        </li>
        <li>
          <strong>Multiply</strong> by 100 to turn the decimal into a percentage.
        </li>
      </ol>
      <p>As a formula: percentage increase = (new − original) ÷ original × 100.</p>
      <p>
        Before you start, decide which value is the original. It is the one that came first in time, or the one you
        are comparing against, such as last year’s figure or the price before a change.
      </p>

      <h2 id="why">{s.why}</h2>
      <p>
        A percentage increase answers the question “how big is the increase compared with where we started?”. An
        increase of 5 is large if you started at 20, but tiny if you started at 2,000. Dividing by the original value
        measures the increase against the starting point:
      </p>
      <ul>
        <li>From 20 to 25: 5 ÷ 20 = 0.25, a 25% increase.</li>
        <li>From 2,000 to 2,005: 5 ÷ 2,000 = 0.0025, a 0.25% increase.</li>
      </ul>
      <p>
        That is also why the original value can’t be zero. If you started with nothing, there is no starting amount to
        compare the increase with.
      </p>

      <h2 id="price">{s.price}</h2>
      <p>A bus fare rises from $2.50 to $2.80. What is the percentage increase?</p>
      <ol>
        <li>Increase: 2.80 − 2.50 = 0.30</li>
        <li>Divide by the original fare: 0.30 ÷ 2.50 = 0.12</li>
        <li>Multiply by 100: 0.12 × 100 = 12%</li>
      </ol>
      <p>
        If prices are given in different units, convert them first. A snack that goes from 95p to £1.20 has risen from 95
        to 120 pence, so the increase is 25 ÷ 95 × 100 = 26.32% (rounded to two decimal places).
      </p>

      <h2 id="salary">{s.salary}</h2>
      <p>An hourly wage goes up from $18.50 to $19.98. What percentage raise is that?</p>
      <ol>
        <li>Increase: 19.98 − 18.50 = 1.48</li>
        <li>Divide by the old wage: 1.48 ÷ 18.50 = 0.08</li>
        <li>Multiply by 100: 0.08 × 100 = 8%</li>
      </ol>
      <p>
        Use the same type of figure on both sides: hourly with hourly, or annual with annual, and both before tax or
        both after tax. Comparing a monthly figure with an annual one gives a meaningless result.
      </p>

      <h2 id="marks">{s.marks}</h2>
      <p>
        A student scores 56 out of 80 on a first test and 68 out of 80 on a retake. There are two ways to describe the
        improvement, and both are correct:
      </p>
      <ul>
        <li>
          <strong>As a percentage increase in marks:</strong> (68 − 56) ÷ 56 × 100 = 21.43%.
        </li>
        <li>
          <strong>In percentage points:</strong> 56 out of 80 is 70% and 68 out of 80 is 85%, so the score rose by 15
          percentage points.
        </li>
      </ul>
      <p>
        When the two tests have different totals, convert each score to a percentage before comparing. Suppose a
        student scores 42 out of 60 (70%) and then 51 out of 75 (68%). The raw marks rose by 9, a 21.43% increase, but
        the result actually fell by 2 percentage points. Comparing raw marks out of different totals gives the wrong
        picture. To convert a score to a percentage, divide the marks by the total and multiply by 100, as explained in
        our <Link href="/blog/how-to-calculate-percentages">guide to calculating percentages</Link>.
      </p>

      <h2 id="business">{s.business}</h2>
      <p>
        Business reports often compare the same period in two years (year over year) so that seasonal changes don’t
        distort the result. Third-quarter revenue of $184,000 last year and $211,600 this year is an increase of 27,600,
        and 27,600 ÷ 184,000 × 100 = 15%. Month-over-month comparisons work the same way, with the previous month as
        the original value. Website visitors rising from 3,400 to 5,100 is 1,700 ÷ 3,400 × 100 = 50%.
      </p>
      <p>
        If the original value can be negative, such as a loss improving from −20 to −10, divide by the size of the
        original (20) rather than −20, so the result reads as a 50% increase. The calculator does this automatically;
        for ordinary positive numbers it makes no difference.
      </p>

      <h2 id="mental">{s.mental}</h2>
      <p>
        After the subtraction, the division step is often a simple fraction. If you know a few common fractions as
        percentages, you can skip the long division:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Increase ÷ original</th>
              <th scope="col">Percentage</th>
              <th scope="col">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1/10</td>
              <td>10%</td>
              <td>40 to 44</td>
            </tr>
            <tr>
              <td>1/8</td>
              <td>12.5%</td>
              <td>64 to 72</td>
            </tr>
            <tr>
              <td>1/5</td>
              <td>20%</td>
              <td>150 to 180</td>
            </tr>
            <tr>
              <td>1/4</td>
              <td>25%</td>
              <td>160 to 200</td>
            </tr>
            <tr>
              <td>1/3</td>
              <td>33.33%</td>
              <td>90 to 120</td>
            </tr>
            <tr>
              <td>1/2</td>
              <td>50%</td>
              <td>30 to 45</td>
            </tr>
            <tr>
              <td>3/4</td>
              <td>75%</td>
              <td>40 to 70</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        For example, from 160 to 200 the increase is 40. 40 out of 160 simplifies to 1/4, so the answer is 25%.
      </p>
      <p>
        When the fraction isn’t a familiar one, build the answer from 10% and 1%. From 250 to 290, the increase is 40.
        10% of 250 is 25 and 1% is 2.5. 40 is 25 + 15, which is 10% + 6 × 1%, so the increase is 16%. Check: 40 ÷ 250
        × 100 = 16%.
      </p>

      <h2 id="multiplier">{s.multiplier}</h2>
      <p>
        Another way to get the same answer is to divide the new value by the original value. The result is called the
        multiplier. Subtract 1 and multiply by 100 to get the percentage increase:
      </p>
      <ul>
        <li>From 2.50 to 2.80: 2.80 ÷ 2.50 = 1.12, and (1.12 − 1) × 100 = 12%.</li>
        <li>From 75 to 150: 150 ÷ 75 = 2, and (2 − 1) × 100 = 100%.</li>
      </ul>
      <p>
        The multiplier is especially useful for repeated increases, because you multiply the multipliers. Two 10%
        increases in a row are 1.1 × 1.1 = 1.21, a 21% increase in total, not 20%.
      </p>

      <h2 id="backwards">{s.backwards}</h2>
      <h3>Increasing a number by a percentage</h3>
      <p>
        To find the new value after an increase, multiply the original by 1 plus the percentage as a decimal. A price
        of $80 increased by 15% becomes 80 × 1.15 = $92.
      </p>
      <h3>Finding the original value</h3>
      <p>
        If you know the value <em>after</em> a 15% increase, divide by 1.15. A price of $92 that includes a 15% rise was
        92 ÷ 1.15 = $80 before the rise. Taking 15% off the new price (92 × 0.85 = $78.20) gives the wrong answer,
        because the 15% was calculated on the original price, not the new one.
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
        The <strong>average annual growth rate</strong>, often called the compound annual growth rate (CAGR), is{" "}
        <strong>(end value ÷ start value)<sup>1 ÷ years</sup> − 1</strong>. Here that is (14,641 ÷ 10,000)
        <sup>1/4</sup> − 1 = 0.10, or 10% a year. You can check it with the multiplier method: 10,000 × 1.1 × 1.1 × 1.1
        × 1.1 = 14,641.
      </p>

      <h2 id="excel">{s.excel}</h2>
      <p>
        If the original value is in cell A2 and the new value in B2, enter this formula in C2 and format the cell as a
        percentage:
      </p>
      <pre>
        <code>=(B2-A2)/A2</code>
      </pre>
      <ul>
        <li>
          <code>=B2/A2-1</code> gives the same answer using the multiplier.
        </li>
        <li>
          <code>=(B2-A2)/ABS(A2)</code> keeps the direction right when the original value can be negative.
        </li>
        <li>
          <code>=IF(A2=0,&quot;&quot;,(B2-A2)/A2)</code> leaves the cell blank instead of showing a #DIV/0! error when
          the original value is 0.
        </li>
        <li>
          <code>=(B2/A2)^(1/4)-1</code> gives the average yearly increase over four years.
        </li>
        <li>
          <code>=(B2-A2)/A2*100</code> gives a plain number such as 12.5. Don’t combine it with percentage formatting,
          or you will see 1250%.
        </li>
      </ul>
      <p>These formulas work the same way in Microsoft Excel and Google Sheets.</p>

      <h2 id="sheets-test">{s.sheetsTest}</h2>
      <p>
        To see what each mistake actually produces, on December 7, 2026 we typed these formulas into a new Google
        Sheets spreadsheet, using a price that rose from 200 to 250 (a 25% increase). The results column shows exactly
        what Sheets displayed before any formatting.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Formula typed</th>
              <th scope="col">Sheets showed</th>
              <th scope="col">What happened</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>=(250-200)/200</code>
              </td>
              <td>0.25</td>
              <td>Correct. Format the cell as a percentage to see 25%</td>
            </tr>
            <tr>
              <td>
                <code>=250/200-1</code>
              </td>
              <td>0.25</td>
              <td>Correct, using the multiplier method</td>
            </tr>
            <tr>
              <td>
                <code>=250-200/200</code>
              </td>
              <td>249</td>
              <td>
                Wrong: without brackets, Sheets divides first (200 ÷ 200 = 1) and then subtracts it from 250
              </td>
            </tr>
            <tr>
              <td>
                <code>=(250-200)/250</code>
              </td>
              <td>0.2</td>
              <td>Wrong: divided by the new value, so it shows a 20% increase instead of 25%</td>
            </tr>
            <tr>
              <td>
                <code>=200*1.2*0.8</code>
              </td>
              <td>192</td>
              <td>A 20% rise followed by a 20% fall leaves you 4% below where you started, not back at 200</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Two of these are easy to miss because the answer looks plausible. A missing bracket usually gives an obviously
        wrong number like 249, but dividing by the wrong value gives 20% instead of 25%, which looks perfectly
        reasonable. If you aren’t sure, check the result in the{" "}
        <Link href="/percentage-calculator">Percentage Calculator</Link>: its percentage change panel gives 25% for 200
        to 250.
      </p>

      <h2 id="difference">{s.difference}</h2>
      <p>
        Percentage increase has a direction: it measures change from an original value to a new one. Percentage
        difference compares two values of equal standing, such as the price of one item in two shops, and divides the
        gap by their average.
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
        Use the increase when one value clearly came first, and the difference when neither is the starting point. Our{" "}
        <Link href="/blog/how-to-calculate-percentages">guide to calculating percentages</Link> also covers decreases
        and percentage points.
      </p>

      <h2 id="check">{s.check}</h2>
      <ul>
        <li>
          <strong>Apply the percentage to the original.</strong> If you found a 12% increase from 2.50, then 2.50 × 1.12
          should give the new value, 2.80. It does.
        </li>
        <li>
          <strong>Estimate first.</strong> If the increase is less than half the original, the answer must be under
          50%. If the value more than doubled, it must be over 100%.
        </li>
        <li>
          <strong>Check the direction.</strong> If the new value is smaller, you have a decrease. A negative answer from
          the formula means the value fell.
        </li>
        <li>
          <strong>Use a calculator to confirm.</strong> Enter the two values in the calculator at the top of this page
          to check your working.
        </li>
      </ul>

      <h2 id="mistakes">{s.mistakes}</h2>
      <ul>
        <li>
          <strong>Subtracting the wrong way round.</strong> Always do new minus original. If you do original minus new
          for a rise, you get a negative number.
        </li>
        <li>
          <strong>Dividing by the new value.</strong> From 160 to 200 the increase is 40 ÷ 160 = 25%. Dividing by 200
          gives 20%, which is the percentage decrease from 200 back to 160.
        </li>
        <li>
          <strong>Forgetting to multiply by 100.</strong> 0.12 is the decimal form. The percentage is 12%.
        </li>
        <li>
          <strong>Rounding the decimal too early.</strong> 30 ÷ 90 = 0.3333… Rounding to 0.33 first gives 33%, while the
          more accurate answer is 33.33%.
        </li>
        <li>
          <strong>Mixing units,</strong> such as pence and pounds, or minutes and hours.
        </li>
        <li>
          <strong>Adding up successive increases.</strong> A 10% rise followed by a 20% rise is 1.1 × 1.2 = 1.32, a 32%
          rise in total, not 30%.
        </li>
      </ul>

      <h2 id="practice">{s.practice}</h2>
      <p>Try these, then check the answers below.</p>
      <ol>
        <li>A plant grows from 50 cm to 65 cm.</li>
        <li>A town’s population rises from 1,200 to 1,500.</li>
        <li>A savings jar goes from $8 to $20.</li>
        <li>A sandwich price goes up from $3.60 to $4.05.</li>
        <li>A score stays at 45 out of 50 in two tests.</li>
      </ol>
      <p>
        <strong>Answers:</strong> 1. 15 ÷ 50 × 100 = 30%. 2. 300 ÷ 1,200 × 100 = 25%. 3. 12 ÷ 8 × 100 = 150%. 4. 0.45 ÷
        3.60 × 100 = 12.5%. 5. There is no change, so the increase is 0%.
      </p>

      <ArticleFaq
        items={[
          {
            q: "How do you work out a percentage increase?",
            a: "Take the new value minus the original value, divide by the original value, and multiply by 100. From 1,200 to 1,500: 300 ÷ 1,200 = 0.25, which is a 25% increase.",
          },
          {
            q: "Can a percentage increase be more than 100%?",
            a: "Yes. Any value that more than doubles has increased by more than 100%. Going from 8 to 20 is a 150% increase, because the increase of 12 is one and a half times the original 8. Doubling is exactly 100%.",
          },
          {
            q: "How do I calculate a percentage increase in Excel?",
            a: "With the original value in A2 and the new value in B2, enter =(B2-A2)/A2 and format the cell as a percentage. The formula works the same way in Google Sheets.",
          },
          {
            q: "How do I find the average yearly percentage increase?",
            a: "Use the compound annual growth rate: (end value ÷ start value) to the power of (1 ÷ number of years), minus 1. Growth from 10,000 to 14,641 over four years is an average of 10% a year, even though the total increase is 46.41%.",
          },
          {
            q: "How can I calculate a percentage increase without a calculator?",
            a: "Write the increase over the original value as a fraction and simplify it. 40 over 160 is 1/4, which is 25%. If it doesn’t simplify neatly, work out 10% and 1% of the original and add them up until you reach the increase.",
          },
          {
            q: "How do I increase a number by a percentage?",
            a: "Multiply it by 1 plus the percentage as a decimal. To increase 80 by 15%, multiply by 1.15 to get 92. To increase by 5%, multiply by 1.05.",
          },
          {
            q: "How do I find the original number before a percentage increase?",
            a: "Divide the new number by 1 plus the percentage as a decimal. If $92 is the price after a 15% rise, the original was 92 ÷ 1.15 = $80. Don’t subtract 15% from $92; that gives $78.20, which is wrong. The Percentage Calculator has an “Original value before a change of X%” panel for exactly this.",
          },
          {
            q: "Why doesn’t a 20% decrease cancel out a 20% increase?",
            a: "Because each percentage is calculated on a different starting value. 100 increased by 20% is 120. A 20% decrease is then 20% of 120, which is 24, leaving 96. To get back to 100 from 120, you need a decrease of 16.67%.",
          },
        ]}
      />

      <p>
        Once you know the method, the <Link href="/percentage-calculator">Percentage Calculator</Link> is a quick way to
        check results, and it also handles decreases and percentage differences.
      </p>
    </ArticleLayout>
  );
}
