const plans = [
  {
    id: 1,
    category: "popular",
    name: "Smart Unlimited",
    price: 299,
    validity: "28 days",
    details: "1.5 GB/day data, unlimited calls, 100 SMS/day"
  },
  {
    id: 2,
    category: "popular",
    name: "Value Pack",
    price: 199,
    validity: "24 days",
    details: "2 GB total data, unlimited calls, 300 SMS"
  },
  {
    id: 3,
    category: "data",
    name: "Data Booster",
    price: 65,
    validity: "Existing pack",
    details: "4 GB total data for active prepaid users"
  },
  {
    id: 4,
    category: "data",
    name: "Heavy Data",
    price: 399,
    validity: "28 days",
    details: "3 GB/day data, unlimited calls, 100 SMS/day"
  },
  {
    id: 5,
    category: "annual",
    name: "Yearly Saver",
    price: 1799,
    validity: "365 days",
    details: "24 GB total data, unlimited calls, 3600 SMS"
  },
  {
    id: 6,
    category: "annual",
    name: "Annual Unlimited",
    price: 2999,
    validity: "365 days",
    details: "2 GB/day data, unlimited calls, 100 SMS/day"
  }
];

const plansList = document.getElementById("plansList");
const tabs = document.querySelectorAll(".tab");
const selectedPlan = document.getElementById("selectedPlan");
const selectedValidity = document.getElementById("selectedValidity");
const selectedAmount = document.getElementById("selectedAmount");
const message = document.getElementById("message");
const mobileNumber = document.getElementById("mobileNumber");
const rechargeForm = document.getElementById("rechargeForm");

let activeCategory = "all";
let currentPlan = null;

function formatRupees(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function showPlans() {
  const visiblePlans = activeCategory === "all"
    ? plans
    : plans.filter((plan) => plan.category === activeCategory);

  plansList.innerHTML = visiblePlans.map((plan) => {
    const selectedClass = currentPlan && currentPlan.id === plan.id ? " selected" : "";

    return `
      <article class="plan-card${selectedClass}">
        <div class="price">${formatRupees(plan.price)}</div>
        <div class="details">
          <h3>${plan.name}</h3>
          <p>${plan.details}</p>
          <p><strong>Validity:</strong> ${plan.validity}</p>
        </div>
        <button type="button" class="select-plan" data-id="${plan.id}">Select</button>
      </article>
    `;
  }).join("");
}

function updateSummary(plan) {
  currentPlan = plan;
  selectedPlan.textContent = plan.name;
  selectedValidity.textContent = plan.validity;
  selectedAmount.textContent = formatRupees(plan.price);
  message.textContent = "";
  message.classList.remove("error");
  showPlans();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    activeCategory = tab.dataset.category;
    showPlans();
  });
});

plansList.addEventListener("click", (event) => {
  const button = event.target.closest(".select-plan");

  if (!button) {
    return;
  }

  const plan = plans.find((item) => item.id === Number(button.dataset.id));
  updateSummary(plan);
});

mobileNumber.addEventListener("input", () => {
  mobileNumber.value = mobileNumber.value.replace(/\D/g, "");
});

rechargeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  message.classList.remove("error");

  if (mobileNumber.value.length !== 10) {
    message.textContent = "Please enter a valid 10 digit mobile number.";
    message.classList.add("error");
    return;
  }

  if (!currentPlan) {
    message.textContent = "Please select a recharge plan.";
    message.classList.add("error");
    return;
  }

  message.textContent = `Recharge of ${formatRupees(currentPlan.price)} is ready for +91 ${mobileNumber.value}.`;
});

showPlans();
