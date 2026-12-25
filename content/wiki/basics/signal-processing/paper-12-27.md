{
  "title": "怎样识别最小相位系统",
  "description": "华北电力大学 2021 · 第三题第4小题(1) · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第4小题(1)

对于

\[
H(s)=\frac{B(s)}{A(s)}
\]

 的线性连续系统，如何简单判定该系统是否为最小相移（相位）系统还是稳定的系统？

**本题各问**　**怎样识别最小相位系统**　·　[稳定性与零点有何区别](/wiki/basics/signal-processing/paper-12-28/)

## 解题过程

**本问**　怎样识别最小相位系统

连续有理传递函数 \(B(s)/A(s)\)，如何从根判断最小相位？

**第 1 步**　先约去公共因子，再分别列出 \(A(s)=0\) 与 \(B(s)=0\) 的根。前一组是系统极点，后一组是逆系统极点。检查两组根是否严格位于左半平面，并另看逆系统是否满足题设的可实现性要求。

**第 2 步**　先消去公共因子。

**第 3 步**　在通常因果稳定、无纯延迟的有理系统约定下，全部有限零点也必须在开左半平面。

**第 4 步**　因为求逆后原零点成为极点，若位于右侧则因果逆系统不稳定。

## 作答

若另要求逆也因果且 BIBO 稳定，还须检查相对阶次，严格真分式求逆会出现理想微分项。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-26/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-28/)
