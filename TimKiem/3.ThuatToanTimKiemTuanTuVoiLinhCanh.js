/*
* Tìm kiếm tuần tự với lính canh:
Tìm kiếm tuần tự có lính canh (Sentinel Linear Search) là một biến thể của tìm kiếm tuần tự, 
trong đó ta đặt giá trị cần tìm k vào cuối mảng và nó băng phần tử cần tìm (làm "lính canh")
để bỏ bớt điều kiện kiểm tra tràn biên (i < n) trong mỗi bước lặp.
*/
/*
Ví dụ: 
SentinelLinearSearch(A, n, K)
1  last = A[n]        // Lưu phần tử cuối
2  A[n] = K           // Đặt lính canh
3  i = 1
4  while A[i] != K
5      i = i + 1
6  if i < n
7      return i
8  return -1
*/
function SentinelLinearSearch(A, n, K){
    if (n <= 0) return -1;
    const lastIndex = n - 1;
    const last = A[lastIndex];
    A[lastIndex] = K;
    let i = 0;
    while(A[i] !== K){
        i++;
    }
    if(i < lastIndex || last === K){
        return i;
    }
    return -1
}