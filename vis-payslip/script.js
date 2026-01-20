const earnings = document.querySelectorAll(".earning");
const deductions = document.querySelectorAll(".deduction");

function calculate() {
  let gross = [...earnings].reduce((s, e) => s + Number(e.value || 0), 0);
  let deduction = [...deductions].reduce((s, d) => s + Number(d.value || 0), 0);
  let net = gross - deduction;

  document.getElementById("gross").innerText = gross;
  document.getElementById("deduction").innerText = deduction;
  document.getElementById("netPay").innerText = net;
  document.getElementById("words").innerText =
    "Amount in words : Indian Rupee " + net + " Only";
}

earnings.forEach(e => e.addEventListener("input", calculate));
deductions.forEach(d => d.addEventListener("input", calculate));
calculate();

/* ---------- MONTH INPUT ---------- */

const monthInput = document.getElementById("payMonth");
const monthNames = [
  "JANUARY","FEBRUARY","MARCH","APRIL","MAY","JUNE",
  "JULY","AUGUST","SEPTEMBER","OCTOBER","NOVEMBER","DECEMBER"
];

const today = new Date();
monthInput.value = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}`;

/* ---------- PREVIEW NAVIGATION ---------- */

function goToPreview() {
  const [year, month] = monthInput.value.split("-");
  const payMonthFormatted = `${monthNames[month - 1]} ${year}`;

  const data = {
    empName: document.getElementById("empName").value,
    empId: document.getElementById("empId").value,
    paidDays: document.getElementById("paidDays").value,
    lopDays: document.getElementById("lopDays").value,
    payPeriod: document.getElementById("payPeriod").value,
    paymentDate: document.getElementById("paymentDate").value,
    payMonth: payMonthFormatted,

    earnings: {
      basic: document.getElementById("basic").value || "0",
      incentive: document.getElementById("incentive").value || "0"
    },

    deductions: {
      incomeTax: document.getElementById("incomeTax").value || "0"
    },

    gross: document.getElementById("gross").innerText,
    deduction: document.getElementById("deduction").innerText,
    netPay: document.getElementById("netPay").innerText,
    words: document.getElementById("words").innerText
  };

  localStorage.setItem("payslipData", JSON.stringify(data));
  window.location.href = "preview.html";
}
function generatePayslip() {
  try {
    window.location.href = "preview.html";
  } catch (e) {
    console.error(e);
  }
}