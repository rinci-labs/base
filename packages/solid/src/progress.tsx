import {
  Progress as ArkProgress,
  type ProgressRootProps as ArkProgressRootProps,
} from "@ark-ui/solid/progress";
import {
  cn,
  progressLabel,
  progressRange,
  progressRoot,
  progressTrack,
} from "@rinci-labs/styles";
import { type JSX, splitProps } from "solid-js";
import { WhenContent } from "./slot.js";

export interface ProgressProps extends ArkProgressRootProps {}

export function Progress(props: ProgressProps): JSX.Element {
  const [local, others] = splitProps(props, ["class", "children"]);
  return (
    <ArkProgress.Root {...others} class={cn(progressRoot, local.class)}>
      <WhenContent content={local.children}>
        {(content) => (
          <ArkProgress.Label class={progressLabel}>
            {content()}
          </ArkProgress.Label>
        )}
      </WhenContent>
      <ArkProgress.Track class={progressTrack}>
        <ArkProgress.Range class={progressRange} />
      </ArkProgress.Track>
    </ArkProgress.Root>
  );
}
