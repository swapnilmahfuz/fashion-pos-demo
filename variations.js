// Shared variation options use current names for new combinations and reserve old names.
const variationDefaults = {
  size: [
    "XS",
    "S",
    "M",
    "L",
    "XL",
    "XXL",
    "3XL",
    "4XL",
    "5XL",
    "Free Size",
    "28",
    "30",
    "32",
    "34",
    "36",
    "38",
    "40",
    "42",
    "44",
    "46",
  ],
  color: [
    "Black",
    "White",
    "Navy Blue",
    "Blue",
    "Sky Blue",
    "Brown",
    "Beige",
    "Cream",
    "Grey",
    "Charcoal",
    "Olive",
    "Khaki",
    "Green",
    "Maroon",
    "Red",
    "Pink",
    "Yellow",
    "Orange",
    "Purple",
  ],
};
const variationTypes = { size: "Sizes", color: "Colors" };
const variationKey = (name) => name.trim().toLowerCase();
const newVariationOption = (name) => ({
  name,
  active: true,
  aliases: [],
  selections: 0,
});
const variationOptions = Object.fromEntries(
  Object.entries(variationDefaults).map(([type, names]) => [
    type,
    names.map(newVariationOption),
  ]),
);

function findVariationOption(options, name) {
  const key = variationKey(name);
  return options.find((option) =>
    [option.name, ...option.aliases].some(
      (label) => variationKey(label) === key,
    ),
  );
}

function syncVariationOptions() {
  for (const product of catalogProducts()) {
    for (const type of Object.keys(variationTypes)) {
      const options = variationOptions[type];
      const name = product[type].trim();
      if (name && !findVariationOption(options, name))
        options.push(newVariationOption(name));
    }
  }
}

function variantCombination(variant, options) {
  return JSON.stringify(
    ["size", "color"].map((type) => {
      const name = variant[type];
      return variationKey(
        findVariationOption(options[type], name)?.name ?? name,
      );
    }),
  );
}

function variationPickerMarkup(type) {
  const id = "p-" + variationTypes[type].toLowerCase();
  return (
    '<div class="variation-picker" data-variation-picker="' +
    type +
    '">' +
    '<label for="' +
    id +
    '">' +
    variationTypes[type] +
    "</label>" +
    '<ul class="variation-chips" aria-label="Selected ' +
    variationTypes[type].toLowerCase() +
    '"></ul>' +
    '<input class="input variation-search" id="' +
    id +
    '" data-variation-search role="combobox" aria-autocomplete="list" aria-controls="' +
    id +
    '-list" aria-expanded="false" placeholder="Search or add ' +
    type +
    '" autocomplete="off" spellcheck="false">' +
    '<input type="hidden" name="' +
    type +
    '-selection">' +
    '<ul class="variation-suggestions" id="' +
    id +
    '-list" role="listbox" aria-label="' +
    variationTypes[type] +
    ' suggestions" hidden></ul>' +
    '<span class="variation-feedback" role="status"></span></div>'
  );
}

