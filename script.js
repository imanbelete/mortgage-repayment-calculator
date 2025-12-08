function calculateMortgage() {
  // Get values
  const amount = parseFloat(document.getElementById("amount").value);
  const years = parseFloat(document.getElementById("years").value);
  const interest = parseFloat(document.getElementById("interest").value);

  // Convert
  const monthlyInterest = interest / 100 / 12;
  const totalMonths = years * 12;

  // Type
  const type = document.querySelector(
    'input[name="mortgageType"]:checked'
  ).value;

  let monthlyPayment;

  if (type === "repayment") {
    const x = Math.pow(1 + monthlyInterest, totalMonths);
    monthlyPayment = (amount * monthlyInterest * x) / (x - 1);
  } else {
    monthlyPayment = amount * monthlyInterest;
  }

  const totalpayment = monthlyPayment * totalMonths;

  // Display results
  document.getElementById("result").innerHTML = `
    <div class="completed_results">
      <div class="reveal">Your results</div>
      <p>
        Your results are shown below based on the information you provided.
        To adjust the results, edit the form and click “calculate repayments” again.
      </p>

      <div id="payment_box">
        <span class="payment">Your monthly repayments</span><br>
        <p id="monthlyrepay">£${monthlyPayment.toFixed(2)}</p>

        <div id="horizontal_line"></div>

        <span class="payment">Total you'll repay over the term</span>
        <p id="totalrepay">£${totalpayment.toFixed(2)}</p>
      </div>
    </div>
  `;
}
