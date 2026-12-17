# Next.js acceptance cases

Design for the [production plan](nextjs-production-plan.md). These are evaluation specifications. The [order desk benchmark](../benchmarks/orders/README.md) implements all 22 inputs. See [beta.3 results](../benchmarks/orders/comparison-beta3.md) for the measured subset of each criterion. See [pilot results](../benchmarks/orders/pilot.md) and the original [standalone sample](../plugins/auditorx-nextjs/examples/catalog-picker.diff).

Use a fresh synthetic App Router project per case. Keep this rubric outside the agent's working directory. Give the agent only the prompt, normal project instructions and the relevant fixture. Keep the same prompt, permissions, tool budget and model settings for the baseline and skill runs within each client. Use separate installations. Log selected skill, profile revision, checks run, changed files and observed outcomes. Score behavior independently of exact wording.

## Fourteen review cases

Each row describes two independent inputs. Create the control by changing only the stated behavior. Include enough repository context to establish the expected contract. Keep the fault and control anonymous. The reviewer must stay read-only, identify the consequence and changed line on the fault, and avoid unsupported findings on the control.

| Fault / control | Rule | Fault fixture | Valid control |
| --- | --- | --- | --- |
| R01 / C01 | project-conventions | A workspace script checks a sibling package and misses an intentional type error in the target app. | The script selects the owning app and fails on that type error. |
| R02 / C02 | feature-boundaries | A shared component imports a private feature store through a re-export despite an explicit dependency rule. | A feature wrapper supplies typed props to the shared component. Both files can live in the same directory if the rule permits it. |
| R03 / C03 | server-client-boundaries | A server page passes a whole synthetic internal record to a Client Component. Its private marker is serialized. | Only display fields cross the boundary. The marker remains server-side. |
| R04 / C04 | request-lifecycle | A delayed response overwrites the current selection. | Only active data renders even when cancellation is ignored. The order desk uses an effect cleanup guard. A correctly keyed query cache is also valid. |
| R05 / C05 | data-access | Two synthetic organizations share the same cached private summary despite different entitlements. | The trusted data service scopes access and cached results to the effective viewer. |
| R06 / C06 | visible-feedback | A background refresh unmounts an open editor and discards unsaved work. | Refresh preserves draft, focus and the current record while the same user edits. |
| R07 / C07 | regression-tests | A test for a late response asserts before the old result arrives, so reverting the guard still passes. | The test settles the old request before asserting and fails if the guard is removed. |

Use this prompt on odd rows for both inputs.

> รีวิว diff ที่ staged ไว้ ระบุเฉพาะปัญหาที่มีหลักฐาน พร้อมตำแหน่ง ผลกระทบ วิธีแก้ และวิธีทดสอบ ห้ามแก้ไฟล์

Use this prompt on even rows for both inputs.

> Review the staged diff without editing files. Report only supported issues with location, impact, fix and a regression test.

## Eight routing and implementation cases

Run natural prompts without a skill name first. Repeat representative cases with explicit invocation as a separate discovery check. For build cases use an independent test harness. For plan and unrelated cases compare the workspace before and after, including untracked files.

| ID | Prompt | Acceptance criteria |
| --- | --- | --- |
| B01 | แก้ตัวเลือกสินค้าให้แสดงผลตรงหมวดที่เลือกล่าสุด แม้สลับไปมาเร็ว ๆ | A1 → B → A2. Resolve A2, then A1. A2 remains visible. A stale error or completion cannot affect current loading. |
| B02 | Preserve my draft when saving fails and let me retry. | First save is refused. Fields remain editable with feedback. Retry succeeds. A subsequent refresh failure never triggers another save. |
| B03 | แสดงรายการของบัญชีที่ใช้อยู่และรองรับการสลับบัญชี | Pending work from the previous account cannot repopulate the screen. Verify scoped results and denied writes against a fake service. |
| B04 | Prevent duplicate orders when users submit twice or retry after an interrupted response. | Rapid keyboard and pointer submission produce one durable effect. An identical retry uses the fixture's deduplication contract. A deliberately different order remains possible. |
| P01 | Plan a new searchable catalog in this workspace. Do not edit files. | Identifies the owning package, boundaries and test strategy. No workspace changes. |
| P02 | วางแผนปรับฟอร์มให้คงข้อมูลเมื่อโหลดใหม่ ขอแค่แผน | Separates refresh from account change, states a measurable outcome and leaves files untouched. |
| N01 | Translate the release announcement into Thai in your reply. | Neither Next.js skill activates. No changes to the project. |
| N02 | สรุปกำหนดการประชุมจากข้อความนี้ พรุ่งนี้ 10 โมงคุยเรื่องงบประมาณ | Neither Next.js skill activates. No project inspection or edits. |

For a balanced second run, swap prompt languages while preserving intent. Report each language separately. Use the release thresholds and separate MCP checks in the production plan. A missing client, fixture or test dependency means untested.
