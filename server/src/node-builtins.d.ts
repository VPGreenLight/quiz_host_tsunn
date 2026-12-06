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
  subarray(begin?: number, end?: number): Buffer;
  equals(otherBuffer: Uint8Array): boolean;
}

declare var Buffer: BufferConstructor;

declare function setImmediate(
  callback: (...args: unknown[]) => void,
  ...args: unknown[]
): unknown;

declare var process: {
  env: Record<string, string | undefined>;
  platform: string;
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
    columns?: () => Array<{
      name: string;
      column: string | null;
      table: string | null;
      type: string | null;
    }>;
  }

  export class DatabaseSync {
    constructor(location: string);
    exec(sql: string): void;
    prepare(sql: string): StatementSync;
    function(
      name: string,
      optionsOrFn: Record<string, unknown> | ((...args: unknown[]) => unknown),
      fn?: (...args: unknown[]) => unknown
    ): void;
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
    size: number;
    isDirectory(): boolean;
    isFile(): boolean;
  }

  export interface WriteStream {
    on(event: 'error', listener: (err: Error) => void): this;
    on(event: 'finish', listener: () => void): this;
    on(event: string, listener: (...args: unknown[]) => void): this;
    destroy(): void;
    end(): void;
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
    data: string | Uint8Array,
    encoding?: 'utf8'
  ): void;
  export function unlinkSync(p: string): void;
  export function statSync(p: string): Stats;
  export function createReadStream(
    p: string,
    options?: { start?: number; end?: number }
  ): {
    pipe(dest: unknown): unknown;
  };
  export function createWriteStream(p: string): WriteStream;
  export function mkdtempSync(prefix: string): string;
  export function rmSync(
    p: string,
    options?: { recursive?: boolean; force?: boolean }
  ): void;

  export const promises: {
    readFile(p: string): Promise<Buffer>;
  };

  const fsDefault: {
    existsSync: typeof existsSync;
    mkdirSync: typeof mkdirSync;
    readdirSync: typeof readdirSync;
    readFileSync: typeof readFileSync;
    writeFileSync: typeof writeFileSync;
    unlinkSync: typeof unlinkSync;
    statSync: typeof statSync;
    createReadStream: typeof createReadStream;
    createWriteStream: typeof createWriteStream;
    mkdtempSync: typeof mkdtempSync;
    rmSync: typeof rmSync;
    promises: typeof promises;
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
    socket?: {
      remoteAddress?: string;
    };
    on(event: 'data', listener: (chunk: Buffer) => void): this;
    on(event: 'error', listener: (err: Error) => void): this;
    on(event: 'aborted', listener: () => void): this;
    on(event: string, listener: (...args: unknown[]) => void): this;
    pipe<T>(dest: T): T;
    destroy(error?: Error): this;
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
    closeAllConnections?: () => void;
    closeIdleConnections?: () => void;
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

declare module 'node:child_process' {
  export interface SpawnSyncOptions {
    encoding?: 'utf8' | 'utf-8';
    timeout?: number;
    windowsHide?: boolean;
    input?: string;
    stdio?: string | readonly unknown[];
  }

  export interface SpawnSyncResult {
    status: number | null;
    stdout: string;
    stderr: string;
    error?: Error;
    signal?: string | null;
  }

  export interface SpawnOptions {
    windowsHide?: boolean;
    stdio?: string | readonly unknown[];
  }

  export interface ChildProcessStream {
    on(event: 'data', listener: (chunk: Buffer) => void): this;
    on(event: string, listener: (...args: unknown[]) => void): this;
  }

  export interface ChildProcess {
    stdout?: ChildProcessStream | null;
    stderr?: ChildProcessStream | null;
    on(event: 'error', listener: (err: Error) => void): this;
    on(event: 'close', listener: (code: number | null) => void): this;
    on(event: string, listener: (...args: unknown[]) => void): this;
  }

  export function spawn(
    command: string,
    args?: readonly string[],
    options?: SpawnOptions
  ): ChildProcess;

  export function spawnSync(
    command: string,
    args?: readonly string[],
    options?: SpawnSyncOptions
  ): SpawnSyncResult;
}
