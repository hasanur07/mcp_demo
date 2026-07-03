// lib/tools/weather.ts

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp";
import { z } from "zod";

export function registerWeather(server: McpServer) {
  server.registerTool(
    "weather",
    {
      description: "Get weather",
      inputSchema: {
        city: z.string(),
      },
    },
    async ({ city }) => ({
      content: [
        {
          type: "text",
          text: `Weather in ${city} is sunny.`,
        },
      ],
    })
  );
}