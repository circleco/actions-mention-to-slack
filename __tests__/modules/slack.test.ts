import {
  buildSlackPostMessage,
  buildSlackErrorMessage,
  convertGithubTextToBlockquotesText,
} from "../../src/modules/slack";

describe("modules/slack", () => {
  describe("buildSlackPostMessage", () => {
    it("should include mention block, title, link, and sender", () => {
      const result = buildSlackPostMessage(
        ["slackUser1"],
        "title",
        "link",
        "sender_github_username"
      );

      expect(result).toEqual(
        `<@slackUser1> has been mentioned at <link|title> by sender_github_username`
      );
    });

    it("should pluralize when multiple slack users are mentioned", () => {
      const result = buildSlackPostMessage(
        ["slackUser1", "slackUser2"],
        "title",
        "link",
        "sender_github_username"
      );

      expect(result).toEqual(
        `<@slackUser1> <@slackUser2> have been mentioned at <link|title> by sender_github_username`
      );
    });
  });

  describe("convertGithubTextToBlockquotesText", () => {
    it("prefixes each line with `> `", () => {
      expect(convertGithubTextToBlockquotesText("hello\nworld")).toEqual(
        "> hello\n> world"
      );
    });

    it("avoids slack layout collapse when first line starts with `>`", () => {
      expect(convertGithubTextToBlockquotesText("> hello\nworld")).toEqual(
        ">\n> > hello\n> world"
      );
    });
  });

  describe("buildSlackErrorMessage", () => {
    it("should include error info", () => {
      const e = new Error("dummy error");
      const result = buildSlackErrorMessage(e);

      expect(result.includes("dummy error")).toEqual(true);
    });
  });
});
