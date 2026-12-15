// Viết hàm giai thừa của 1 số nguyên
function giaiThua(n){
    if(n < 0){
        return 'Không xác định';
    }
    if(n === 0 || n === 1){
        return 1;
    }
    return n * giaiThua(n - 1)
}
console.log(giaiThua(5));
