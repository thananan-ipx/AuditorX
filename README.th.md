![AuditorX by I Progress X — Next.js skills for Codex and Claude Code](docs/media/auditorx-banner.png)

# AuditorX by I Progress X

[![Public Beta v0.3.0-beta.2](https://img.shields.io/badge/Public_Beta-v0.3.0--beta.2-7947FF)](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.3.0-beta.2)
[![Stable v0.2.0](https://img.shields.io/badge/stable-v0.2.0-255CFF)](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.2.0)
![Next.js App Router](https://img.shields.io/badge/Next.js-App_Router-071A3D)
[![Codex](https://img.shields.io/badge/AI-Codex-007A70)](#public-beta)
[![Claude Code](https://img.shields.io/badge/AI-Claude_Code-AB482B)](#public-beta)

[English](README.md) · **ภาษาไทย** · [เว็บไซต์ AuditorX](https://iprogressx.co.th/th/auditorx) · [ชุดโปรโมต](docs/launch.md)

**v0.3.0 Public Beta มี 6 Skills สำหรับ Next.js App Router** จาก [ไอ โปรเกรส เอ็กซ์](https://iprogressx.co.th/th) ใช้กับ Codex และ Claude Code ได้เลยโดยไม่ต้องสมัคร AuditorX หรือตั้งค่า MCP

**[ดาวน์โหลด Beta ZIP](https://github.com/thananan-ipx/AuditorX/releases/download/v0.3.0-beta.2/AuditorX-Nextjs-v0.3.0-beta.2.zip)** · [วิธีติดตั้ง Beta](#public-beta) · [Stable v0.2.0](#quick-start)

## เลือก Skill ให้ตรงกับงาน

สมมติว่าทีมกำลังทำหน้ารายการสินค้า ผู้ใช้เลือก Games แต่จู่ ๆ หนังสือจากหมวด Books กลับมาแทนที่ แต่ละ Skill ช่วยทีมได้ดังนี้

| Skill | ตัวอย่างงาน |
| --- | --- |
| **Architecture** | แยกว่าข้อมูลสินค้าใดควรอยู่บนเซิร์ฟเวอร์ และส่วนใดต้องเก็บในเบราว์เซอร์ |
| **Build** | สร้างตัวเลือกหมวดสินค้า พร้อมสถานะกำลังโหลด ไม่พบข้อมูล และลองใหม่ |
| **Review** | ตรวจ diff ว่าคำตอบจาก Books ที่มาช้าจะทับรายการ Games ได้ตรงไหน |
| **Testing** | เขียน Playwright ให้ Games ตอบก่อน Books แล้วตรวจว่าหน้าจอยังแสดงเกม |
| **Performance** | วัดเวลาตั้งแต่เลือกหมวดจนเห็นสินค้า เทียบครั้งแรกกับการเปิดซ้ำ |
| **Refactor** | แยกการโหลดสินค้าเป็น hook โดยคงการยกเลิกคำขอ การลองใหม่ และการแจ้งข้อผิดพลาด |

## Public Beta

1. [ดาวน์โหลด v0.3.0-beta.2](https://github.com/thananan-ipx/AuditorX/releases/download/v0.3.0-beta.2/AuditorX-Nextjs-v0.3.0-beta.2.zip) แล้วแตก ZIP ทั้งหมดไว้ในโฟลเดอร์ถาวร
2. เปิดเทอร์มินัลในโฟลเดอร์ที่มี README และโฟลเดอร์ซ่อน `.agents` กับ `.claude-plugin` หากมี marketplace ชื่อ `auditorx` อยู่แล้ว ให้ใช้โปรไฟล์แยกจาก Stable
3. เลือกคำสั่งตาม CLI แล้วเปิดเซสชันใหม่ในโปรเจกต์ Next.js

**Codex**

```sh
codex plugin marketplace add .
codex plugin add auditorx-nextjs@auditorx
```

**Claude Code · PowerShell**

```powershell
claude plugin marketplace add (Get-Location).Path
claude plugin install auditorx-nextjs@auditorx
```

สำหรับ Bash หรือ Zsh ใช้ `claude plugin marketplace add "$PWD"` แทนคำสั่งแรก

[ตัวอย่างคำสั่งครบ 6 Skills](docs/launch.md#prompts) · [รายละเอียด Beta](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.3.0-beta.2) · [รายงานผลทดสอบ](https://github.com/thananan-ipx/AuditorX/blob/v0.3.0-beta.2/benchmarks/orders/beta-0.3.0-beta.2.md)

Beta 2 ทดสอบบน Windows ด้วยโจทย์จำลอง Skill ละหนึ่งข้อต่อ CLI โดย Performance บน Codex สรุปสาเหตุเกินหลักฐาน 1 ใน 3 ครั้ง รุ่นนี้ไม่ได้รัน [โจทย์ 50 ข้อของ Beta 1](https://github.com/thananan-ipx/AuditorX/blob/v0.3.0-beta.2/benchmarks/orders/beta-0.3.0.md) ซ้ำ ซึ่งรวมการทดสอบเลือก Skill อัตโนมัติด้วย ควรตรวจ diff และรันเทสต์ในโปรเจกต์ของคุณเองเสมอ

<a id="quick-start"></a>

## ติดตั้ง Stable v0.2.0

คำสั่ง GitHub ด้านล่างติดตั้งจาก `main` ซึ่งมีเฉพาะ **Build และ Review** หากต้องการล็อกรุ่น ให้ใช้ [Stable ZIP](https://github.com/thananan-ipx/AuditorX/releases/download/v0.2.0/AuditorX-Nextjs-v0.2.0.zip)

### Codex

```sh
codex plugin marketplace add thananan-ipx/AuditorX
codex plugin add auditorx-nextjs@auditorx
```

เปิดเซสชันใหม่ในโปรเจกต์ Next.js ที่มีการเปลี่ยนแปลงใน staging area แล้วลองสั่ง

```text
$auditorx-nextjs:auditorx-nextjs-review รีวิว staged diff ระบุไฟล์ บรรทัด ผลกระทบ และเทสต์ที่จับบั๊กได้ ห้ามแก้ไฟล์
```

### Claude Code

```sh
claude plugin marketplace add thananan-ipx/AuditorX
claude plugin install auditorx-nextjs@auditorx
```

เปิดเซสชันใหม่ในโปรเจกต์ Next.js ที่มีการเปลี่ยนแปลงใน staging area แล้วลองสั่ง

```text
/auditorx-nextjs:auditorx-nextjs-review รีวิว staged diff ระบุไฟล์ บรรทัด ผลกระทบ และเทสต์ที่จับบั๊กได้ ห้ามแก้ไฟล์
```

### ลองวางแผนด้วย Build

ลองสั่งว่า “วางแผนแก้ปัญหาร่างคำสั่งซื้อหายเมื่อบันทึกไม่สำเร็จ รวมเทสต์สำหรับการลองใหม่ ห้ามแก้ไฟล์” [ดูคำสั่ง Build ตัวอย่าง diff และการตั้งค่า MCP](plugins/auditorx-nextjs/README.md)

## เดโมเมื่อคำขอเก่าตอบช้า

ผู้ใช้เปลี่ยนจาก Books เป็น Games แล้วเห็นเกมอยู่ครู่หนึ่ง ก่อนที่หนังสือจะกลับมาแทนที่ ใน [diff ตัวอย่าง](plugins/auditorx-nextjs/examples/catalog-picker.diff#L18) บรรทัด 13 ของไฟล์ใหม่เรียก `setItems` ทุกครั้งที่ได้คำตอบ แม้ผู้ใช้จะเปลี่ยนหมวดแล้วก็ตาม

**ตัวอย่างวิธีแก้** ให้แต่ละรอบของ `useEffect` มีตัวแปร `current` ของตัวเอง

```diff
 useEffect(() => {
+  let current = true;
   fetch("/api/catalog?category=" + encodeURIComponent(category))
     .then((response) => response.json())
-    .then((data: { items: string[] }) => setItems(data.items));
+    .then((data: { items: string[] }) => {
+      if (current) setItems(data.items);
+    });
+  return () => { current = false; };
 }, [category]);
```

**ทดสอบ** ให้ Games ตอบก่อน แล้วรอ Books ตอบ ตรวจว่าหน้าจอยังแสดงเกมอยู่ [ดาวน์โหลดเดโม](https://raw.githubusercontent.com/thananan-ipx/AuditorX/main/docs/nextjs-demo-th.html) บันทึกเป็น HTML เปิดในเบราว์เซอร์แล้วกด “ลองสลับหมวด” เดโมนี้จำลองในเครื่องโดยไม่เรียก AI

## ผลทดสอบ Stable และข้อจำกัด

ทั้งสอง CLI ผ่านโจทย์จำลอง 22 ข้อต่อเครื่องมือเมื่อเรียก Skill โดยตรง รวมโจทย์รีวิว 14 ข้อ ผลจริงและจำนวน Token ขึ้นกับบริบท [อ่านรายงาน](benchmarks/orders/release-0.2.0.md) และ [วิธีทดสอบซ้ำ](benchmarks/orders/README.md)

คำตอบเก่าอาจทับข้อมูลบัญชีใหม่ได้แม้หลังแก้ไข ควรทดสอบการสลับบัญชีระหว่างรอคำตอบ รวมทั้งรัน lint ตรวจชนิดข้อมูล และทดสอบผ่านเบราว์เซอร์

[แจ้งปัญหาหรือแนะนำฟีเจอร์](https://github.com/thananan-ipx/AuditorX/issues/new/choose) ด้วยตัวอย่างจำลองเท่านั้น งดส่งรหัสผ่าน โค้ดภายใน ข้อมูลลูกค้า และ log ดิบ

## ความเป็นส่วนตัวและการย้อนเวอร์ชัน

Skill มีกฎในตัว ผู้ให้บริการ AI ยังคงประมวลผลบริบทที่คุณแชร์ การขอสถานะสแกนไม่ได้อนุญาตให้อัปโหลดไฟล์ หากต่อ MCP ให้เปิดการยืนยันใน CLI และจำกัดสิทธิ์ฝั่งเซิร์ฟเวอร์

เมื่อต้องการกลับไปใช้ Stable ให้ถอนการติดตั้ง Beta ในโปรไฟล์ทดลอง แล้วเปิดโปรไฟล์ Stable เดิม หรือใช้คำสั่ง [ติดตั้ง Stable](#quick-start) ในโปรไฟล์ใหม่

## ถอนการติดตั้ง

ใช้ `codex plugin remove auditorx-nextjs@auditorx` หรือ `claude plugin uninstall auditorx-nextjs@auditorx` แล้วเปิด CLI ใหม่
