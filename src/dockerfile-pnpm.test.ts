import fs from 'node:fs'
import path from 'node:path'

/**
 * カレントディレクトリ（リポジトリルートで jest を実行する前提）からの相対パスでファイルを読み込む。
 * @param name - ファイル名
 * @returns ファイルの内容
 */
function readRoot(name: string): string {
  return fs.readFileSync(path.resolve(name), 'utf8')
}

describe('pnpm の版の一致', () => {
  it('Dockerfile の pnpm イメージの版が packageManager と一致する', () => {
    const packageManager = /^pnpm@([\d.]+)/.exec(
      (JSON.parse(readRoot('package.json')) as { packageManager: string })
        .packageManager
    )?.[1]
    const dockerfileVersion =
      /^FROM ghcr\.io\/pnpm\/pnpm:([\d.]+)-alpine\b/m.exec(
        readRoot('Dockerfile')
      )?.[1]

    expect(packageManager).toBeDefined()
    expect(dockerfileVersion).toBe(packageManager)
  })
})
