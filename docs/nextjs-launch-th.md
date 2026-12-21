# AuditorX สำหรับ Next.js App Router

## โพสต์เปิดให้ลองใช้

เคยสลับหมวดสินค้าไปแล้ว แต่หน้าจอยังแสดงสินค้าหมวดเดิมไหมครับ?

ถ้าเราเลือก Books แล้วเปลี่ยนเป็น Games ทันที คำขอ Books ที่ช้ากว่าอาจกลับมาทับผลของ Games ได้ แม้ทั้งสองคำขอจะสำเร็จ

ผมทำ **AuditorX Next.js** ให้ใช้กับ Codex และ Claude Code เพื่อช่วยรีวิวโค้ดก่อนเปิด PR ลองให้ AI ชี้บรรทัดที่ทำให้เกิดปัญหา อธิบายว่าผู้ใช้เจออะไร และเสนอเทสต์ที่จับบั๊กนั้นได้

เปิด Public Beta ให้ลองแล้วครับ ใช้กฎที่มากับปลั๊กอินได้เลยโดยไม่ต้องสมัคร AuditorX หรือเปิด MCP เพิ่ม ใช้บัญชี AI ของคุณตามปกติ

ลองกับงาน Next.js App Router สักหนึ่ง diff แล้วบอกผมหน่อยครับว่าเจออะไรที่มีประโยชน์ หรือมีจุดไหนที่ AI เตือนเกินจริง ขอแค่ตัวอย่างจำลองที่ไม่มีข้อมูลบริษัทหรือข้อมูลลูกค้า

- ติดตั้งและดูตัวอย่างคำสั่งได้ที่ https://github.com/thananan-ipx/AuditorX
- ส่งฟีดแบ็กได้ที่ https://github.com/thananan-ipx/AuditorX/issues/new/choose

#Nextjs #CodeReview #ClaudeCode #Codex

## เดโม 45 วินาทีสำหรับคนทำคลิป

ใช้ [ZIP รุ่น beta.3](https://github.com/thananan-ipx/AuditorX/releases/download/v0.2.0-beta.3/AuditorX-Nextjs-v0.2.0-beta.3.zip) ทำตาม README แล้วเปิด session ใหม่ในโฟลเดอร์ที่แตกไฟล์ ไม่ต้องเปิดโปรเจกต์ลูกค้า

1. **0–10 วินาที** เปิด `plugins/auditorx-nextjs/examples/catalog-picker.diff` ชี้ให้เห็นว่าเมื่อเปลี่ยนหมวดจะมีคำขอใหม่ แล้วถามว่า “ถ้า Books กลับมาหลัง Games จะเกิดอะไรขึ้น?”
2. **10–25 วินาที** ใช้คำสั่งด้านล่างตาม CLI ที่ติดตั้ง แสดงคำตอบจริง ถ้าตัดเวลารอให้ระบุในคลิป
3. **25–40 วินาที** ตรวจว่าคำตอบชี้ไปที่ `setItems` บรรทัด 13 ของไฟล์ตัวอย่าง อธิบายผลลัพธ์ที่มาช้า และเสนอเทสต์ที่บังคับให้ Games ตอบก่อน Books โดยรายการสุดท้ายยังเป็น Games
4. **40–45 วินาที** แสดงลิงก์ GitHub และชวนลองรีวิวหนึ่ง diff

### Codex

```text
$auditorx-nextjs:auditorx-nextjs-review รีวิว plugins/auditorx-nextjs/examples/catalog-picker.diff ระบุบรรทัด ผลกระทบ วิธีแก้ และเทสต์ที่จับปัญหาได้ ห้ามแก้ไฟล์
```

### Claude Code

```text
/auditorx-nextjs:auditorx-nextjs-review รีวิว plugins/auditorx-nextjs/examples/catalog-picker.diff ระบุบรรทัด ผลกระทบ วิธีแก้ และเทสต์ที่จับปัญหาได้ ห้ามแก้ไฟล์
```

## ถ้าต้องการอ้างผลทดสอบ

[ผล beta.3](https://github.com/thananan-ipx/AuditorX/blob/v0.2.0-beta.3/benchmarks/orders/comparison-beta3.md) มาจากโจทย์จำลอง เมื่อสั่งใช้ Skill โดยตรง ทั้งสอง CLI จับข้อผิดพลาดได้ 7 จาก 7 ข้อ และไม่แจ้งปัญหาในตัวอย่างที่ถูกต้อง 7 ข้อ ไม่ควรอ้างว่าแม่นยำ 100% ในงานจริงหรือประหยัด Token ทุกกรณี ส่วน Build ยังเป็นฟีเจอร์ทดลอง ให้ตรวจ diff และรันเทสต์ก่อนรวมโค้ด

## ไฟล์สำหรับแชร์

[ภาพตัวอย่าง](media/AuditorX-Nextjs.png) · [คลิป WebM](media/AuditorX-Nextjs.webm) · [เดโม HTML](nextjs-demo-th.html) · [ดาวน์โหลดชุดโปรโมต](media/AuditorX-Nextjs-Thai.zip)
