/*
Đặt vấn đề
- Thiết kế thuật toán là vấn đề mang tính:
Kỹ thuật
Nghệ thuật
- Người thiết kế thuật toán cần có:
Kiến thức
Kinh nghiệm
Kỹ năng
- Thuật toán được thiết kế phải:
Đúng, đơn giản, dễ dung
Phù hợp với bộ nhớ của máy tính và có thời gian chạy hợp lý   
*/
// Module hóa:
/*
- Cấu trúc cây(cấu trúc phân cấp): chiến thuật: chia để trị

 */ 

/*
- 1 Số phương pháp thiết kế giải thuật:
+ Phương pháp trực tiếp
+ Phương pháp chia để trị
+ Phương pháp tham lam
+ Phương pháp quy hoạch động
+ Phương pháp quay lui
+ Phương pháp nhánh cận
*/

// Phân tích thuật toán: 
/*
Phân tích thuạt toán ổn hay không ổn: xem xét và chỉnh sửa thuật toán
Việc tối ưu thuật toán thường dựa trên: nơi gây mất thời gian nhất của thuật toán
+ Tối ưu hóa vòng lặp:
Điểm cần quan tâm đầu tiên
Cố gắng giảm các vòng lặp lồng nhau
Tăng số lệnh thực hiện trong lặp để giảm bước lặp
Tách các lệnh không phụ thuộc lặp để giảm số lượng các bước lặp

+ Tối ưu hóa điều kiện chọn
*/

// Timhs e^x
function tinh(s,x, n){
    let p = 1;
    for(let i = 1; i < n; i++){
       p = (p * x) / i;
       s += p; 
    }
    return s;
}
console.log(tinh(0, 2, 3));

// Bài: chuyển điểm từ số sang chữ
function chuyenDiem(diem){
    if(typeof diem !== 'number' || Number.isNaN(diem)){
        console.log('Điểm không hợp lệ');
        return null;
    };
    let xepLoai = '';
    if(diem < 0 || diem > 10){
        console.log("Điểm không hợp lệ");
        return null;
    }

    if(diem >= 8){
        xepLoai = 'Giỏi';
    }else if(diem < 8 && diem >= 6.5 ){
        xepLoai = 'Khá';
    }else if(diem < 6.5 && diem >= 5 ){
        xepLoai = 'Trung bình';
    }else if(diem < 5 && diem >= 0){
        xepLoai = 'Yếu';
    } else{
        console.log('Định dạng điểm không đúng!');
    }
    return xepLoai;
}
