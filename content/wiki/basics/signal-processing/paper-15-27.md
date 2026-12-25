{
  "title": "一阶低通能否无失真传输",
  "description": "陆军工程大学 2021 · 第四题第2小题(3) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第2小题(3)

图 8 所示电路中，\(v_i(t)\) 为激励，\(v_R(t)\) 为响应。

（1）求系统函数 \(H(\omega)\) 的表达式。

（2）画出系统幅频特性和相频特性曲线。

（3）判断该系统是否为无失真传输系统。

![题图](/images/signal819/diagrams/15-24.svg)

**本题各问**　[串联 RL 电路的电阻分压](/wiki/basics/signal-processing/paper-15-24/)　·　[RL 幅频曲线的半功率点](/wiki/basics/signal-processing/paper-15-25/)　·　[RL 相频曲线的走向](/wiki/basics/signal-processing/paper-15-26/)　·　**一阶低通能否无失真传输**

## 解题过程

**本问**　一阶低通能否无失真传输

判断 \(H=2/(2+j\omega)\) 是否对一般宽带信号无失真。

**第 1 步**　先把无失真输出写成原信号的比例缩放与整体平移。

\[
y(t)=Kx(t-t_d)\quad\Rightarrow\quad H(j\omega)=Ke^{-j\omega t_d}
\]

这个等式只需在输入占用的频带内成立。核对每个分量的增益和延迟是否一致。

**第 2 步**　若只允许整体缩放和固定延迟，则带内需等幅且展开相位为线性。

**第 3 步**　这里零频增益一，二弧度处增益 \(1/\sqrt2\)，相位为反正切函数。

## 作答

不满足。以直流加余弦为例，余弦相对直流被压低，整体乘一个常数无法同时恢复两项。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-26/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-28/)
