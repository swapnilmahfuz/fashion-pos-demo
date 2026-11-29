const { test, assert, fs, path, session, go } = require("./browser.cjs");

const widths = [
  [1440, 1000],
  [1024, 900],
  [390, 844],
  [360, 800],
];
const tabs = ["Products", "Categories", "Invoice", "Date", "Customer", "Day"];

async function compareScreenshot(page, actual, baseline) {
  // Decode in Chromium so this suite needs no extra image dependencies.
  return page.evaluate(
    async ([current, expected]) => {
      const decode = async (source) => {
        const img = new Image();
        img.src = "data:image/png;base64," + source;
        await img.decode();
        const canvas = document.createElement("canvas");
        [canvas.width, canvas.height] = [img.width, img.height];
        const context = canvas.getContext("2d");
        context.drawImage(img, 0, 0);
        return {
          width: img.width,
          height: img.height,
          pixels: context.getImageData(0, 0, img.width, img.height).data,
        };
      };
      const [a, b] = await Promise.all([decode(current), decode(expected)]);
      if (a.width !== b.width || a.height !== b.height) return 1;
      let changed = 0;
      for (let i = 0; i < a.pixels.length; i += 4) {
        if (
          [0, 1, 2].some(
            (channel) =>
              Math.abs(a.pixels[i + channel] - b.pixels[i + channel]) > 24,
          )
        )
          changed++;
      }
      return changed / (a.width * a.height);
    },
    [actual.toString("base64"), baseline.toString("base64")],
  );
}

for (const [width, height] of widths) {
  test(
    "Reports & Analytics screenshot and layout at " + width + "px",
    async (t) => {
      const page = await session(t, { width, height });
      // Compare with the same fallback fonts regardless of external font availability.
    await page.route("https://fonts.googleapis.com/**", (route) => route.abort());
    await page.clock.setFixedTime(new Date("2026-11-26T06:00:00Z"));
      await page.reload();
      await go(page, "finance");
      await page.evaluate(async () => {
        await document.fonts.ready;
        document.activeElement.blur();
      });

      const header = page.locator(".analytics-workspace .hero");
      const { x, y, width: contentWidth } = await header.boundingBox();
      const screenshot = await page.screenshot({
        clip: { x, y, width: contentWidth, height: width > 850 ? 480 : 550 },
        animations: "disabled",
        caret: "hide",
      });
      const snapshot = path.join(
        __dirname,
        "screenshots",
        "reports-" + width + ".png",
      );
      if (process.env.UPDATE_REPORT_SCREENSHOTS === "1") {
        fs.mkdirSync(path.dirname(snapshot), { recursive: true });
        fs.writeFileSync(snapshot, screenshot);
      }
      const difference = await compareScreenshot(
        page,
        screenshot,
        fs.readFileSync(snapshot),
      );
      assert.ok(
        difference <= 0.035,
        "changed " + (difference * 100).toFixed(2) + "% of report screenshot",
      );

      const layout = await page.evaluate(() => {
        const rect = (selector) =>
          document.querySelector(selector).getBoundingClientRect();
        const tabs = [...document.querySelectorAll("[data-profit-tab]")];
        const filters = [
          ...document.querySelectorAll(
            "#report-range select,#report-range input,#report-range button",
          ),
        ];
        return {
          tabRows: new Set(
            tabs.map((button) => button.getBoundingClientRect().top),
          ).size,
          filterRows: new Set(
            filters.map((input) =>
              Math.round(input.getBoundingClientRect().bottom),
            ),
          ).size,
          filterBottom: rect("#report-range").bottom,
          tabTop: rect(".profit-tabs").top,
          tabBottom: rect(".profit-tabs").bottom,
          summaryTop: rect(".report-summary").top,
          downloadRight: rect(".report-download").right,
          headingRight: rect(".analytics-workspace .hero").right,
          pageOverflow: document.documentElement.scrollWidth > innerWidth,
        };
      });
      assert.equal(layout.tabRows, 1);
      assert.equal(layout.filterRows, width > 850 ? 1 : 3);
      assert.ok(
        layout.tabTop >= layout.filterBottom &&
          layout.tabTop - layout.filterBottom <= 12,
      );
      assert.ok(
        layout.summaryTop >= layout.tabBottom &&
          layout.summaryTop - layout.tabBottom <= 12,
      );
      assert.ok(Math.abs(layout.downloadRight - layout.headingRight) < 1);
      assert.equal(layout.pageOverflow, false);

      for (const name of tabs) {
        await page.locator('[data-profit-tab="' + name + '"]').click();
        const selected = page.locator('[data-profit-tab][aria-pressed="true"]');
        assert.equal(await selected.innerText(), name);
        assert.equal(
          await selected.evaluate((el) => {
            const item = el.getBoundingClientRect();
            const bar = el.parentElement.getBoundingClientRect();
            return (
              item.left >= bar.left &&
              item.right <= bar.right + 1 &&
              document.activeElement === el
            );
          }),
          true,
          name,
        );
        assert.match(
          await page
            .locator(".analytics-workspace .report-section .card-head h3")
            .last()
            .innerText(),
          new RegExp("· " + name + "$"),
        );
      }

      await page.locator("#report-preset").selectOption("Yesterday");
      assert.equal(
        await page.locator("#report-from").inputValue(),
        "2026-11-25",
      );
      await page.locator("#report-from").fill("2026-11-20");
      await page.getByRole("button", { name: "Apply dates" }).click();
      assert.equal(await page.locator("#report-preset").inputValue(), "Custom");

      const report = page.locator("#report-choice");
      for (const name of await report.locator("option").allTextContents()) {
        await report.selectOption(name);
        assert.equal(
          await page.locator("#report-from").inputValue(),
          "2026-11-20",
        );
        assert.equal(
          await page.locator(".profit-tabs").count(),
          name === "Profit/Loss" ? 1 : 0,
        );
        assert.ok(await page.locator(".report-download summary").isVisible());
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          ),
          false,
          name,
        );
      }
    },
  );
}
