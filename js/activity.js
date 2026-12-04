
document.addEventListener("DOMContentLoaded", () => {
  renderActivityPage();

  const searchInput = document.getElementById("activitySearch");
  const filterSelect = document.getElementById("activityFilter");

  if (searchInput) {
    searchInput.addEventListener("input", renderActivityPage);
  }

  if (filterSelect) {
    filterSelect.addEventListener("change", renderActivityPage);
  }
});

// Identify activity category from its description
function getActivityCategory(description) {
  const text = String(description || "").toLowerCase();

  if (
    text.includes("stock") ||
    text.includes("inventory")
  ) {
    return "inventory";
  }

  if (
    text.includes("order") ||
    text.includes("cancelled order")
  ) {
    return "order";
  }

  if (
    text.includes("product") ||
    text.includes("created") ||
    text.includes("updated")
  ) {
    return "product";
  }

  return "other";
}

// Format activity date
function formatActivityDate(timestamp) {
  if (!timestamp) return "Unknown date";

  const date = new Date(timestamp);

  if (isNaN(date.getTime())) {
    return "Unknown date";
  }

  return date.toLocaleString();
}

// Safely display text inside HTML
function escapeActivityHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[character];
  });
}

// Main activity renderer
function renderActivityPage() {
  const activities = Storage.getActivities() || [];

  const searchInput = document.getElementById("activitySearch");
  const filterSelect = document.getElementById("activityFilter");
  const tableBody = document.getElementById("activityTableBody");

  if (!tableBody) return;

  const searchTerm = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const selectedFilter = filterSelect
    ? filterSelect.value
    : "all";

  // Calculate activity statistics
  const productCount = activities.filter(
    activity => getActivityCategory(activity.description) === "product"
  ).length;

  const inventoryCount = activities.filter(
    activity => getActivityCategory(activity.description) === "inventory"
  ).length;

  const orderCount = activities.filter(
    activity => getActivityCategory(activity.description) === "order"
  ).length;

  setActivityValue("totalActivities", activities.length);
  setActivityValue("productActivities", productCount);
  setActivityValue("inventoryActivities", inventoryCount);
  setActivityValue("orderActivities", orderCount);

  // Filter activities
  const filteredActivities = activities.filter(activity => {
    const description = String(activity.description || "").toLowerCase();

    const category = getActivityCategory(activity.description);

    const matchesSearch = description.includes(searchTerm);

    const matchesCategory =
      selectedFilter === "all" ||
      category === selectedFilter;

    return matchesSearch && matchesCategory;
  });

  // Show empty state
  if (filteredActivities.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="4" class="empty-state">
          No activities found.
        </td>
      </tr>
    `;

    return;
  }

  // Render activity rows
  tableBody.innerHTML = filteredActivities.map((activity, index) => {
    const category = getActivityCategory(activity.description);

    return `
      <tr>
        <td>${index + 1}</td>

        <td>
          ${escapeActivityHTML(activity.description)}
        </td>

        <td>
          <span class="status-badge ${category}">
            ${category.charAt(0).toUpperCase() + category.slice(1)}
          </span>
        </td>

        <td>
          ${escapeActivityHTML(formatActivityDate(activity.timestamp))}
        </td>
      </tr>
    `;
  }).join("");
}

// Update statistics safely
function setActivityValue(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = value;
  }
}
