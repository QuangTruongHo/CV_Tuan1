document.addEventListener('DOMContentLoaded', () => {
    // Chức năng in CV
    const printButton = document.getElementById('print-button');
    if (printButton) {
        printButton.addEventListener('click', () => {
            window.print(); // Gọi hộp thoại in của trình duyệt
        });
    }
});