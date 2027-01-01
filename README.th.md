![AuditorX by I Progress X — Next.js skills for Codex and Claude Code](docs/media/auditorx-banner.png)

# AuditorX by I Progress X

[![Stable v0.2.0](https://img.shields.io/badge/stable-v0.2.0-255CFF)](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.2.0)
![Next.js App Router](https://img.shields.io/badge/Next.js-App_Router-071A3D)
[![Codex](https://img.shields.io/badge/AI-Codex-007A70)](#codex)
[![Claude Code](https://img.shields.io/badge/AI-Claude_Code-AB482B)](#claude-code)

[English](README.md) · **ภาษาไทย** · [เว็บไซต์ AuditorX](https://iprogressx.co.th/th/auditorx) · [ดาวน์โหลด v0.2.0](https://github.com/thananan-ipx/AuditorX/releases/download/v0.2.0/AuditorX-Nextjs-v0.2.0.zip) · [ชุดเปิดตัว](docs/launch.md)

**รีวิวโค้ด Next.js ก่อนเปิด PR** ด้วย Skill จาก [บริษัท ไอ โปรเกรส เอ็กซ์ (IPX)](https://iprogressx.co.th/th) ใช้กับ Codex และ Claude Code ได้โดยไม่ต้องสมัคร AuditorX หรือตั้งค่า MCP

- **Review** ชี้บรรทัดที่น่าสงสัย อธิบายสิ่งที่ผู้ใช้จะเจอ และเสนอเทสต์ที่จับปัญหาได้
- **Build** ช่วยวางแผน ลงมือแก้ใน branch แยก แล้วตรวจ diff และรันเทสต์ก่อน merge

[ติดตั้ง Codex](#codex) · [ติดตั้ง Claude Code](#claude-code) · [ดูคลิปภาษาไทย](docs/media/AuditorX-Nextjs.webm)

### ทดลอง v0.3.0-beta.2

เพิ่ม **Architecture** สำหรับออกแบบโครงสร้าง, **Testing** สำหรับเขียนเทสต์, **Performance** สำหรับวางแผนวัดความเร็ว และ **Refactor** สำหรับปรับโครงสร้างโดยรักษาพฤติกรรมเดิม Beta 2 กำหนดให้ทุกคำตอบระบุกฎที่ใช้ [ดูวิธีติดตั้งจากเครื่องและตัวอย่างคำสั่ง](plugins/auditorx-nextjs/README.md) หรือ [ติดตั้งจาก ZIP รุ่น Beta](docs/nextjs-beta.md) คำสั่งติดตั้งจาก GitHub ด้านล่างจะใช้รุ่น Stable v0.2.0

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

## เริ่มใช้งาน

เลือก CLI ที่ใช้ คำสั่งด้านล่างติดตั้งจากสาขาหลัก หากต้องการล็อกเวอร์ชัน ให้แตก ZIP ไว้ในโฟลเดอร์ถาวรแล้วทำตาม README ในไฟล์นั้น หากมี marketplace ชื่อ `auditorx` อยู่แล้ว ให้ทดลองด้วยโปรไฟล์แยก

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

## ผลทดสอบและข้อจำกัด

ทั้งสอง CLI ผ่านโจทย์จำลอง 22 ข้อต่อเครื่องมือเมื่อเรียก Skill โดยตรง รวมโจทย์รีวิว 14 ข้อ ผลจริงและจำนวน Token ขึ้นกับบริบท [อ่านรายงาน](benchmarks/orders/release-0.2.0.md) และ [วิธีทดสอบซ้ำ](benchmarks/orders/README.md)

คำตอบเก่าอาจทับข้อมูลบัญชีใหม่ได้แม้หลังแก้ไข ควรทดสอบการสลับบัญชีระหว่างรอคำตอบ รวมทั้งรัน lint ตรวจชนิดข้อมูล และทดสอบผ่านเบราว์เซอร์

[แจ้งปัญหาหรือแนะนำฟีเจอร์](https://github.com/thananan-ipx/AuditorX/issues/new/choose) ด้วยตัวอย่างจำลองเท่านั้น งดส่งรหัสผ่าน โค้ดภายใน ข้อมูลลูกค้า และ log ดิบ

## ความเป็นส่วนตัวและการย้อนเวอร์ชัน

Skill มีกฎในตัว ผู้ให้บริการ AI ยังคงประมวลผลบริบทที่คุณแชร์ การขอสถานะสแกนไม่ได้อนุญาตให้อัปโหลดไฟล์ หากต่อ MCP ให้เปิดการยืนยันใน CLI และจำกัดสิทธิ์ฝั่งเซิร์ฟเวอร์

หากต้องการย้อนรุ่น ให้ถอนการติดตั้งก่อน แล้วใช้ [v0.1.0 สำหรับ Codex](https://github.com/thananan-ipx/AuditorX/releases/tag/v0.1.0) หรือ ZIP ที่เคยตรวจสอบแล้วในโปรไฟล์แยก

## ถอนการติดตั้ง

ใช้ `codex plugin remove auditorx-nextjs@auditorx` หรือ `claude plugin uninstall auditorx-nextjs@auditorx` แล้วเปิด CLI ใหม่
