const data = JSON.parse(localStorage.getItem("payslipData"));

if (!data) {
  alert("No payslip data found");
  window.location.href = "index.html";
}

/* Populate text */
empName.textContent = data.empName;
empId.textContent = data.empId;
payPeriod.textContent = data.payPeriod;
paidDays.textContent = data.paidDays;
lopDays.textContent = data.lopDays;
paymentDate.textContent = data.paymentDate;
empSign.textContent = data.empName;

gross.textContent = data.gross;
deduction.textContent = data.deduction;
netPay.textContent = data.netPay;
words.textContent = data.words;

/* Earnings */
const earningsList = document.getElementById("earningsList");
data.earnings.forEach((amt, i) => {
  const row = document.createElement("div");
  row.className = "row";
  row.innerHTML = `<span>${i === 0 ? "Basic" : "Incentive"}</span><span>₹ ${amt}</span>`;
  earningsList.appendChild(row);
});

/* Deductions */
const deductionList = document.getElementById("deductionList");
data.deductions.forEach(amt => {
  const row = document.createElement("div");
  row.className = "row";
  row.innerHTML = `<span>Income Tax</span><span>₹ ${amt}</span>`;
  deductionList.appendChild(row);
});

/* Buttons */
function downloadPDF() {
  html2pdf().from(document.getElementById("payslip")).save("Payslip.pdf");
}

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
