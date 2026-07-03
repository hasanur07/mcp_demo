import { NextRequest } from "next/server";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp";
import { server } from "@/lib/mcp";

export async function POST(req: NextRequest) {
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: crypto.randomUUID,
  });

  await server.connect(transport);

  return transport.handleRequest(req);
}