// Đệ quy bài tập tìm ước số chung lớn nhất
function uocChungLN(a, b) {
    if (!(typeof a === "number" && Number.isFinite(a)) || !(typeof b === "number") && Number.isFinite(b)) {
        return 'Bài toán không được cho phép';
    }
    if (a === 0 && b === 0) {
        return 'Bài toán không được cho phép';
    }
    if (a < 0 || b < 0) {
        return 'Bài toán không được cho phép';
    }
    if (b === 0) {
        return a;
    }
    return uocChungLN(b, a % b)
}

console.log(uocChungLN(1, "b"));
