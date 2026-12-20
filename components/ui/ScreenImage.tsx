import { getImageProps } from "next/image";
import { SCREEN_HEIGHT, SCREEN_WIDTH, screens, type ScreenName } from "@/lib/screens";
import { cn } from "@/lib/cn";

type ScreenImageProps = {
  screen: ScreenName;
  sizes: string;
  className?: string;
  eager?: boolean;
  decorative?: boolean;
};

export function ScreenImage({ screen, sizes, className, eager, decorative }: ScreenImageProps) {
  const common = {
    alt: decorative ? "" : screens[screen],
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    sizes,
    loading: eager ? ("eager" as const) : ("lazy" as const),
    fetchPriority: eager ? ("high" as const) : undefined,
  };
  const { props: lightProps } = getImageProps({ ...common, src: `/screens/${screen}-light.webp` });
  const { props: darkProps } = getImageProps({ ...common, src: `/screens/${screen}-dark.webp` });

  return (
    <>
      <img
        {...lightProps}
        alt={lightProps.alt}
        className={cn("absolute inset-0 block size-full object-cover dark:hidden", className)}
      />
      <img
        {...darkProps}
        alt={darkProps.alt}
        className={cn("absolute inset-0 hidden size-full object-cover dark:block", className)}
      />
    </>
  );
}
