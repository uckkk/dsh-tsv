import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "TSV 转换";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "tsv_to_json",
    description: "把 TSV（制表符分隔）文本转为对象数组。",
    parameters: {"text":{"type":"string","required":true,"description":"TSV 文本"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const lines = String(a.text).trim().split(/\n/); if (!lines.length) return { output: [] }; const head = lines[0].split("\t"); return { output: lines.slice(1).map((l) => { const v = l.split("\t"); const o = {}; head.forEach((k, i) => { o[k] = v[i] ?? ""; }); return o; }) }; })(args),
  }));
}

export { apply, inject, name };
