import { McpServer } from "@modelcontextprotocol/sdk/server/mcp";
import { z } from "zod";
import { registerWeather } from "./tools/weather";

export const server = new McpServer({
  name: "nextjs-mcp",
  version: "1.0.0",
});

server.registerTool(
  "hello",
  {
    description: "Say hello",
    inputSchema: {
      name: z.string(),
    },
  },
  async ({ name }) => ({
    content: [
      {
        type: "text",
        text: `Hello ${name}`,
      },
    ],
  })
);

registerWeather(server);