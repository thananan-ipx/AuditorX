# AuditorX by I Progress X · Next.js v0.3.0 Public Beta

**[Download launch kit · ชุดโปรโมต ZIP](https://github.com/thananan-ipx/AuditorX/raw/refs/heads/main/docs/media/AuditorX-Launch.zip)** · [ติดตั้งปลั๊กอิน Beta](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.3.0-beta.2) · [Feedback](https://github.com/thananan-ipx/AuditorX/issues/new/choose)

ใช้ภาพรวม 1200 × 630 px สำหรับโพสต์เดี่ยว หรือเลือกภาพสี่เหลี่ยม 1080 × 1080 px ตามลำดับ 01–06 สำหรับโพสต์แบบเลื่อนดู ใช้ลิงก์ Release ในโพสต์เพื่อให้ผู้ทดลองได้ครบทั้ง 6 Skills

[![AuditorX v0.3.0 Public Beta สำหรับ Codex และ Claude Code มี Architecture, Build, Review, Testing, Performance และ Refactor](media/auditorx-th.png)](media/auditorx-th.png)

[English cover](media/auditorx-en.png) · [IPX banner](media/auditorx-banner.png) · [Thai review clip](media/AuditorX-Nextjs.webm)

| # | Skill | ภาพภาษาไทย | English slide |
| --- | --- | --- | --- |
| 1 | **Architecture** | [วางโครงสร้างข้อมูล](media/six/th-01-architecture.png) | [Design the data flow](media/six/en-01-architecture.png) |
| 2 | **Build** | [สร้างตัวเลือกหมวดสินค้า](media/six/th-02-build.png) | [Build a category picker](media/six/en-02-build.png) |
| 3 | **Review** | [จับบั๊กจากข้อมูลที่มาช้า](media/six/th-03-review.png) | [Catch a late response](media/six/en-03-review.png) |
| 4 | **Testing** | [เขียนเทสต์จับบั๊กเดิม](media/six/th-04-testing.png) | [Make the bug reproducible](media/six/en-04-testing.png) |
| 5 | **Performance** | [วัดเวลาที่ผู้ใช้รอ](media/six/th-05-performance.png) | [Measure the delay](media/six/en-05-performance.png) |
| 6 | **Refactor** | [แยกโค้ดเป็น hook](media/six/th-06-refactor.png) | [Extract a reusable hook](media/six/en-06-refactor.png) |

## Facebook · ภาษาไทย

เลือก Games แต่เห็นหนังสือ ทั้งที่ API ตอบสำเร็จทั้งสองครั้ง เคยเจอไหมครับ?

ถ้าคำตอบของ Books มาช้ากว่า มันอาจทับรายการ Games ที่เพิ่งแสดงไป ทีม I Progress X ชวนลองใช้ปัญหานี้กับ **AuditorX v0.3.0 Public Beta** บน Next.js App Router

- **Architecture** แยกว่าข้อมูลสินค้าใดควรอยู่บนเซิร์ฟเวอร์ และส่วนใดต้องเก็บในเบราว์เซอร์
- **Build** สร้างตัวเลือกหมวดสินค้า พร้อมสถานะกำลังโหลด ไม่พบข้อมูล และลองใหม่
- **Review** ตรวจ diff ว่าคำตอบจาก Books ที่มาช้าจะทับรายการ Games ได้ตรงไหน
- **Testing** เขียน Playwright ให้ Games ตอบก่อน Books แล้วตรวจว่าหน้าจอยังแสดงเกม
- **Performance** วัดเวลาตั้งแต่เลือกหมวดจนเห็นสินค้า เทียบครั้งแรกกับการเปิดซ้ำ
- **Refactor** แยกการโหลดสินค้าเป็น hook โดยคงการยกเลิกคำขอ การลองใหม่ และการแจ้งข้อผิดพลาด

ใช้กับ Codex หรือ Claude Code ได้เลย ไม่ต้องสมัคร AuditorX หรือเปิด MCP เพิ่ม ดาวน์โหลด ZIP รุ่น Beta แล้วทำตาม README ในโฟลเดอร์ที่แตกไฟล์

https://github.com/thananan-ipx/AuditorX/releases/tag/v0.3.0-beta.2

ลองแล้วอยากรู้ว่า AI เลือก Skill ได้ตรงงานไหม มีจุดไหนที่ควรปรับบ้าง ฝากตัวอย่างจำลองไว้ที่ https://github.com/thananan-ipx/AuditorX/issues/new/choose โดยไม่ใส่ข้อมูลลูกค้าหรือโค้ดภายในนะครับ

#AuditorX #IProgressX #Nextjs #Codex #ClaudeCode

## LinkedIn · English

A shopper clicks Games. A moment later, the page shows books. Both requests succeeded. The old one finished last.

At I Progress X, we used this example to show how six skills in **AuditorX v0.3.0 Public Beta** can help a Next.js team work through the same feature.

- **Architecture** — Decide which catalog data belongs on the server and which interactions need client state.
- **Build** — Implement category switching with loading, empty and retry states.
- **Review** — Review a diff for a late Books response that could replace the Games list.
- **Testing** — Write a Playwright test that returns Games first, then Books, and checks that Games stays visible.
- **Performance** — Measure time from category selection to visible products. Compare cold and warm loads.
- **Refactor** — Extract the loading logic into a hook while preserving cancellation, retry and error handling.

Try the beta with Codex or Claude Code. Download the beta ZIP and follow the enclosed README. No AuditorX account or MCP setup is required.

https://github.com/thananan-ipx/AuditorX/releases/tag/v0.3.0-beta.2

Did the assistant pick the skill you expected? Share a synthetic example at https://github.com/thananan-ipx/AuditorX/issues/new/choose and leave out private code and customer data.

#AuditorX #Nextjs #SoftwareEngineering #IProgressX

## ข่าวสำหรับเว็บไซต์บริษัท

### I Progress X เปิดทดลอง AuditorX v0.3.0 พร้อม 6 Skills สำหรับ Next.js

ทีมพัฒนาที่ใช้ Codex และ Claude Code สามารถทดลอง **Architecture** เพื่อวางโครงสร้าง **Build** เพื่อพัฒนาฟีเจอร์ และ **Review** เพื่อตรวจโค้ดก่อนเปิด Pull Request รุ่นนี้ยังเพิ่ม **Testing** สำหรับเขียนเทสต์ **Performance** สำหรับวางแผนวัดความเร็ว และ **Refactor** สำหรับปรับโครงสร้างโดยคงพฤติกรรมเดิม

[ดาวน์โหลด Public Beta](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.3.0-beta.2) · [เว็บไซต์ AuditorX](https://iprogressx.co.th/th/auditorx)

## Prompts

ใช้ในโปรเจกต์ Next.js ที่มีหน้าสินค้า เลือกทีละคำสั่ง สำหรับ Review ให้ stage การเปลี่ยนแปลงก่อน ใช้ `$` ใน Codex หรือ `/` ใน Claude Code

Use `$` for Codex and `/` for Claude Code in either language. Use one prompt at a time in a Next.js catalog project. Stage your diff before Review. The examples below request a plan or proposal without edits.

### Architecture

```text
$auditorx-nextjs:auditorx-nextjs-architecture เปรียบเทียบการโหลดสินค้าที่ server กับ client ระบุเจ้าของ state และข้อแลกเปลี่ยน ขอแค่แผน
/auditorx-nextjs:auditorx-nextjs-architecture Compare server and client ownership of catalog state. Give a design only.
```

### Build

```text
$auditorx-nextjs:auditorx-nextjs-build วางแผนเพิ่มตัวเลือกหมวดสินค้า รองรับโหลดช้า ไม่มีผลลัพธ์ และลองใหม่ ห้ามแก้ไฟล์
/auditorx-nextjs:auditorx-nextjs-build Plan a category picker with loading, empty and retry states. Leave files unchanged.
```

### Review

```text
$auditorx-nextjs:auditorx-nextjs-review รีวิว staged diff ระบุบรรทัดที่เสี่ยงเมื่อเปลี่ยนหมวดเร็ว ๆ ผลกระทบ วิธีแก้ และเทสต์ ห้ามแก้ไฟล์
/auditorx-nextjs:auditorx-nextjs-review Review the staged diff for stale category results. Give file, line, impact, fix and test. Leave files unchanged.
```

### Testing

```text
$auditorx-nextjs:auditorx-nextjs-testing เสนอ Playwright test ที่ให้ Books ตอบหลัง Games แล้วตรวจว่าหน้าจอยังแสดงเกม ห้ามแก้ไฟล์
/auditorx-nextjs:auditorx-nextjs-testing Propose a Playwright test that returns Games before Books and verifies that games stay visible. Leave files unchanged.
```

### Performance

```text
$auditorx-nextjs:auditorx-nextjs-performance วางแผนวัดเวลาตั้งแต่เลือกหมวดจนเห็นสินค้า เทียบครั้งแรกกับเปิดซ้ำ ห้ามแก้ไฟล์
/auditorx-nextjs:auditorx-nextjs-performance Plan a cold and warm comparison from category selection to visible products. Leave files unchanged.
```

### Refactor

```text
$auditorx-nextjs:auditorx-nextjs-refactor เสนอวิธีแยกการโหลดสินค้าเป็น hook โดยคงการยกเลิกคำขอและลองใหม่ ห้ามแก้ไฟล์
/auditorx-nextjs:auditorx-nextjs-refactor Propose extracting a catalog hook while preserving cancellation and retries. Leave files unchanged.
```

## เดโม 60 วินาที

- **0–10 วินาที** เปิด [เดโมไทย](nextjs-demo-th.html) หรือ [English demo](nextjs-demo-en.html) หลังแตก ZIP กดสลับหมวด บอกผู้ชมว่าเป็นภาพจำลองในเครื่อง
- **10–25 วินาที** แสดงการ์ด Architecture และ Build อธิบายว่าใครเก็บหมวดที่เลือกและต้องแสดงอะไรตอนโหลด
- **25–40 วินาที** เปิด [ตัวอย่าง diff](https://github.com/thananan-ipx/AuditorX/blob/v0.3.0-beta.2/plugins/auditorx-nextjs/examples/catalog-picker.diff#L18) ชี้บรรทัด 13 ของไฟล์ใหม่ แล้วแสดงการ์ด Review และ Testing ให้เห็นว่าคำตอบเก่าทับข้อมูลใหม่ได้อย่างไรและจะเขียนเทสต์จับได้อย่างไร
- **40–55 วินาที** ใช้การ์ด Performance และ Refactor อธิบายวิธีวัดก่อนปรับ แล้วใช้เทสต์เดิมตรวจหลังแยก hook
- **55–60 วินาที** แสดง [หน้า Beta](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.3.0-beta.2) ชวนเลือกหนึ่ง Skill แล้วส่งข้อเสนอแนะ

## ขอบเขตผลทดสอบ · Claims

[รายงานการทดสอบ](https://github.com/thananan-ipx/AuditorX/blob/v0.3.0-beta.2/benchmarks/orders/beta-0.3.0-beta.2.md) ของ Beta 2 ใช้โจทย์จำลอง Skill ละหนึ่งข้อต่อ CLI บน Windows และพบ Performance บน Codex สรุปสาเหตุเกินหลักฐาน 1 ใน 3 ครั้ง ส่วน [โจทย์ 50 ข้อต่อ CLI](https://github.com/thananan-ipx/AuditorX/blob/v0.3.0-beta.2/benchmarks/orders/beta-0.3.0.md) เป็นผลของ Beta 1 และไม่ได้รันซ้ำ ห้ามอ้างเป็นผลของ Beta 2 ผลเหล่านี้ใช้รับประกันความแม่นยำหรือค่าใช้จ่ายในโปรเจกต์จริงไม่ได้

The Beta 2 report covers one synthetic task per skill on each client, on Windows. One of three Codex Performance runs overstated a cause. The 50-task results belong to Beta 1 and were not repeated, so do not present them as Beta 2 results. The clip and offline demos illustrate the review example. They do not show live model output. The default marketplace still installs Stable v0.2.0 with Build and Review.