function bindVariationPicker(type, options, initial) {
  const root = document.querySelector('[data-variation-picker="' + type + '"]');
  const input = root.querySelector("[data-variation-search]");
  const list = root.querySelector("[role=listbox]");
  const chips = root.querySelector(".variation-chips");
  const feedback = root.querySelector("[role=status]");
  const selected = [
    ...new Set(
      initial.map((name) => findVariationOption(options, name)).filter(Boolean),
    ),
  ];
  const usage = new Map();
  for (const product of catalogProducts()) {
    const option = findVariationOption(options, product[type]);
    if (option) usage.set(option, (usage.get(option) || 0) + 1);
  }
  let choices = [],
    current = -1;

  function drawChips() {
    chips.innerHTML = selected
      .map(
        (option, index) =>
          "<li><span>" +
          slug(option.name) +
          (option.active ? "" : " <small>Inactive</small>") +
          '</span><button type="button" data-remove-variation="' +
          index +
          '" aria-label="Remove ' +
          slug(option.name) +
          '">×</button></li>',
      )
      .join("");
    root.querySelector("input[type=hidden]").value = JSON.stringify(
      selected.map((option) => option.name),
    );
  }
  function closeList() {
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
  }
  function highlight(index) {
    if (!choices.length) return;
    current = (index + choices.length) % choices.length;
    [...list.children].forEach((row, i) =>
      row.setAttribute("aria-selected", i === current),
    );
    const row = list.children[current];
    input.setAttribute("aria-activedescendant", row.id);
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop;
    if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight;
    }
  }
  function showList() {
    const name = input.value.trim(),
      query = variationKey(name);
    const matchRank = (option) => {
      const keys = [option.name, ...option.aliases].map(variationKey);
      if (!query || keys.includes(query)) return 0;
      if (keys.some((key) => key.startsWith(query))) return 1;
      return keys.some((key) => key.includes(query)) ? 2 : 3;
    };
    const frequency = (option) => option.selections + (usage.get(option) || 0);
    const existing = findVariationOption(options, name);
    choices = options
      .map((option) => ({
        option,
        label: option.name,
        rank: matchRank(option),
      }))
      .filter(
        ({ option, rank }) =>
          option === existing ||
          (option.active && !selected.includes(option) && rank < 3),
      )
      .sort(
        (a, b) => a.rank - b.rank || frequency(b.option) - frequency(a.option),
      );
    if (name && !existing)
      choices.push({ name, label: "+ Create “" + name + "”" });

    list.innerHTML = choices.length
      ? choices
          .map(({ label, option }, index) => {
            const note =
              option &&
              (selected.includes(option)
                ? "Selected"
                : !option.active
                  ? "Inactive"
                  : "");
            return (
              '<li id="' +
              list.id +
              "-" +
              index +
              '" role="option" data-variation-choice="' +
              index +
              '">' +
              slug(label) +
              (note ? ' <small aria-hidden="true">' + note + "</small>" : "") +
              "</li>"
            );
          })
          .join("")
      : '<li role="presentation" class="variation-empty">No available options</li>';
    list.hidden = false;
    list.scrollTop = 0;
    input.setAttribute("aria-expanded", "true");
    input.removeAttribute("aria-activedescendant");
    current = -1;
    if (query && choices.length) highlight(0);
  }
  function choose(index) {
    const choice = choices[index];
    if (!choice) return;
    const option = choice.option ?? newVariationOption(choice.name);
    if (!option.active) {
      feedback.textContent = option.name + " is inactive.";
      return;
    }
    if (!choice.option) options.push(option);
    if (!selected.includes(option)) selected.push(option);
    input.value = "";
    drawChips();
    input.focus();
    closeList();
    feedback.textContent = option.name + " selected.";
  }
  function remove(index) {
    const [option] = selected.splice(index, 1);
    if (!option) return;
    drawChips();
    input.focus();
    closeList();
    feedback.textContent = option.name + " removed.";
  }

  chips.onclick = (event) => {
    const button = event.target.closest("[data-remove-variation]");
    if (button) remove(Number(button.dataset.removeVariation));
  };
  list.onmousedown = (event) => event.preventDefault();
  list.onclick = (event) => {
    const row = event.target.closest("[data-variation-choice]");
    if (row) choose(Number(row.dataset.variationChoice));
  };
  input.onfocus = showList;
  input.onclick = () => {
    if (list.hidden) showList();
  };
  input.oninput = showList;
  input.onblur = closeList;
  input.onkeydown = (event) => {
    if (event.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const wasClosed = list.hidden;
      if (wasClosed) showList();
      const up = event.key === "ArrowUp";
      highlight(
        current < 0 || wasClosed
          ? up
            ? choices.length - 1
            : 0
          : current + (up ? -1 : 1),
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (list.hidden) showList();
      else choose(current);
    } else if (event.key === "Escape" && !list.hidden) {
      event.preventDefault();
      closeList();
    } else if (event.key === "Backspace" && !input.value && selected.length) {
      event.preventDefault();
      remove(selected.length - 1);
    }
  };
  drawChips();
  return { selected };
}

