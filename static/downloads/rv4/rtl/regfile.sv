module regfile(
    input logic clk, rst, we,
    input logic [4:0] rd, rs1, rs2,
    input logic [31:0] wd,
    output logic [31:0] a, b
);
    logic [31:0] regs [0:31];
    integer i;
    always_ff @(posedge clk) begin
        if (rst) begin
            for (i=0; i<32; i=i+1) regs[i] <= 0;
        end else if (we && rd != 0)
            regs[rd] <= wd;
    end
    assign a = rs1 == 0 ? 0 :
               we && rd == rs1 ? wd : regs[rs1];
    assign b = rs2 == 0 ? 0 :
               we && rd == rs2 ? wd : regs[rs2];
endmodule
