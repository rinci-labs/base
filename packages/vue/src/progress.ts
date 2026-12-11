import { Progress as ArkProgress } from "@ark-ui/vue";
import { progressRange, progressRoot, progressTrack } from "@rinci-labs/styles";
import { type DefineSetupFnComponent, defineComponent } from "vue";
import { part, type PropsOf, withClass } from "./_shared.js";

export type ProgressProps = PropsOf<typeof ArkProgress.Root>;

export const Progress: DefineSetupFnComponent<ProgressProps> =
  defineComponent<ProgressProps>(
    (_props, { attrs, slots }) =>
      () =>
        part(ArkProgress.Root, withClass(attrs, progressRoot), {
          default: () => [
            slots.default?.(),
            part(
              ArkProgress.Track,
              { class: progressTrack },
              {
                default: () =>
                  part(ArkProgress.Range, { class: progressRange }),
              },
            ),
          ],
        }),
    { name: "Progress", inheritAttrs: false },
  );
