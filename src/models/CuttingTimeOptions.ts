import type { MachineProfileId } from '../technology/profiles/MachineProfileId';
import type { DxfDrawingUnit } from './DxfDrawingUnit';

/** Process parameters with lengths in mm, feeds in mm/min and durations in seconds. */
export interface CuttingTimeOptions {
  /** Defaults to Glory Star; Talvi requires explicit unverified process/motion parameters. */
  machineProfile?: MachineProfileId;
  materialThickness: number;
  kerf?: number;
  leadIn?: number;
  leadOut?: number;
  piercingType?: 'normal' | 'flying';
  optimize?: boolean;
  /** Geometric scale only; never use this to fit measured cycle times. */
  scaleFactor?: number;
  /** Unit of the DXF coordinates; defaults to `file` (the `$INSUNITS` header). */
  drawingUnit?: DxfDrawingUnit;
  cuttingSpeed?: number;
  /** Full piercing cycle per contour, including all active stages. */
  pierceTime?: number;
  rapidSpeed?: number;
  /** Acceleration in mm/s²; omission uses only the selected machine's reference overhead. */
  accelerationMmPerSec2?: number;
  /** One setup per job; zero excludes setup from the cycle. */
  setupTimeSec?: number;
}
