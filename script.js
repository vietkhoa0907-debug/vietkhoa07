(function () {
  "use strict";

  var boxes = document.querySelectorAll("#checklist input");
  var score = document.getElementById("score");
  var status = document.getElementById("status");

  function updateChecklist() {
    var done = 0;
    boxes.forEach(function (b) { if (b.checked) done++; });

    if (done === boxes.length) {
      score.classList.add("show");
      status.textContent = "Đủ hết rồi. Thuỳ Anh được 10 điểm hành trang!";
    } else {
      score.classList.remove("show");
      status.textContent = done > 0 ? "Còn " + (boxes.length - done) + " mục nữa thôi." : "";
    }
  }

  boxes.forEach(function (b) { b.addEventListener("change", updateChecklist); });

  var wishes = [
    "Bạn đã học đủ nhiều rồi. Giờ chỉ cần tin vào chính mình.",
    "Đọc kỹ đề, viết chắc tay, bình tĩnh là thắng một nửa.",
    "Câu nào khó cứ để lại, câu nào dễ làm thật cẩn thận.",
    "Kiến thức nằm sẵn trong đầu bạn rồi, cứ nhẹ nhàng lấy ra.",
    "Dù kết quả thế nào, bạn đã cố gắng hết mình và điều đó rất đáng tự hào.",
    "Chúc Thuỳ Anh trí nhớ thật tốt, tay viết thật nhanh và tâm trí thật yên.",
    "Mỗi trang giấy thi là một cơ hội để bạn toả sáng.",
    "Thi xong nhớ tự thưởng cho mình một món ngon nhé!"
  ];

  var wishText = document.getElementById("wishText");
  var wishBtn = document.getElementById("wishBtn");
  var current = 0;

  wishBtn.addEventListener("click", function () {
    var next;
    do { next = Math.floor(Math.random() * wishes.length); } while (next === current);
    current = next;
    wishText.textContent = wishes[current];
  });
})();
