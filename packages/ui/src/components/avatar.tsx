import { cn } from "@rinci/utils";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { mergeRefs } from "./_refs.js";

const avatarVariants = cva(
  "relative flex shrink-0 overflow-hidden rounded-full",
  {
    variants: {
      size: {
        sm: "h-6 w-6 text-[10px]",
        default: "h-9 w-9 text-sm",
        lg: "h-12 w-12 text-base",
        xl: "h-16 w-16 text-xl",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

interface AvatarProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatarVariants> {}

interface AvatarCtxValue {
  hasImage: boolean;
  setHasImage: (hasImage: boolean) => void;
}

const AvatarCtx = React.createContext<AvatarCtxValue | null>(null);

const AvatarRoot = React.forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, size, ...props }, ref) => {
    const [hasImage, setHasImage] = React.useState(false);
    const ctx = React.useMemo(() => ({ hasImage, setHasImage }), [hasImage]);
    return (
      <AvatarCtx.Provider value={ctx}>
        <span
          ref={ref}
          className={cn(avatarVariants({ size }), className)}
          {...props}
        />
      </AvatarCtx.Provider>
    );
  },
);
AvatarRoot.displayName = "Avatar";

const AvatarImage = React.forwardRef<
  HTMLImageElement,
  React.ImgHTMLAttributes<HTMLImageElement>
>(({ className, onError, ...props }, ref) => {
  const setHasImage = React.useContext(AvatarCtx)?.setHasImage;
  const imageRef = React.useRef<HTMLImageElement>(null);
  const mergedRef = React.useMemo(() => mergeRefs(ref, imageRef), [ref]);
  const [failedSource, setFailedSource] = React.useState<string>();
  const source = props.src || props.srcSet;
  const isShown = Boolean(source) && source !== failedSource;

  React.useEffect(() => {
    if (!isShown) return;
    setHasImage?.(true);
    return () => setHasImage?.(false);
  }, [isShown, setHasImage]);

  React.useEffect(() => {
    const image = imageRef.current;
    // An error before hydration fires no event. An SVG without a size also
    // reports a width of 0, so decoding has the last word.
    if (image?.complete && image.naturalWidth === 0)
      image.decode().catch(() => setFailedSource(source));
  }, [source]);

  if (!isShown) return null;
  return (
    <img
      ref={mergedRef}
      className={cn("aspect-square h-full w-full object-cover", className)}
      onError={(event) => {
        onError?.(event);
        setFailedSource(source);
      }}
      {...props}
    />
  );
});
AvatarImage.displayName = "Avatar.Image";

const AvatarFallback = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => {
  if (React.useContext(AvatarCtx)?.hasImage) return null;
  return (
    <span
      ref={ref}
      className={cn(
        "flex h-full w-full items-center justify-center rounded-full bg-muted font-medium text-muted-foreground select-none",
        className,
      )}
      {...props}
    />
  );
});
AvatarFallback.displayName = "Avatar.Fallback";

const Avatar = Object.assign(AvatarRoot, {
  Image: AvatarImage,
  Fallback: AvatarFallback,
});

export type { AvatarProps };
export { Avatar, avatarVariants };
