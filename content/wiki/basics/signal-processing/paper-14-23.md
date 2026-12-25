{
  "title": "同时改变初始状态与激励的全响应",
  "description": "昆明理工大学 2021 · 第四题第1小题 · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第1小题

一阶 LTI 离散系统，其初始状态为 \(z(0)\)，已知激励为 \(f(k)\) 时，其全响应为

\[
y_1(k)=\varepsilon(k)
\]

若初始状态不变，激励为 \(-f(k)\) 时，全响应为

\[
y_2(k)=[2(0.5)^k-1]\varepsilon(k)
\]

若初始状态为 \(2z(0)\)，激励为 \(4f(k)\) 时，求其全响应。

## 解题过程

同一初态下，激励 \(f\) 与 \(-f\) 分别得到 \(u[k]\) 和 \([2(0.5)^k-1]u[k]\)。初态翻倍、激励变为 \(4f\) 后求输出。

**第 1 步**　记两次输出为 \(y_+,y_-\)。相加消去输入贡献，相减消去初始状态贡献。

\[
y_{\rm zi}=(y_++y_-)/2,\qquad y_{\rm zs}=(y_+-y_-)/2
\]

所以目标组合为 \(3y_+-y_-\)。

**第 2 步**　两组相加再除二，抵消输入得到零输入项 \((0.5)^ku[k]\)。

**第 3 步**　两组相减再除二，得到零状态项 \([1-(0.5)^k]u[k]\)。

**第 4 步**　两部分分别乘 2 与 4。

## 作答

\[
y[k]=[4-2(0.5)^k]u[k]
\]

首值为 2，最后趋于 4，分别检验初态与持续激励贡献。

---

[← 上一问](/wiki/basics/signal-processing/paper-14-22/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-24/)
