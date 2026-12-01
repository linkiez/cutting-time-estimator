/**
 * Unit of the DXF coordinates: `file` follows the `$INSUNITS` header (unitless counts as mm),
 * `mm` and `in` override it for drawings saved with a wrong header (e.g. drawn in mm on an
 * imperial template, which declares inches).
 */
export type DxfDrawingUnit = 'file' | 'mm' | 'in';
