export interface TableRecord {
  [column: string]: string | number | boolean | null
}

export interface GenerateMeta {
  story: string
  seed: number | null
  elapsed_seconds: number
  row_counts: { [table: string]: number }
  schema_summary: string
}

export interface GenerateResult {
  tables: { [tableName: string]: TableRecord[] }
  meta: GenerateMeta
}

export interface ParseTable {
  name: string
  row_count: number
  columns: string[]
}

export interface ParseResult {
  name: string
  domain: string | null
  tables: ParseTable[]
  relationships: string[]
  summary: string
}

export interface GenerateOptions {
  rows?: number
  seed?: number | null
  baseUrl?: string
}

export interface ParseOptions {
  rows?: number
  baseUrl?: string
}

export function generate(story: string, opts?: GenerateOptions): Promise<GenerateResult>
export function parse(story: string, opts?: ParseOptions): Promise<ParseResult>
export function isHealthy(baseUrl?: string): Promise<boolean>
