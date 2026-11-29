const {
  test,
  assert,
  session,
  go,
  selectVariations,
} = require("./browser.cjs");

async function addProduct(page, name) {
  await go(page, "products");
  await page.getByRole("button", { name: "Add Product" }).click();
  await page.locator("#p-name").fill(name);
}
const picker = (page, type) =>
  page.locator('[data-variation-picker="' + type + '"]');
const chip = (page, type, name) =>
  picker(page, type).getByRole("button", {
    name: "Remove " + name,
    exact: true,
  });
const saveProduct = (page) =>
  page.getByRole("button", { name: "Save Product", exact: true }).click();
const draftPairs = (page) =>
  page
    .locator("#variant-draft tbody tr")
    .evaluateAll((rows) =>
      rows
        .map((row) =>
          ["size", "color"]
            .map(
              (type) =>
                row.querySelector("[data-variant-field=" + type + "]").value,
            )
            .join(" / "),
        )
        .sort(),
    );

for (const [width, height] of [
  [1440, 1000],
  [1024, 768],
  [390, 844],
  [360, 800],
]) {
  test(
    "accessible variant search and six combinations at " + width + "px",
    async (t) => {
      const page = await session(t, { width, height });
      await addProduct(page, "Selector Polo");
      const size = page.getByRole("combobox", { name: "Sizes" }),
        color = page.getByRole("combobox", { name: "Colors" });
      await size.fill("L");
      assert.match(
        await picker(page, "size").locator("[aria-selected=true]").innerText(),
        /^L Selected$/,
      );
      await size.press("Enter");
      assert.equal(await chip(page, "size", "XL").count(), 0);
      await chip(page, "size", "L").click();
      await size.fill("L");
      assert.equal(
        await picker(page, "size").locator("[aria-selected=true]").innerText(),
        "L",
      );
      await size.press("Enter");
      await size.fill("M");
      await size.press("Enter");
      await size.fill("XL");
      await size.press("ArrowDown");
      assert.notEqual(
        await picker(page, "size").locator("[aria-selected=true]").innerText(),
        "XL",
      );
      await size.press("ArrowUp");
      await size.press("Enter");
      await size.press("Backspace");
      assert.equal(await chip(page, "size", "XL").count(), 0);
      await size.fill("XL");
      await size.press("Escape");
      assert.equal(await size.getAttribute("aria-expanded"), "false");
      assert.ok(await page.locator(".modal").isVisible());
      await size.press("ArrowDown");
      await size.press("Enter");

      await chip(page, "color", "Black").click();
      await color.fill("Bl");
      assert.equal(
        await picker(page, "color")
          .getByRole("option", { name: "Blue", exact: true })
          .count(),
        1,
      );
      await picker(page, "color")
        .getByRole("option", { name: "Black", exact: true })
        .click();
      await color.fill("Navy Blue");
      await color.press("Enter");
      assert.ok(await chip(page, "color", "Navy Blue").isVisible());

      await page.getByRole("button", { name: "Generate variants" }).click();
      const expected = ["L", "M", "XL"]
        .flatMap((s) => ["Black", "Navy Blue"].map((c) => s + " / " + c))
        .sort();
      assert.deepEqual(await draftPairs(page), expected);
      await page.getByRole("button", { name: "Generate variants" }).click();
      assert.deepEqual(await draftPairs(page), expected);
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      );
      await saveProduct(page);
      assert.equal(
        await page.evaluate(
          () => products.filter((p) => p.name === "Selector Polo").length,
        ),
        6,
      );
    },
  );
}

