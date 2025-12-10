import { rest } from "msw";

export const handlers = [
  rest.get("/automations", (req, res, ctx) => {
    return res(
      ctx.json([
        { id: "send_email", label: "Send Email" },
        { id: "generate_doc", label: "Generate Document" }
      ])
    );
  }),

  rest.post("/simulate", async (req, res, ctx) => {
    return res(
      ctx.json({
        success: true,
        logs: ["Simulation started...", "Processing...", "Simulation finished!"]
      })
    );
  })
];
