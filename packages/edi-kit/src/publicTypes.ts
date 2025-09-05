export type EdiTransactionSetCode = "850" | "856" | "810";

export type EdiParsedDate =
  | { readonly kind: "date_only"; readonly isoDate: string }
  | { readonly kind: "utc_instant"; readonly isoTimestamp: string; readonly sourceZone: string };

export interface EdiValidationWarning {
  readonly code: string;
  readonly message: string;
  readonly segmentIndex: number;
  readonly segmentTag?: string;
}

export interface EdiParseResult<TDocument> {
  readonly transactionSet: EdiTransactionSetCode;
  readonly document: TDocument;
  readonly warnings: readonly EdiValidationWarning[];
}

export function makeDateOnly(isoDate: string): EdiParsedDate {
  return { kind: "date_only", isoDate };
}

export function makeUtcInstant(isoTimestamp: string, sourceZone: string): EdiParsedDate {
  return { kind: "utc_instant", isoTimestamp, sourceZone };
}

export function makeParseResult<TDocument>(
  transactionSet: EdiTransactionSetCode,
  document: TDocument,
  warnings: readonly EdiValidationWarning[] = [],
): EdiParseResult<TDocument> {
  return { transactionSet, document, warnings };
}
