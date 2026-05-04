const { Module } = require("../main");
const config = require("../config");

const isPrivateBot = config.MODE !== "public";

Module(
  {
    pattern: "cowsay ?(.*)",
    fromMe: isPrivateBot,
    desc: "Make a cow say your message",
    usage: ".cowsay <text>",
  },
  async (message, match) => {
    const query = match[1]?.trim();
    if (!query) {
      return await message.sendReply(
        "_Please provide text for the cow to say. Example: .cowsay hello world_"
      );
    }

    try {
      // Basic ASCII cow template
      const cow = `
  < ${query} >
         \\   ^__^
          \\  (oo)\\_______
             (__)\\       )\\/\\
                 ||----w |
                 ||     ||`;

      // Wrapping in triple backticks for monospace formatting in most chat apps
      await message.sendReply(`\`\`\`${cow}\`\`\``);
    } catch (error) {
      console.error("Cowsay error:", error);
      await message.sendReply("_Failed to generate cowsay. Please try again._");
    }
  }
);
