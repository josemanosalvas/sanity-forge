import { describe, expect, it } from "vitest";

import { subscribeNewsletterToMarkdown } from "./markdown";

const para = (text: string) => [
  {
    _type: "block",
    children: [{ _type: "span", text }],
    style: "normal",
  },
];

describe(subscribeNewsletterToMarkdown, () => {
  it("returns empty string for a fully empty block", () => {
    expect(subscribeNewsletterToMarkdown({}, {})).toBe("");
  });

  it("renders title only", () => {
    expect(subscribeNewsletterToMarkdown({ title: "Subscribe" }, {})).toBe(
      "## Subscribe"
    );
  });

  it("renders title and subTitle, and omits the form's helperText like the page does", () => {
    const result = subscribeNewsletterToMarkdown(
      {
        helperText: para("Unsubscribe by email."),
        subTitle: para("Get weekly updates."),
        title: "Release notes",
      },
      {}
    );
    expect(result).toBe("## Release notes\n\nGet weekly updates.");
  });

  it("escapes markdown chars in title", () => {
    const result = subscribeNewsletterToMarkdown(
      { title: "Subscribe to #updates" },
      {}
    );
    expect(result).toBe("## Subscribe to \\#updates");
  });

  it("handles undefined subTitle and helperText", () => {
    expect(() =>
      subscribeNewsletterToMarkdown(
        { helperText: undefined, subTitle: undefined, title: "Sub" },
        {}
      )
    ).not.toThrow();
  });

  it("emits no form or input markup", () => {
    const result = subscribeNewsletterToMarkdown(
      { subTitle: para("Enter your email."), title: "Subscribe" },
      {}
    );
    expect(result).not.toMatch(/<(?:form|input|button)/iu);
  });
});
