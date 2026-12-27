import type { VisualSpec } from "./types";
import { TimelineVisual } from "./TimelineVisual";
import { ProcessVisual } from "./ProcessVisual";
import { ComparisonVisual } from "./ComparisonVisual";
import { CauseEffectVisual } from "./CauseEffectVisual";
import { AstronomyVisual } from "./AstronomyVisual";
import { GeographyVisual } from "./GeographyVisual";
import { LabelledDiagramVisual } from "./LabelledDiagramVisual";
import { ChartVisual } from "./ChartVisual";

export function VisualRenderer({
  spec,
  active,
  ariaLabel,
  onSelect,
}: {
  spec: VisualSpec;
  active: number;
  ariaLabel: string;
  onSelect?: (index: number) => void;
}) {
  switch (spec.kind) {
    case "timeline":
      return (
        <TimelineVisual
          spec={spec}
          active={active}
          ariaLabel={ariaLabel}
          onSelect={onSelect}
        />
      );
    case "process":
      return (
        <ProcessVisual
          spec={spec}
          active={active}
          ariaLabel={ariaLabel}
          onSelect={onSelect}
        />
      );
    case "comparison":
      return (
        <ComparisonVisual spec={spec} active={active} ariaLabel={ariaLabel} />
      );
    case "cause-effect":
      return (
        <CauseEffectVisual spec={spec} active={active} ariaLabel={ariaLabel} />
      );
    case "astronomy":
      return (
        <AstronomyVisual spec={spec} active={active} ariaLabel={ariaLabel} />
      );
    case "geography":
      return (
        <GeographyVisual spec={spec} active={active} ariaLabel={ariaLabel} />
      );
    case "labelled-diagram":
      return (
        <LabelledDiagramVisual
          spec={spec}
          active={active}
          ariaLabel={ariaLabel}
          onSelect={onSelect}
        />
      );
    case "chart":
      return <ChartVisual spec={spec} active={active} ariaLabel={ariaLabel} />;
  }
}
