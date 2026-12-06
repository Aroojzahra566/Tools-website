import Link from "next/link";
import { ArticleFaq, ArticleLayout } from "@/components/blog/article-layout";
import { ToolCallout } from "@/components/blog/tool-callout";
import { postMetadata, toc } from "@/lib/blog-page";

const SLUG = "how-to-calculate-percentages";
export const metadata = postMetadata(SLUG);

const s = {
  meaning: "What a percentage means",
  of: "How to find a percentage of a number",
  what: "How to find what percent one number is of another",
  increase: "How to calculate a percentage increase",
  decrease: "How to calculate a percentage decrease",
  marks: "How to calculate the percentage of marks",
  weighted: "Weighted percentages: when parts count differently",
  difference: "How to calculate the percentage difference between two numbers",
  points: "Percentage change versus percentage points",
  shopping: "Shopping discounts, worked step by step",
  everyday: "Everyday uses",
  plusTest: "Why “200 + 10%” gives two different answers",
  calculator: "Using the Percentage Calculator",
  mistakes: "Common mistakes",
  faq: "Frequently asked questions",
};

export default function Page() {
  return (
    <ArticleLayout slug={SLUG} toc={toc(s)}>
      <p>
        Most percentage questions use one of three formulas.
      </p>
      <ul>
        <li>
          <strong>X% of Y</strong> = (X ÷ 100) × Y. For example, 15% of 80 = 0.15 × 80 = 12.
        </li>
        <li>
          <strong>X as a percentage of Y</strong> = (X ÷ Y) × 100. For example, 45 out of 60 = 0.75 × 100 = 75%.
        </li>
        <li>
          <strong>Percentage change</strong> = (new − original) ÷ |original| × 100. For example, from 50 to 65 = 15 ÷ 50
          × 100 = a 30% increase.
        </li>
      </ul>
      <p>
        The rest of this guide explains each formula with worked examples, including shopping discounts and the
        mistakes that trip people up most often.
      </p>

      <ToolCallout tool="percentage-calculator">
        Enter two numbers and get the answer instantly, with the formula shown for each calculation.
      </ToolCallout>

      <h2 id="meaning">{s.meaning}</h2>
      <p>
        “Per cent” means “per hundred”. A percentage is a way of writing a fraction with 100 as the bottom number, so 25%
        means 25 out of every 100, or 25 ÷ 100 = 0.25. Converting between the two forms is the key to every percentage
        calculation:
      </p>
      <ul>
        <li>
          To turn a percentage into a decimal, divide by 100: 7% = 0.07, and 150% = 1.5.
        </li>
        <li>
          To turn a decimal into a percentage, multiply by 100: 0.4 = 40%, and 0.025 = 2.5%.
        </li>
      </ul>
      <p>
        Percentages make it easy to compare amounts of different sizes. Scoring 18 out of 20 and 45 out of 50 sounds
        different, but both are 90%.
      </p>

      <h2 id="of">{s.of}</h2>
      <p>
        <strong>Formula:</strong> result = (X ÷ 100) × Y
      </p>
      <p>
        Convert the percentage to a decimal, then multiply. For example, to find 12% of 250:
      </p>
      <ol>
        <li>12 ÷ 100 = 0.12</li>
        <li>0.12 × 250 = 30</li>
      </ol>
      <p>
        So 12% of 250 is 30. A quick mental check: 10% of any number is that number divided by 10, so 10% of 250 is 25.
        The answer of 30 should be a little more than that, and it is.
      </p>

      <h2 id="what">{s.what}</h2>
      <p>
        <strong>Formula:</strong> percentage = (X ÷ Y) × 100
      </p>
      <p>
        Divide the part by the whole, then multiply by 100. For example, if you scored 42 out of 48 on a test:
      </p>
      <ol>
        <li>42 ÷ 48 = 0.875</li>
        <li>0.875 × 100 = 87.5%</li>
      </ol>
      <p>
        The whole (Y) can’t be zero, because you can’t divide by zero. “What percent of 0 is 5?” has no meaningful
        answer, and a good calculator should say so rather than show an error value like “Infinity”.
      </p>

      <h2 id="increase">{s.increase}</h2>
      <p>
        <strong>Formula:</strong> increase = (new value − original value) ÷ |original value| × 100
      </p>
      <p>
        The <strong>original value</strong> is the reference point. Always divide by the value you started from, not
        the new one. For example, if your rent rises from $2,000 to $2,500 a month:
      </p>
      <ol>
        <li>Find the difference: 2,500 − 2,000 = 500</li>
        <li>Divide by the original value: 500 ÷ 2,000 = 0.25</li>
        <li>Multiply by 100: 0.25 × 100 = 25% increase</li>
      </ol>
      <p>
        If the result is negative, the value actually went down. The vertical bars around the original value mean its
        absolute value (the number without its sign). That keeps the direction right when the starting value is
        negative: going from −20 to −10 is a 50% increase, because the value moved up.
      </p>
      <p>
        For salary, sales and Excel examples, working backwards from a percentage, and a calculator, see{" "}
        <Link href="/blog/how-to-calculate-percentage-increases">how to calculate percentage increases</Link>.
      </p>

      <h2 id="decrease">{s.decrease}</h2>
      <p>
        <strong>Formula:</strong> decrease = (original value − new value) ÷ |original value| × 100
      </p>
      <p>
        This is the same calculation with the subtraction reversed, so a fall gives a positive number. For example, if
        your monthly phone bill drops from $80 to $60:
      </p>
      <ol>
        <li>Find the difference: 80 − 60 = 20</li>
        <li>Divide by the original value: 20 ÷ 80 = 0.25</li>
        <li>Multiply by 100: 0.25 × 100 = 25% decrease</li>
      </ol>
      <p>
        For both increases and decreases, the original value can’t be zero. A change from 0 to 5 can’t be expressed as a
        percentage, because there is no starting amount to compare with. In that case, describe the change in absolute
        terms instead, such as “up by 5”.
      </p>

      <h2 id="marks">{s.marks}</h2>
      <p>
        <strong>Formula:</strong> percentage = marks obtained ÷ total marks × 100
      </p>
      <p>
        This is the “X is what percent of Y” calculation. For one exam, 68 out of 80 is 68 ÷ 80 × 100 = 85%.
      </p>
      <h3>Percentage of marks across 6 subjects</h3>
      <p>
        For a whole result, add up the marks first, then divide once. Here is a student with six subjects, each marked
        out of 100:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Subject</th>
              <th scope="col">Marks obtained</th>
              <th scope="col">Maximum marks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>English</td>
              <td>78</td>
              <td>100</td>
            </tr>
            <tr>
              <td>Mathematics</td>
              <td>85</td>
              <td>100</td>
            </tr>
            <tr>
              <td>Physics</td>
              <td>69</td>
              <td>100</td>
            </tr>
            <tr>
              <td>Chemistry</td>
              <td>92</td>
              <td>100</td>
            </tr>
            <tr>
              <td>Biology</td>
              <td>74</td>
              <td>100</td>
            </tr>
            <tr>
              <td>Computer science</td>
              <td>88</td>
              <td>100</td>
            </tr>
            <tr>
              <th scope="row">Total</th>
              <td>
                <strong>486</strong>
              </td>
              <td>
                <strong>600</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>The percentage is 486 ÷ 600 × 100 = 81%.</p>
      <h3>When subjects have different maximum marks</h3>
      <p>The same method works when the totals differ. Add everything up first:</p>
      <ol>
        <li>Add the marks you obtained in every subject, for example 847.</li>
        <li>Add the maximum marks for every subject, for example 1,100.</li>
        <li>Divide and multiply by 100: 847 ÷ 1,100 × 100 = 77%.</li>
      </ol>
      <p>
        Avoid averaging the percentages of individual subjects unless every subject has the same maximum marks.
        Otherwise subjects with smaller totals count for more than they should. Converting a CGPA or GPA to a
        percentage is different again: universities and boards publish their own formulas, so use the one your
        institution specifies.
      </p>

      <h2 id="weighted">{s.weighted}</h2>
      <p>
        Adding up marks only works when every part counts equally. Many courses weight their parts instead, for
        example coursework 40% and the final exam 60%. Then each score is multiplied by its weight before adding:
      </p>
      <p>
        <strong>Formula:</strong> overall = (score₁ × weight₁) + (score₂ × weight₂) + … with the weights written as
        decimals that add up to 1.
      </p>
      <ul>
        <li>
          Coursework 72% (weight 0.4) and exam 85% (weight 0.6): 0.4 × 72 + 0.6 × 85 = 28.8 + 51 ={" "}
          <strong>79.8%</strong>. A simple average of the two scores would give 78.5%, which understates the result
          because the stronger score carries more weight.
        </li>
        <li>
          Three parts weighted 20%, 30% and 50%, with scores 90%, 70% and 64%: 0.2 × 90 + 0.3 × 70 + 0.5 × 64 = 18 + 21 +
          32 = <strong>71%</strong>. The simple average would be 74.7%; here the low score is in the heaviest part.
        </li>
      </ul>
      <p>
        You can also work backwards to see what you need. With coursework of 72% worth 40%, an overall 80% needs an exam
        score of (80 − 0.4 × 72) ÷ 0.6 = 51.2 ÷ 0.6 = about <strong>85.3%</strong>. If the weights don’t add up to 100%,
        check the course rules before calculating; some courses include parts that are pass or fail only.
      </p>

      <h2 id="difference">{s.difference}</h2>
      <p>
        <strong>Formula:</strong> difference = |X − Y| ÷ ((|X| + |Y|) ÷ 2) × 100
      </p>
      <p>
        Percentage <em>change</em> needs a starting value. When you compare two values on an equal footing, such as the
        price of the same item in two shops, use the percentage <em>difference</em> instead. It divides the gap by the
        average of the two values. For prices of $40 and $60:
      </p>
      <ol>
        <li>Difference: |40 − 60| = 20</li>
        <li>Average: (40 + 60) ÷ 2 = 50</li>
        <li>20 ÷ 50 × 100 = 40%</li>
      </ol>
      <p>
        Swapping the two values gives the same answer, which is the point of this formula. Compare that with percentage
        change: going from 40 to 60 is a 50% increase, but going from 60 to 40 is a 33.3% decrease.
      </p>

      <h2 id="points">{s.points}</h2>
      <p>
        When the numbers you are comparing are already percentages, such as interest rates, exam pass rates or survey
        results, there are two different ways to describe a change, and mixing them up is a common source of confusion.
      </p>
      <ul>
        <li>
          <strong>Percentage points</strong> are the simple difference between two percentages. If a savings rate rises
          from 4% to 5%, it has gone up by 5 − 4 = <strong>1 percentage point</strong>.
        </li>
        <li>
          <strong>Percentage change</strong> compares that difference with the starting rate. The same rise is (5 − 4)
          ÷ 4 × 100 = a <strong>25% increase</strong> in the rate.
        </li>
      </ul>
      <p>
        Both statements are correct, but they mean different things. Another example: if a school’s pass rate falls
        from 80% to 72%, it has dropped by 8 percentage points, which is a 10% decrease (8 ÷ 80 × 100). When you read
        or write about changing rates, check which one is meant. “Percentage points” is the clearer choice when you
        mean the plain difference.
      </p>

      <h2 id="shopping">{s.shopping}</h2>
      <h3>Finding a sale price</h3>
      <p>
        A $120 jacket is 25% off. The discount is 25% of 120 = 0.25 × 120 = $30, so you pay 120 − 30 = $90. A shortcut
        is to multiply by what remains: 25% off leaves 75%, and 0.75 × 120 = $90.
      </p>
      <h3>Stacked discounts</h3>
      <p>
        An item is 20% off, with an extra 10% off at the checkout. That is <em>not</em> 30% off. The second discount
        applies to the already reduced price. On a $100 item: 100 × 0.8 = $80, then 80 × 0.9 = $72, a total saving of
        28%.
      </p>
      <h3>Finding the original price</h3>
      <p>
        A sale price is $64 after 20% off. What was the original price? The $64 is 80% of the original, so divide by
        0.8: 64 ÷ 0.8 = $80. Adding 20% to the sale price (64 × 1.2 = $76.80) gives the wrong answer, because the
        discount was calculated on the original price, not the sale price.
      </p>
      <h3>Adding sales tax</h3>
      <p>
        A $40 purchase with 8% sales tax costs 40 × 1.08 = $43.20. Multiplying by 1.08 adds the original 100% and the
        8% tax in one step.
      </p>

      <h2 id="everyday">{s.everyday}</h2>
      <ul>
        <li>
          <strong>Tipping:</strong> an 18% tip on a $55 bill is 0.18 × 55 = $9.90.
        </li>
        <li>
          <strong>Grades:</strong> 42 correct answers out of 48 is 87.5%.
        </li>
        <li>
          <strong>Pay rises:</strong> a raise from $20.00 to $21.50 an hour is (21.50 − 20.00) ÷ 20.00 × 100 = 7.5%.
        </li>
        <li>
          <strong>Budgeting:</strong> spending $450 of a $1,800 monthly budget on food is 450 ÷ 1,800 × 100 = 25%.
        </li>
        <li>
          <strong>Progress:</strong> 3,000 steps toward a 10,000-step goal is 30% complete.
        </li>
      </ul>

      <h2 id="plus-test">{s.plusTest}</h2>
      <p>
        Adding a percentage looks like the simplest calculation, but the same keystrokes don’t give the same result
        everywhere. On December 7, 2026 we typed “200 + 10%” into three places:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Where we typed it</th>
              <th scope="col">Result</th>
              <th scope="col">How it read “10%”</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Google Search calculator (200 + 10%)</td>
              <td>220</td>
              <td>10% of 200, added to 200</td>
            </tr>
            <tr>
              <td>
                Google Sheets (<code>=200+10%</code>)
              </td>
              <td>200.1</td>
              <td>The number 0.1, added to 200</td>
            </tr>
            <tr>
              <td>Our Percentage Calculator (“Add or subtract X% from Y”, 10 and 200)</td>
              <td>220</td>
              <td>10% of 200, added to 200</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Spreadsheets treat the percent sign as “divide by 100”, so <code>10%</code> is simply 0.1. To add 10% in Google
        Sheets or Excel, multiply instead: <code>=200*(1+10%)</code> gave 220 in our test, and <code>=200*10%</code>{" "}
        gave the 10% on its own (20). The same rule explains a related surprise: when we typed 0.125 and applied
        percentage formatting, Sheets displayed 12.50%. The stored value is still 0.125.
      </p>
      <p>
        The lesson: if a total from a spreadsheet looks almost unchanged after “adding a percentage”, check whether the
        formula added 0.1 instead of 10% of the value.
      </p>

      <h2 id="calculator">{s.calculator}</h2>
      <p>
        The <Link href="/percentage-calculator">Percentage Calculator</Link> has a separate panel for each calculation in
        this guide: X% of Y, X as a percentage of Y (which also works for marks), increase, decrease and difference. Two
        more panels add or subtract a percentage and work out the original value before a change, such as a price
        before tax:
      </p>
      <ol>
        <li>Find the panel that matches your question, such as “What is X% of Y?”.</li>
        <li>Type your two numbers. Decimals work, and you can include thousands separators like 1,250.</li>
        <li>The answer appears as you type, with a sentence explaining it and the formula used.</li>
        <li>
          Select <strong>Copy result</strong> to copy the answer, or <strong>Clear</strong> to start again.
        </li>
      </ol>
      <p>
        If you enter something that isn’t a number, or a calculation would divide by zero, the calculator explains the
        problem instead of showing a misleading result.
      </p>

      <h2 id="mistakes">{s.mistakes}</h2>
      <ul>
        <li>
          <strong>Dividing by the wrong number.</strong> Percentage change always compares with the original value. From
          80 to 100 is a 25% increase, but from 100 to 80 is a 20% decrease.
        </li>
        <li>
          <strong>Expecting increases and decreases to cancel out.</strong> Increasing 100 by 10% gives 110, but then
          decreasing 110 by 10% gives 99, not 100.
        </li>
        <li>
          <strong>Adding stacked discounts.</strong> 20% off plus 10% off is 28% off, not 30%.
        </li>
        <li>
          <strong>Confusing percent with percentage points.</strong> An interest rate rising from 4% to 5% has gone up
          by one percentage point, which is a 25% increase in the rate itself. See{" "}
          <a href="#points">percentage change versus percentage points</a> above.
        </li>
        <li>
          <strong>Forgetting to convert.</strong> 15% of 80 is 0.15 × 80, not 15 × 80.
        </li>
      </ul>

      <ArticleFaq
        items={[
          {
            q: "How do I solve percentage increase and decrease problems?",
            a: (
              <>
                Find the original value, work out the change, and divide the change by the original. If a price rises
                from $40 to $50, the change is $10, and 10 ÷ 40 = 0.25, a 25% increase. If it then falls back from $50 to
                $40, the original is now $50, so 10 ÷ 50 = 0.2, a 20% decrease. The{" "}
                <Link href="/percentage-calculator">Percentage Calculator</Link> shows the formula for each step.
              </>
            ),
          },
          {
            q: "How do I calculate a percentage in my head?",
            a: "Start from 10%, which you get by moving the decimal point one place left, then build from it. 5% is half of 10%, and 1% is a tenth of it. For 15% of 80: 10% is 8 and 5% is 4, so 15% is 12.",
          },
          {
            q: "What is the difference between percentage change and percentage points?",
            a: "Percentage points are the plain difference between two percentages: a rate going from 4% to 5% rises by 1 percentage point. Percentage change compares that difference with where you started: the same rise is a 25% increase, because 1 ÷ 4 × 100 = 25.",
          },
          {
            q: "How do I calculate a percentage on a phone calculator?",
            a: "Use the decimal form. For 15% of 80, type 0.15 × 80 = 12. For what percent 45 is of 60, type 45 ÷ 60 × 100 = 75. Many calculators also have a % key, but its behavior varies between models.",
          },
          {
            q: "Can a percentage be more than 100%?",
            a: "Yes. A value can grow by more than 100%: going from 50 to 150 is a 200% increase. Something can also be more than 100% of a reference, such as 120% of last year’s sales. A decrease can’t exceed 100% for a quantity that can’t go below zero.",
          },
          {
            q: "How do I reverse a percentage to find the original number?",
            a: "Divide by the remaining fraction. If $64 is the price after 20% off, it is 80% of the original, so 64 ÷ 0.8 = $80. If $43.20 includes 8% tax, the price before tax was 43.20 ÷ 1.08 = $40. The Percentage Calculator’s “Original value before a change of X%” panel does this for you: enter −20 and 64, or 8 and 43.20.",
          },
        ]}
      />

    </ArticleLayout>
  );
}
