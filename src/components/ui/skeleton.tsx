import { cn } from "cn"

/*
 * RETHEMED to the HeroUI v2 visual language. See docs/guidelines.md#theme.
 *
 * HeroUI's skeleton is a content3 block with no radius of its own, so callers set the
 * shape, as they do in HeroUI. Its highlight sweeps across it on a loop. The sweep here is a 200%-wide gradient whose background-position runs across the block
 * on the `tw-shimmer` keyframe that shadcn.css already defines, so no keyframe is added.
 *
 * The loop length is `--motion-shimmer`, falling back to HeroUI's 2s. That variable is
 * not in globals.css yet; see the note in the PR.
 *
 * Reduced motion removes the sweep rather than freezing it. A frozen highlight sits at
 * an arbitrary point on the block and reads as a stray shape, so the block stays a plain
 * content3 surface instead.
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "relative overflow-hidden bg-content3 dark:bg-content2",
        "before:absolute before:inset-0 before:content-['']",
        "before:bg-[linear-gradient(90deg,transparent_25%,var(--content4)_50%,transparent_75%)] before:bg-[length:200%_100%]",
        "before:animate-[tw-shimmer_var(--motion-shimmer,2s)_linear_infinite]",
        "motion-reduce:before:hidden",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
