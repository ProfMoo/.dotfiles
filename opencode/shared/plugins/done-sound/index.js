import { execFile } from "node:child_process";
import { Plugin } from "@opencode/plugin";

// Play a built-in macOS sound when a session finishes.
export default Plugin.define({
  id: "done-sound",
  setup(ctx) {
    const controller = new AbortController();

    void (async () => {
      try {
        for await (const event of ctx.event.subscribe({ signal: controller.signal })) {
          if (event.type !== "session.idle" || process.platform !== "darwin") continue;
          execFile("afplay", ["/System/Library/Sounds/Glass.aiff"], {
            signal: controller.signal,
          }, (error) => {
            if (error && !controller.signal.aborted) console.error("done-sound:", error.message);
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) console.error("done-sound:", error);
      }
    })();

    return () => controller.abort();
  },
});