test("Manager adds custom options in the product form and Owner manages the shared list", async (t) => {
  const page = await session(t);
  await page.locator("#role").selectOption("manager");
  await addProduct(page, "Made to measure");
  assert.equal(
    await page.getByRole("tab", { name: "Variation Settings" }).count(),
    0,
  );
  await selectVariations(page, "size", ["Tall 52"]);
  await selectVariations(page, "color", ["Copper Rose"]);
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  assert.ok(await page.getByRole("alertdialog").isVisible());
  await page.locator("#keep-editing").click();
  assert.ok(await chip(page, "size", "Tall 52").isVisible());
  assert.equal(
    await page.evaluate(() =>
      variationOptions.size.some((o) => o.name === "Tall 52"),
    ),
    false,
  );
  await saveProduct(page);
  const created = await page.evaluate(() => products.at(-1));
  assert.equal(created.size, "Tall 52");
  assert.equal(created.color, "Copper Rose");
  assert.deepEqual(created.availability, { 1: true, 2: false });
  await page.locator("#role").selectOption("owner");
  await go(page, "variations");
  const row = (name) => page.getByRole("row").filter({ hasText: name });
  assert.ok(await row("Tall 52").isVisible());
  await page.getByRole("button", { name: "Add size" }).click();
  await page.locator("#variation-name").fill("TALL 52");
  await page.getByRole("button", { name: "Save option" }).click();
  assert.match(
    await page.locator("#variation-option-form [role=alert]").innerText(),
    /unique/,
  );
  await page.locator("#variation-name").fill("52 Long");
  await page.getByRole("button", { name: "Save option" }).click();
  await row("52 Long").getByRole("button", { name: "Move up" }).click();
  assert.deepEqual(
    await page.evaluate(() =>
      variationOptions.size.slice(-2).map((o) => o.name),
    ),
    ["52 Long", "Tall 52"],
  );
  await page.locator("#variation-query").fill("long");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  assert.equal(await page.locator("tbody tr").count(), 1);
  await page.getByRole("button", { name: "Colors", exact: true }).click();
  assert.ok(await row("Copper Rose").isVisible());
});

test("master rename and deactivation preserve stock, SKU, barcode, and old variants", async (t) => {
  const page = await session(t);
  await page.locator("#branch").selectOption("1");
  const original = await page.evaluate(() => {
    const p = products.find((p) => p.size === "L" && p.b1 > 0);
    return {
      p: [
        p.id,
        p.groupId,
        p.size,
        p.color,
        p.sku,
        p.skuAliases,
        p.barcode,
        p.b1,
        p.b2,
        p.cost,
        p.availability,
      ],
      color: p.color,
      id: p.id,
      group: p.groupId,
      barcode: p.barcode,
      ledger: JSON.stringify(ledger),
      movement: JSON.stringify(stockMovements),
      cost: JSON.stringify(costAudit),
    };
  });
  await go(page, "variations");
  await page
    .getByRole("row", { name: /^L Active/ })
    .getByRole("button", { name: "Rename" })
    .click();
  await page.locator("#variation-name").fill("Large");
  await page.getByRole("button", { name: "Save option" }).click();
  await go(page, "products");
  await page
    .locator('[data-edit-product="' + original.group + '"]')
    .first()
    .click();
  assert.ok(await chip(page, "size", "Large").isVisible());
  await selectVariations(page, "size", ["Large"]);
  await selectVariations(page, "color", [original.color]);
  const before = await draftPairs(page);
  await page.getByRole("button", { name: "Add combinations" }).click();
  assert.deepEqual(await draftPairs(page), before);
  await page.getByRole("button", { name: "Auto Generate SKUs" }).click();
  await saveProduct(page);
  await go(page, "variations");
  await page
    .getByRole("row", { name: /^Large Active/ })
    .getByRole("button", { name: "Deactivate" })
    .click();
  await go(page, "products");
  await page
    .locator('[data-edit-product="' + original.group + '"]')
    .first()
    .click();
  assert.match(
    await picker(page, "size").locator(".variation-chips").innerText(),
    /Large Inactive/,
  );
  await page.keyboard.press("Escape");
  await addProduct(page, "Inactive test");
  await page.locator("#p-sizes").fill("lArGe");
  await page.locator("#p-sizes").press("Enter");
  assert.equal(await chip(page, "size", "Large").count(), 0);
  assert.equal(
    await picker(page, "size")
      .getByRole("option", { name: /Create/ })
      .count(),
    0,
  );
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await page.locator("#discard-changes").click();
  const snapshots = await page.evaluate((id) => {
    const p = products.find((p) => p.id === id);
    return {
      p: [
        p.id,
        p.groupId,
        p.size,
        p.color,
        p.sku,
        p.skuAliases,
        p.barcode,
        p.b1,
        p.b2,
        p.cost,
        p.availability,
      ],
      ledger: JSON.stringify(ledger),
      movement: JSON.stringify(stockMovements),
      cost: JSON.stringify(costAudit),
    };
  }, original.id);
  assert.deepEqual(snapshots, {
    p: original.p,
    ledger: original.ledger,
    movement: original.movement,
    cost: original.cost,
  });
  await go(page, "pos");
  await page.locator("#pos-search").fill(original.barcode);
  await page.locator("#pos-search").press("Enter");
  assert.equal(await page.locator(".cart-line").count(), 1);
});
