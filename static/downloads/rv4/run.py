"""Run from any working directory with Python 3.9+ and OSS CAD Suite on PATH."""
import os, subprocess, sys, shutil, tempfile
from pathlib import Path
from vectors import generate
root=Path(__file__).resolve().parent
os.chdir(root)
out=Path(os.getenv("RV4_BUILD","build")).resolve()
out.mkdir(exist_ok=True,parents=True)
def run(args, log, cwd=root):
    with (out/log).open("w") as fp:
        r=subprocess.run(args,stdout=fp,stderr=subprocess.STDOUT,cwd=cwd)
    text=(out/log).read_text(errors="replace")
    if r.returncode:
        print(text[-1500:]); sys.exit(r.returncode)
    return text
rtl=sorted(p.as_posix() for p in Path("rtl").glob("*.sv"))
mode=sys.argv[1] if len(sys.argv)>1 else "all"
if mode not in ("first","demo","check","synth","gate","all"):sys.exit("run.py [first|demo|check|synth|gate|all]")
for top in ("first","demo","check"):
    if mode not in (top,"all"):continue
    if top=="check":generate(out/"vectors.txt")
    run(["iverilog","-g2012","-Irtl","-s",top,"-o",str(out/(top+".vvp")),*rtl,"tb/"+top+".sv"],top+".compile")
    args=["vvp",top+".vvp"]
    if top=="check" and "--wave" in sys.argv: args.append("+wave")
    log=run(args,top+".log",out)
    if "PASS " not in log: sys.exit(log[-1000:])
    print("\n".join(s for s in log.splitlines() if s.startswith(("op ","PASS","BEQ"))))
if mode in ("all","synth"):
    for top in ("core","mcu"):
        # Use relative paths for Yosys, also when the parent directory contains spaces.
        script="read_verilog -sv -Irtl "+" ".join(rtl)+"; hierarchy -check -top "+top+"; synth -top "+top+"; check -assert; stat"
        script+="; write_verilog -noattr "+top+".net.v"
        with tempfile.TemporaryDirectory(dir=out) as td:
            shutil.copytree(root/"rtl",Path(td)/"rtl")
            log=run(["yosys","-p",script],top+".synth.log",Path(td))
            shutil.copyfile(Path(td)/(top+".net.v"),out/(top+".net.v"))
        print("PASS generic synthesis",top, "->",out/(top+".synth.log"))
if mode in ("gate","all"):
    run(["iverilog","-g2012","-s","gate","-o",str(out/"gate.vvp"),str(out/"mcu.net.v"),"tb/gate.sv"],"gate.compile")
    print(run(["vvp","gate.vvp"],"gate.log",out).splitlines()[0])
