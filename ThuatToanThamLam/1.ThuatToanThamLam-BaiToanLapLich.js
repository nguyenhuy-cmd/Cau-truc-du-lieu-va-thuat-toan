/*
Giải thuật tham lam là một phương pháp thiết kế thuật toán đưa ra lựa 
chọn tối ưu tại mỗi bước nhỏ, với hy vọng sẽ đạt được lời giải tối ưu 
toàn cục.
*/

/*
Đặc điểm chính

• Lựa chọn tham lam: Tại mỗi bước, chọn phương án tốt nhất ngay lập tức
• Không quay lui: Một khi đã chọn, không thay đổi quyết định
• Tối ưu cục bộ: Hy vọng dẫn đến tối ưu toàn cục
*/

// Vd chung: Bài toán giả định
function thamLam(arr, n) {
    let solution = []; // Hoặc 0 nếu bài toán tính tổng/giá trị số

    for (let i = 0; i < n; i++) {
        const x = select_best_candidate(arr, i);
        if (feasible(solution, x)) {
            solution.push(x); // Hoặc solution += x nếu cộng dồn
        }
    }

    return solution;
}

// Bài toán lặp lịch công việc:
function lapLichPhongHoc(danhSach){

 if(danhSach.length === 0){
    return danhSach = [];
 }
 const sapXepTangDan = danhSach.slice().sort((a, b) => a.end - b.end);

 
}



