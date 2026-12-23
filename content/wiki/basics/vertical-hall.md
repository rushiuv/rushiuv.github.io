---
{
  "title": "垂直霍尔：让敏感方向进入芯片平面",
  "description": "垂直霍尔描述敏感结构的取向，不是把普通封装立起来，也不自动等于三轴测量。",
  "date": "2026-10-18T10:00:00+08:00",
  "lastmod": "2026-10-27",
  "layout": "basic-single",
  "basic_entry": true,
  "basic_group": "磁敏机理与器件",
  "weight": 305,
  "related_basics": [
    "hall-effect",
    "3d-hall",
    "mounting",
    "chopper"
  ],
  "related_applications": [
    "brushless-dc-motor",
    "water-meter"
  ],
  "related_guides": [
    "magnetic-field-coordinates",
    "rate-budget"
  ]
}
---
普通平面霍尔结构主要感受垂直于芯片表面的磁场。若磁铁在电路板旁边滑动，所需磁场恰好平行于板面，就需要改变敏感结构或改变磁通路径。垂直霍尔是其中一条实现路线。

## “垂直”说的是结构，不是摆放动作

垂直霍尔把载流与读出结构做进硅片深度方向，使其能够感受芯片平面内的磁场分量。这与把普通霍尔封装竖着焊接不是同一件事。对设计者而言，最重要的信息仍是手册标出的敏感轴，以及该轴相对封装和电路板的方向。

Infineon TLE4966V 的公开说明给出了一个具体例子：两片垂直霍尔结构测量平行于封装及电路板的磁场，用于磁极轮的速度与方向检测。双元件和数字处理共同完成这些功能；“垂直霍尔”四个字本身并不包含方向判断能力。

## 它不等于三轴，也不是唯一的面内测量办法

只有一个面内敏感轴，仍然只是单分量测量。要得到三轴磁场，还需要另外的敏感方向及相应读出链路。另一方面，Melexis MLX90316 用表面的集成磁通集中器感受水平磁场，是不同的结构路线；不能把所有面内磁测量统称为垂直霍尔。

## 选择的是可制造的磁路

面内敏感结构能改变板子与磁铁的相对布局，但不会自动消除轴偏、磁场梯度或邻近铁件的影响。替换器件时，应重新核对磁敏中心、敏感轴符号、量程和输出行为，不能只检查封装尺寸。

样机验证先固定磁铁轨迹，扫过气隙与偏移范围，再观察目标分量和干扰分量。对双元件测速，还要检查低速边沿顺序、反转与最大转速。旧产品资料可用于理解原理，采购状态和具体订货后缀须另行核实。

来源：[Infineon TLE4966V 垂直双霍尔说明](https://www.infineon.com/dgdl/Infineon-Hall_Switches_TLE4966V-PB-v1.0-en.pdf.PDF?fileId=db3a3043429a38690142c312e8272ca0)、[Melexis MLX90316](https://www.melexis.com/en/product/MLX90316/Triaxis-mainstream-rotary-position-sensor-IC-Analog-PWM-SPI)。

## 封装转向之后，正负号也要重测

自设器件敏感轴沿板内x方向，磁场仅沿全局x；若PCB在平面内转90°，同一磁场对新敏感轴的理想投影变为零，而非原幅值。[Infineon TLE4966V原厂说明](https://www.infineon.com/dgdl/Infineon-Hall_Switches_TLE4966V-PB-v1.0-en.pdf.PDF?fileId=db3a3043429a38690142c312e8272ca0)限定的是具体面内双霍尔路线。装板后应先用已知极性磁场核轴向和边沿先后，再测反转。与[三轴霍尔](/wiki/basics/3d-hall/)区分，并按[磁场坐标](/wiki/basics/guides/magnetic-field-coordinates/)记录方向；[水表](/applications/water-meter/)低速往返不能只统计总脉冲。
