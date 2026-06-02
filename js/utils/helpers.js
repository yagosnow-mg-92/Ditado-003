export function createElement(tag, options = {}) {
  const element = document.createElement(tag);
  const {
    className,
    text,
    ariaLabel,
    type,
    value,
    id,
    role,
    tabIndex,
    dataset,
    attributes,
    children = []
  } = options;

  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  if (ariaLabel) element.setAttribute("aria-label", ariaLabel);
  if (type) element.type = type;
  if (value !== undefined) element.value = value;
  if (id) element.id = id;
  if (role) element.setAttribute("role", role);
  if (tabIndex !== undefined) element.tabIndex = tabIndex;

  if (dataset) {
    Object.entries(dataset).forEach(([key, item]) => {
      element.dataset[key] = item;
    });
  }

  if (attributes) {
    Object.entries(attributes).forEach(([key, item]) => {
      element.setAttribute(key, item);
    });
  }

  children.forEach((child) => {
    if (child) element.appendChild(child);
  });

  return element;
}

export function clearElement(element) {
  while (element.firstChild) element.removeChild(element.firstChild);
}

export function normalizeText(value) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("pt-BR");
}

export function sanitizeInput(value) {
  return String(value || "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }
  return copy;
}

export function percent(value, total) {
  if (!total) return 0;
  return Math.round((value / total) * 100);
}

export function formatDateTime(isoDate) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(isoDate));
}

export function groupCount(items, selector) {
  return items.reduce((result, item) => {
    const key = selector(item);
    result[key] = (result[key] || 0) + 1;
    return result;
  }, {});
}

export function getTopEntries(counts, limit = 5) {
  return Object.entries(counts)
    .sort((first, second) => second[1] - first[1])
    .slice(0, limit);
}
