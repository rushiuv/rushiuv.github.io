module core(
    input logic clk, rst,
    output logic [31:0] pc,
    input logic [31:0] insn,
    output logic store,
    output logic [31:0] addr, data,
    input logic [31:0] rdata,
    output logic trap
);
    `include "ops.svh"
    logic [31:0] pc4, d_pc, d_insn, d_imm, d_a, d_b;
    logic [4:0] d_r1, d_r2, d_rd;
    logic [3:0] d_op;
    logic d_valid, d_use_a, d_use_b;
    logic [31:0] x_pc, x_imm, x_a, x_b, a, b, result, target;
    logic [4:0] x_r1, x_r2, x_rd;
    logic [3:0] x_op;
    logic x_valid, taken, fault, write_rd, stall, fwd_a, fwd_b;
    logic [31:0] w_pc, wd;
    logic [4:0] w_rd;
    logic [3:0] w_op;
    logic w_valid, w_write, we;

    step increment(pc, pc4);
    decode dec(d_insn,d_r1,d_r2,d_rd,d_imm,d_op,d_use_a,d_use_b);
    regfile rf(clk,rst,we,w_rd,d_r1,d_r2,wd,d_a,d_b);
    execute alu(x_op,x_pc,a,b,x_imm,result,target,taken,fault,write_rd);

    assign we = !rst && w_valid && w_write && w_rd != 0;
    assign wd = w_op == LW ? rdata : addr;
    assign store = !rst && w_valid && w_op == SW;
    assign fwd_a = we && w_op != LW && w_rd == x_r1;
    assign fwd_b = we && w_op != LW && w_rd == x_r2;
    assign a = fwd_a ? wd : x_a;
    assign b = fwd_b ? wd : x_b;

    assign stall = d_valid && x_valid && x_op == LW && x_rd != 0 &&
                   ((d_use_a && d_r1 == x_rd) ||
                    (d_use_b && d_r2 == x_rd));

    always_ff @(posedge clk) begin
        if (rst) begin
            pc <= 0;
            trap <= 0;
            d_valid <= 0;
            x_valid <= 0;
            w_valid <= 0;
        end else begin
            // WB receives the older instruction even during a stall.
            w_valid <= x_valid && !fault;
            w_pc <= x_pc;
            w_rd <= x_rd;
            w_op <= x_op;
            w_write <= write_rd;
            addr <= result;
            data <= b;

            if (trap || (x_valid && fault)) begin
                trap <= 1;
                d_valid <= 0;
                x_valid <= 0;
            end else if (x_valid && taken) begin
                pc <= target;
                d_valid <= 0;
                x_valid <= 0;
            end else if (stall) begin
                x_valid <= 0;
            end else begin
                pc <= pc4;
                d_pc <= pc;
                d_insn <= insn;
                d_valid <= 1;
                x_valid <= d_valid;
                x_pc <= d_pc;
                x_op <= d_op;
                x_rd <= d_rd;
                x_r1 <= d_r1;
                x_r2 <= d_r2;
                x_a <= d_a;
                x_b <= d_b;
                x_imm <= d_imm;
            end
        end
    end
endmodule
