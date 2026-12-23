import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Cta } from "./cta";

describe(Cta, () => {
  it("Cta renders primary content", () => {
    const html = renderToStaticMarkup(
      <Cta
        eyebrow="Contact"
        title="Launch with confidence"
        buttons={[{ _key: "btn-1", href: "/contact", text: "Contact us" }]}
      />
    );

    expect(html).toMatch(/Launch with confidence/u);
    expect(html).toMatch(/Contact us/u);
  });

  it("Cta renders no empty heading without a title", () => {
    const html = renderToStaticMarkup(<Cta eyebrow="Contact" />);

    expect(html).not.toMatch(/<h2/u);
  });
});
