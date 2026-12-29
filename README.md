<a href="https://yasseralsehli.github.io/Municipal-940-Risk-Analysis/"><img src="assets/overview.png" width="100%" alt="تحليل مخاطر البلاغات البلدية 940 – رحلة البلاغ من الاستقبال إلى الإغلاق"></a>

# Municipal 940 Risk Analysis

<div dir="rtl"><strong>تحليل مخاطر نظام البلاغات البلدية 940</strong></div>

**[Live dashboard · افتح العرض التفاعلي لبلاغات 940](https://yasseralsehli.github.io/Municipal-940-Risk-Analysis/)**

Power BI · ISO 31000 · Risk Analysis · JavaScript

---

<details>
<summary><strong>🇬🇧 English — Click to expand</strong></summary>

<div dir="ltr">

I led our team and presented this group project for the Information Systems Risk Management course in the Executive Master’s program at the University of Jeddah. We assessed a hypothetical municipal service request system from intake to closure using published data from Riyadh Municipality.

## Why did March warrant a closer look?

Of **34,100 requests** in the first quarter of 2026, 33,678 qualified for the closure-time calculation. Of those, 3,346 took more than 75 hours to close. The quarterly rate was **9.94%**, but our proposed 10% threshold applied to each month. March exceeded it by **1.78 percentage points**.

| Month | Closed after 75 hours | Against the 10% threshold |
| --- | ---: | --- |
| January | 9.18% | Below |
| February | 8.47% | Below |
| March | 11.78% | Above |

We recommended checking a sample of March requests against field completion records. A long closure time alone cannot establish that the recorded time was incorrect.

## How we ranked the risks

We used ISO 31000:2018 and a 5 × 5 likelihood and impact matrix. The scores reflect assumptions for this case study. Of the five risk indicators, only closure time could be measured from the published data.

| Risk | Likelihood × impact | Score out of 25 | Level |
| --- | :---: | :---: | --- |
| R04 · Unreliable closure status or timestamp | 5 × 4 | 20 | Critical |
| R03 · Assignment to the wrong team | 4 × 4 | 16 | High |
| R01 · Failure to receive and save requests | 3 × 5 | 15 | High |
| R02 · Data entry or classification error | 4 × 3 | 12 | Medium |
| R05 · Unauthorized record changes | 2 × 4 | 8 | Medium |

## What would the two priority controls cost and save?

For each risk, we multiplied the estimated loss per event by its assumed annual frequency. We then subtracted the first-year cost of each control from the loss avoided. All amounts are in Saudi riyals.

| Controls | Expected annual loss | First-year cost | First-year net benefit |
| --- | ---: | ---: | ---: |
| No additional controls | 303,000 | 0 | 0 |
| Verify closure | 177,000 | 25,000 | 101,000 |
| Verify assignment | 213,000 | 20,000 | 70,000 |
| Verify both | 87,000 | 45,000 | **171,000** |

Together, the two controls reduced expected annual loss by **71.3%** in the simulation. Actual municipal losses and savings were outside the scope of this study.

## Explore the Arabic dashboard

1. Select **ابدأ الرحلة** to follow a request through five stops in the 3D city.
2. Select **الإغلاق**, then **قارن الأشهر** to compare monthly rates.
3. Choose a risk in the matrix to see the proposed action and monitoring indicator.
4. Under **الجدوى**, switch the two controls on or off to compare outcomes.

We used Power BI for the study. The web dashboard uses HTML, CSS, JavaScript and Canvas to present aggregate results. To run it locally, open `index.html` in a browser and keep the other files in their original locations.

</div>

</details>

<details>
<summary><strong>🇸🇦 العربية — اضغط لاستعراض التفاصيل</strong></summary>

<div dir="rtl">

مشروع جماعي ضمن مقرر إدارة مخاطر نظم المعلومات في برنامج الماجستير التنفيذي بجامعة جدة، شاركت فيه بصفتي قائد الفريق ومقدّم المشروع، وعملنا معًا على تقييم مخاطر نظام افتراضي لإدارة البلاغات البلدية، بدءًا من استقبال البلاغ وحتى إغلاقه.

## لماذا نراجع بلاغات مارس؟

بلغت نسبة البلاغات التي استغرق إغلاقها أكثر من 75 ساعة **9.94%** للربع الأول من 2026. لكن حدّ التحمّل الذي اقترحناه في الدراسة يُطبّق شهريًا. وفي مارس وصلت النسبة إلى **11.78%**، أي أعلى من الحد بمقدار **1.78 نقطة مئوية**.

| الفترة | نسبة البلاغات التي تجاوزت 75 ساعة | مقارنة بحدّ الدراسة الشهري البالغ 10% |
| --- | ---: | --- |
| يناير | 9.18% | أقل من الحد |
| فبراير | 8.47% | أقل من الحد |
| مارس | 11.78% | أعلى من الحد |

حلّلنا بيانات بلاغات 940 التي نشرتها أمانة منطقة الرياض. من أصل **34,100 بلاغ**، تأهّل 33,678 لحساب مدة الإغلاق، وتجاوز 3,346 منها 75 ساعة. حسبنا نسبة الربع من إجمالي البلاغات المؤهلة خلاله.

**القرار المقترح** هو مراجعة عيّنة من بلاغات مارس ومطابقة وقت الإغلاق المسجّل مع وقت إتمام العمل ميدانيًا. طول المدة وحده لا يثبت وقوع خطأ في التسجيل.

## كيف رتّبنا المخاطر؟

استندنا إلى إطار ISO 31000:2018، واستخدمنا مصفوفة 5 × 5 لتقدير الاحتمالية والأثر. تعكس الدرجات افتراضات الدراسة. ومن بين خمسة مؤشرات للمخاطر، أمكن حساب مؤشر مدة الإغلاق وحده من البيانات المنشورة.

| الخطر | الاحتمالية × الأثر | الدرجة من 25 | المستوى |
| --- | :---: | :---: | --- |
| عدم موثوقية حالة البلاغ ووقت إغلاقه (R04) | 5 × 4 | 20 | حرج |
| الإحالة إلى فريق غير مختص (R03) | 4 × 4 | 16 | مرتفع |
| تعطّل استقبال البلاغات وحفظها (R01) | 3 × 5 | 15 | مرتفع |
| خطأ في التسجيل والفرز (R02) | 4 × 3 | 12 | متوسط |
| تعديل سجل بلاغ دون تفويض (R05) | 2 × 4 | 8 | متوسط |

## ما أثر التحقق من الإغلاق والإحالة؟

تقارن المحاكاة بين تطبيق كل ضابط على حدة وتطبيقهما معًا. حسبنا الخسارة السنوية المتوقعة لكل خطر بضرب خسارة الحدث الواحد في عدد مرات وقوعه المفترضة سنويًا. ثم طرحنا تكلفة الضوابط من الخسائر المتجنّبة لحساب صافي منفعة السنة الأولى.

| الضوابط المطبّقة | الخسارة السنوية المتوقعة | تكلفة السنة الأولى | صافي المنفعة |
| --- | ---: | ---: | ---: |
| دون ضوابط إضافية | 303,000 | 0 | 0 |
| التحقق من الإغلاق | 177,000 | 25,000 | 101,000 |
| التحقق من الإحالة | 213,000 | 20,000 | 70,000 |
| التحقق من الإغلاق والإحالة | 87,000 | 45,000 | **171,000** |

جميع المبالغ بالريال السعودي. تشير المحاكاة إلى انخفاض الخسارة السنوية المتوقعة بنسبة **71.3%** عند تطبيق الضابطين. هذه تقديرات أكاديمية ولا تمثّل خسائر أو وفورات فعلية لأمانة منطقة الرياض.

## استكشاف العرض التفاعلي

1. اختر **ابدأ الرحلة** لتتبّع البلاغ عبر المحطات الخمس في مجسّم المدينة.
2. من محطة **الإغلاق**، اختر **قارن الأشهر** لعرض الفارق عن حدّ التحمّل.
3. اضغط على أحد المخاطر في المصفوفة لعرض الإجراء المقترح ومؤشر المتابعة.
4. في **الجدوى**، فعّل ضابطَي الإغلاق والإحالة أو أوقفهما لمقارنة النتائج.

استخدمنا **Power BI** في الدراسة. بُني العرض التفاعلي باستخدام HTML وCSS وJavaScript وCanvas، ويعرض النتائج المجمّعة فقط. لتشغيله محليًا، افتح ملف <code>index.html</code> في المتصفح مع إبقاء بقية الملفات في مساراتها.

</div>

</details>
