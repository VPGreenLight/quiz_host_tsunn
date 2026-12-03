interface BufferConstructor {
  from(
    data: string | Uint8Array | ArrayLike<number> | ArrayBufferLike,
    encoding?: string
  ): Buffer;
  concat(list: ReadonlyArray<Uint8Array>): Buffer;
  isBuffer(obj: unknown): obj is Buffer;
}

interface Buffer extends Uint8Array {
  toString(encoding?: string): string;
}

declare var Buffer: BufferConstructor;

declare var process: {
  env: Record<string, string | undefined>;
  exitCode?: number;
  exit(code?: number): never;
  on(event: string, listener: (...args: unknown[]) => void): unknown;
};

declare module 'node:sqlite' {
  export interface StatementResult {
    changes: number | bigint;
    lastInsertRowid: number | bigint;
  }

  export interface StatementSync {
    get(...params: unknown[]): unknown;
    all(...params: unknown[]): unknown[];
    run(...params: unknown[]): StatementResult;
  }

  export class DatabaseSync {
    constructor(location: string);
    exec(sql: string): void;
    prepare(sql: string): StatementSync;
    close(): void;
  }
}

declare module 'node:fs' {
  export interface Dirent {
    name: string;
    isDirectory(): boolean;
    isFile(): boolean;
  }

  export interface Stats {
    isDirectory(): boolean;
    isFile(): boolean;
  }

  export function existsSync(p: string): boolean;
  export function mkdirSync(
    p: string,
    options?: { recursive?: boolean }
  ): string | undefined;
  export function readdirSync(p: string): string[];
  export function readdirSync(
    p: string,
    options: { withFileTypes: true }
  ): Dirent[];
  export function readFileSync(p: string, encoding: 'utf8'): string;
  export function writeFileSync(
    p: string,
    data: string,
    encoding?: 'utf8'
  ): void;
  export function statSync(p: string): Stats;
  export function createReadStream(p: string): {
    pipe(dest: unknown): unknown;
  };
  export function mkdtempSync(prefix: string): string;
  export function rmSync(
    p: string,
    options?: { recursive?: boolean; force?: boolean }
  ): void;

  const fsDefault: {
    existsSync: typeof existsSync;
    mkdirSync: typeof mkdirSync;
    readdirSync: typeof readdirSync;
    readFileSync: typeof readFileSync;
    writeFileSync: typeof writeFileSync;
    statSync: typeof statSync;
    createReadStream: typeof createReadStream;
    mkdtempSync: typeof mkdtempSync;
    rmSync: typeof rmSync;
  };
  export default fsDefault;
}

declare module 'node:path' {
  export function resolve(...paths: string[]): string;
  export function join(...paths: string[]): string;
  export function dirname(p: string): string;
  export function basename(p: string, suffix?: string): string;
  export function extname(p: string): string;
  export function normalize(p: string): string;
  export function relative(from: string, to: string): string;

  const pathDefault: {
    resolve: typeof resolve;
    join: typeof join;
    dirname: typeof dirname;
    basename: typeof basename;
    extname: typeof extname;
    normalize: typeof normalize;
    relative: typeof relative;
  };
  export default pathDefault;
}

declare module 'node:os' {
  export function tmpdir(): string;

  const osDefault: {
    tmpdir: typeof tmpdir;
  };
  export default osDefault;
}

declare module 'node:url' {
  export function fileURLToPath(url: string | URL): string;
}

declare module 'node:crypto' {
  export interface Hash {
    update(data: string, encoding?: 'utf8'): Hash;
    digest(encoding: 'hex' | 'base64url'): string;
  }

  export function randomBytes(size: number): Buffer;
  export function randomUUID(): string;
  export function scryptSync(
    password: string,
    salt: string,
    keylen: number
  ): Buffer;
  export function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean;
  export function createHmac(algorithm: string, key: string): Hash;
  export function createHash(algorithm: string): Hash;

  const cryptoDefault: {
    randomBytes: typeof randomBytes;
    randomUUID: typeof randomUUID;
    scryptSync: typeof scryptSync;
    timingSafeEqual: typeof timingSafeEqual;
    createHmac: typeof createHmac;
    createHash: typeof createHash;
  };
  export default cryptoDefault;
}

declare module 'node:http' {
  interface HttpIncomingMessage extends AsyncIterable<Uint8Array | string> {
    method?: string;
    url?: string;
    headers: Record<string, string | string[] | undefined>;
  }

  interface HttpServerResponse {
    statusCode: number;
    setHeader(name: string, value: string | number | readonly string[]): void;
    end(chunk?: string | Uint8Array): void;
  }

  interface HttpAddressInfo {
    address: string;
    family: string;
    port: number;
  }

  interface HttpServer {
    listen(port?: number, host?: string, listeningListener?: () => void): this;
    address(): HttpAddressInfo | string | null;
    close(cb?: (err?: Error) => void): this;
  }

  export type IncomingMessage = HttpIncomingMessage;
  export type ServerResponse = HttpServerResponse;
  export type AddressInfo = HttpAddressInfo;
  export type Server = HttpServer;

  export function createServer(
    requestListener: (
      req: HttpIncomingMessage,
      res: HttpServerResponse
    ) => void | Promise<void>
  ): HttpServer;

  namespace httpDefault {
    export type IncomingMessage = HttpIncomingMessage;
    export type ServerResponse = HttpServerResponse;
    export type AddressInfo = HttpAddressInfo;
    export type Server = HttpServer;
  }

  const httpDefault: {
    createServer: typeof createServer;
  };
  export default httpDefault;
}

declare module 'node:assert/strict' {
  export interface AssertStrict {
    equal<T>(
      actual: unknown,
      expected: T,
      message?: string
    ): asserts actual is T;
    deepEqual(actual: unknown, expected: unknown, message?: string): void;
    ok(value: unknown, message?: string): asserts value;
    match(value: string, regexp: RegExp, message?: string): void;
    doesNotMatch(value: string, regexp: RegExp, message?: string): void;
  }

  const assertDefault: AssertStrict;
  export default assertDefault;
}

declare module 'node:test' {
  export function test(
    name: string,
    fn: () => void | Promise<void>
  ): void;
  export default test;
}

declare module 'node:vm' {
  export class Script {
    constructor(code: string, options?: string | Record<string, unknown>);
    runInNewContext(
      contextObject?: Record<string, unknown>,
      options?: Record<string, unknown>
    ): unknown;
  }

  export function runInNewContext(
    code: string,
    contextObject?: Record<string, unknown>,
    options?: string | Record<string, unknown>
  ): unknown;

  const vmDefault: {
    Script: typeof Script;
    runInNewContext: typeof runInNewContext;
  };
  export default vmDefault;
}
