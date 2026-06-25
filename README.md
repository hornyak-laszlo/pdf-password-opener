# pdf-password-opener

A small Bun/TypeScript CLI utility that attempts to decrypt a password-protected PDF using [`qpdf`](https://github.com/qpdf/qpdf).

## Requirements

- [Bun](https://bun.sh/)
- [qpdf](https://qpdf.sourceforge.io/) installed and available on your `PATH`

## Usage

Set the input/output paths via environment variables and run:

```bash
INPUT_FILE_PATH="locked.pdf" OUTPUT_FILE_PATH="unlocked.pdf" bun run index.ts
```

## How it works

`index.ts` iterates over a list of candidate passwords and tries to decrypt the input PDF with `qpdf`:

```bash
qpdf --password=<password> --decrypt <input> <output>
```

If a password succeeds, the decrypted PDF is written to `OUTPUT_FILE_PATH` and the matching password is printed to the console.

## Configuration

Edit the `passwords` array in `index.ts` to supply the candidate passwords:

```typescript
const passwords: string[] = ["password1", "password2", "123456"];
```

## Scripts

- `bun run start` — run the tool

## License

MIT