const variationSettingsState = { type: "size", query: "" };
function variationSettingsPage() {
  if (state.role !== "owner") return ownerOnlyPage();
  syncVariationOptions();
  const { type, query } = variationSettingsState;
  const options = variationOptions[type];
  const rows = options.flatMap((option, index) => {
    if (
      ![option.name, ...option.aliases].some((name) =>
        variationKey(name).includes(variationKey(query)),
      )
    )
      return [];
    const rowAction = (label, action, disabled = false) =>
      btn(
        label,
        'data-option-action="' +
          action +
          '" data-option-index="' +
          index +
          '"' +
          (disabled ? " disabled" : ""),
      );
    return [
      [
        slug(option.name),
        option.active ? "Active" : "Inactive",
        '<div class="actions">' +
          rowAction("Rename", "rename") +
          rowAction(option.active ? "Deactivate" : "Activate", "toggle") +
          rowAction("Move up", "up", index === 0) +
          rowAction("Move down", "down", index === options.length - 1) +
          "</div>",
      ],
    ];
  });
  return (
    title(
      "Variation Settings",
      "Company-wide " + type + " options for new variants.",
      btn("Add " + type, 'data-option-action="add"'),
    ) +
    '<nav class="context-tabs" aria-label="Variation option types">' +
    Object.entries(variationTypes)
      .map(([key, label]) =>
        btn(
          label,
          'data-variation-type="' +
            key +
            '" aria-pressed="' +
            (key === type) +
            '"',
        ),
      )
      .join("") +
    "</nav>" +
    '<form id="variation-search" class="toolbar">' +
    field(
      "Search " + variationTypes[type].toLowerCase(),
      "variation-query",
      "search",
      query,
    ) +
    '<button class="btn" type="submit">Search</button></form>' +
    section(
      variationTypes[type],
      rows.length
        ? table(["Name", "Status", "Actions"], rows)
        : "<p>No options match this search.</p>",
    ) +
    noReal
  );
}

function variationOptionForm(type, option) {
  if (state.role !== "owner") return;
  purchaseModal(
    option ? "Rename " + type : "Add " + type,
    '<form id="variation-option-form">' +
      field("Name", "variation-name", "text", option?.name ?? "") +
      '<p role="alert"></p><div class="modal-foot">' +
      btn("Cancel", "data-close") +
      '<button class="btn primary" type="submit">Save option</button></div></form>',
  );
  safeSubmit($("#variation-option-form"), () => {
    if (state.role !== "owner") return;
    const options = variationOptions[type],
      name = $("#variation-name").value.trim();
    const duplicate = findVariationOption(options, name);
    insist(
      name && (!duplicate || duplicate === option),
      "Enter a unique option name.",
    );
    if (!option) options.push(newVariationOption(name));
    else {
      if (variationKey(option.name) !== variationKey(name))
        option.aliases.push(option.name);
      option.name = name;
    }
    closeModal();
    variationSettingsState.query = "";
    render();
    notify("Variation option saved.");
  });
}

function bindVariationSettings() {
  if (state.page !== "variations" || state.role !== "owner") return;
  const filter = $("#variation-search");
  filter.onsubmit = (event) => {
    event.preventDefault();
    variationSettingsState.query = $("#variation-query").value.trim();
    render();
    $("#variation-query").focus();
  };
  document.querySelectorAll("[data-variation-type]").forEach(
    (button) =>
      (button.onclick = () => {
        Object.assign(variationSettingsState, {
          type: button.dataset.variationType,
          query: "",
        });
        render();
        document
          .querySelector(
            '[data-variation-type="' + variationSettingsState.type + '"]',
          )
          .focus();
      }),
  );
  document.querySelectorAll("[data-option-action]").forEach(
    (button) =>
      (button.onclick = () => {
        if (state.role !== "owner") return;
        const { type } = variationSettingsState;
        const options = variationOptions[type];
        const index = Number(button.dataset.optionIndex),
          option = options[index],
          action = button.dataset.optionAction;
        if (action === "add" || action === "rename")
          return variationOptionForm(type, option);
        if (!option) return;
        if (action === "toggle") option.active = !option.active;
        else {
          const next = index + (action === "up" ? -1 : 1);
          if (!options[next]) return;
          [options[index], options[next]] = [options[next], options[index]];
        }
        const movedIndex = options.indexOf(option);
        render();
        const buttons = [
          ...document.querySelectorAll(
            '[data-option-index="' + movedIndex + '"]',
          ),
        ];
        (
          buttons.find(
            (control) =>
              control.dataset.optionAction === action && !control.disabled,
          ) ?? buttons[0]
        )?.focus();
      }),
  );
}
