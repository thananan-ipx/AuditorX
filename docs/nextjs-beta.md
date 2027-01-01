# AuditorX Next.js v0.3.0-beta.2 by I Progress X

**Public beta for Codex and Claude Code** · [Stable release](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.2.0) · [Feedback](https://github.com/thananan-ipx/AuditorX/issues/new/choose)

## What changed since beta 1

- Every answer should name the profile, its revision and the rule IDs it used. Review puts an ID on each finding.
- Performance calls each cause a hypothesis until you have timings.
- All six skills can use project standards from `auditorx-pro` when you ask for them. That server is a private pilot and is not included. Without it the skills use the bundled rules.

**รุ่นนี้เปลี่ยนอะไร** ทุกคำตอบควรระบุชุดกฎ รุ่น และรหัสกฎที่ใช้ ส่วน Performance จะเรียกสาเหตุว่าสมมติฐานจนกว่าจะมีผลวัดเวลา ข้อความเกี่ยวกับ `auditorx-pro` ใช้กับระบบทดลองที่ยังไม่เปิดให้ใช้ทั่วไป และไม่ได้มากับแพ็กเกจนี้

If beta 1 is installed from a local folder, use the two commands for your client to remove the plugin and its marketplace in that profile before adding beta 2.

```text
codex plugin remove auditorx-nextjs@auditorx
codex plugin marketplace remove auditorx
claude plugin uninstall auditorx-nextjs@auditorx
claude plugin marketplace remove auditorx
```

## Install the beta

Extract the entire ZIP into a permanent folder. Open a terminal in the folder containing this README and the hidden marketplace directories. Use a separate CLI profile if the stable marketplace named `auditorx` is already installed. Keep the folder in place while using this local marketplace.

แตกไฟล์ ZIP ทั้งหมดไว้ในโฟลเดอร์ถาวร เปิดเทอร์มินัลในโฟลเดอร์เดียวกับ README นี้ หากเคยติดตั้ง Stable แล้ว ให้ใช้โปรไฟล์แยกสำหรับ Beta เลือกคำสั่งตาม CLI แล้วเปิดเซสชันใหม่ในโปรเจกต์ Next.js

### Codex

```sh
codex plugin marketplace add .
codex plugin add auditorx-nextjs@auditorx
```

### Claude Code

```powershell
claude plugin marketplace add (Get-Location).Path
claude plugin install auditorx-nextjs@auditorx
claude plugin details auditorx-nextjs@auditorx
```

In a POSIX shell replace `(Get-Location).Path` with `"$PWD"`. Start a new session in a Next.js App Router project.

## Try a skill

For Codex use the prompts below. For Claude Code replace the leading `$` with `/`. หาก AI เลือก Skill ไม่ตรงงาน ให้ระบุชื่อโดยตรงตามตัวอย่าง

```text
$auditorx-nextjs:auditorx-nextjs-build Plan a searchable order list. Leave files unchanged.
$auditorx-nextjs:auditorx-nextjs-review Review the staged diff. Give the location, impact, fix and test.
$auditorx-nextjs:auditorx-nextjs-architecture Compare server and client ownership of order data. Design only.
$auditorx-nextjs:auditorx-nextjs-testing เสนอ Playwright test ที่จับบั๊กการสลับหมวดระหว่างโหลด ห้ามแก้ไฟล์
$auditorx-nextjs:auditorx-nextjs-performance Design a measurement plan for slow filtering. Do not edit.
$auditorx-nextjs:auditorx-nextjs-refactor วางแผนแยกฟังก์ชันกรองรายการโดยคงผลลัพธ์และลำดับเดิม ห้ามแก้ไฟล์
```

All six skills include public profile 1.0.0. No AuditorX account or MCP service is required. AI providers process shared context. Keep secrets out of prompts, inspect changes and run local checks. External scans require explicit file scope and appropriate server permissions.

## Known limits

AI output varies between runs. In three Codex runs of one Performance task, one treated request order as proof of the cause. Measure before you optimize. The full 50-task matrix was not repeated for beta 2. See the [beta 2 checks](https://github.com/thananan-ipx/AuditorX/blob/v0.3.0-beta.2/benchmarks/orders/beta-0.3.0-beta.2.md).

## Roll back

Remove the beta with `codex plugin remove auditorx-nextjs@auditorx` or `claude plugin uninstall auditorx-nextjs@auditorx`. Switch back to the stable profile and restart your client. Report the client, selected skill, expected result and a synthetic example only.
