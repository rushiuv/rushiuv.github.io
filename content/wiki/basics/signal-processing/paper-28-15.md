{
  "title": "带通截取内侧半边",
  "description": "中国海洋大学 2021 · 第七题(2) · 作图与分析题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 作图与分析题 · 第七题(2)

图 3a 所示系统输入为 \(x(t)\)，输出为 \(y(t)\)。系统函数 \(H_1(j\omega)\) 与 \(H_2(j\omega)\) 如图 3b 所示。输入信号的傅里叶变换 \(X(j\omega)\) 如图 3c 所示，确定并画出 \(x_p(t)\)、\(g(t)\)、\(g_p(t)\)、\(y(t)\) 的频谱图。

![题图](/images/signal819/diagrams/28-14.svg)

**本题各问**　[三角形谱初次上变频](/wiki/basics/signal-processing/paper-28-14/)　·　**带通截取内侧半边**　·　[第二次搬移生成四个斜边](/wiki/basics/signal-processing/paper-28-16/)　·　[末级低通后形成谷形谱](/wiki/basics/signal-processing/paper-28-17/)

## 解题过程

**本问**　带通截取内侧半边

两个三角形中心为 \(\pm5w\)、半宽 \(2w\)、高度二分之一，通过 \(3w<|\omega|<5w\) 的理想单位带通。画 \(G\)。

**第 1 步**　余弦拆为两个复指数，每个系数为二分之一。正向平移后的边界为 \(5w-2w=3w\) 和 \(5w+2w=7w\)，负向一份关于零频对称。判断带通输出时，应把这两段分别与通带求交。

**第 2 步**　频域逐点相乘使通带内保持原值，外侧直接归零。

**第 3 步**　正频率只保留三到五之间的上升段，负频率保留对应下降段。

**第 4 步**

\[
G(\omega)=\frac{|\omega|-3w}{4w},\quad3w<|\omega|<5w
\]

![带通截取内侧半边](/images/signal819/papers/paper-28-15.svg)

## 作答

带外为零。在正负五倍基准频率附近，内侧高度半，外侧突降为零。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-14/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-16/)
