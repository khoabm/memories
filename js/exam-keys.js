/* Đáp án đề N4 (bỏ phần nghe), đọc từ "ĐÁP ÁN JLPT N4 (update 10.4.2026).pdf" và "ĐÁP ÁN LĐ N4 - 01.pdf" (vị trí chữ bằng pdf.js).
   file: PDF đề đã cắt bỏ phần nghe, nằm trong flashcards/exams/ (dùng được cả online).
   groups: [nhãn, số câu đầu, chuỗi đáp án theo thứ tự câu]; pages: [trang đầu, trang cuối] trong file PDF đó. */
window.N4_EXAMS = {
  "12-2025": {
    title: "JLPT N4 · 12/2025",
    file: "exams/12-2025.pdf",
    dir: "11.N4 12-2025",
    pdf: "11.N4 12-2025  (260409).pdf",
    sections: [
      { id: "vocab", name: "Chữ・Từ vựng", pages: [1,4], groups: [["問題1", 1, "2143132"], ["問題2", 8, "44321"], ["問題3", 13, "23412234"], ["問題4–5", 21, "13142312"]] },
      { id: "gram", name: "Ngữ pháp", pages: [5,8], groups: [["問題1", 1, "2133141424312"], ["問題2–3", 14, "33121432"]] },
      { id: "read", name: "Đọc hiểu", pages: [9,14], groups: [["問題4–6", 22, "31314422"]] }
    ]
  },
  "7-2025": {
    title: "JLPT N4 · 7/2025",
    file: "exams/7-2025.pdf",
    dir: "10.N4 7-2025",
    pdf: "10.N4 7-2025  (260409).pdf",
    doubts: {"gram:10":"PDF ghi 2 (つれていってくれました), nhưng câu là 私は…父に… nên đúng ngữ pháp là 1 (つれていってもらいました)."},
    sections: [
      { id: "vocab", name: "Chữ・Từ vựng", pages: [1,4], groups: [["問題1", 1, "3412231"], ["問題2", 8, "23421"], ["問題3", 13, "42132144"], ["問題4–5", 21, "22331142"]] },
      { id: "gram", name: "Ngữ pháp", pages: [5,8], groups: [["問題1", 1, "4332442122234"], ["問題2–3", 14, "34111423"]] },
      { id: "read", name: "Đọc hiểu", pages: [9,14], groups: [["問題4–6", 22, "34413212"]] }
    ]
  },
  "7-2024": {
    title: "JLPT N4 · 7/2024",
    file: "exams/7-2024.pdf",
    dir: "9. N4 7-2024",
    pdf: "9. N4 7-2024.pdf",
    sections: [
      { id: "vocab", name: "Chữ・Từ vựng", pages: [1,4], groups: [["問題1", 1, "4332421"], ["問題2", 8, "21413"], ["問題3", 13, "22143341"], ["問題4–5", 21, "42133124"]] },
      { id: "gram", name: "Ngữ pháp", pages: [5,7], groups: [["問題1", 1, "4334123242311"], ["問題2–3", 14, "14232431"]] },
      { id: "read", name: "Đọc hiểu", pages: [8,12], groups: [["問題4–6", 22, "32143231"]] }
    ]
  },
  "12-2021": {
    title: "JLPT N4 · 12/2021",
    file: "exams/12-2021.pdf",
    dir: "8. N4 12-2021",
    pdf: "8.N4   12-2021.pdf",
    sections: [
      { id: "vocab", name: "Chữ・Từ vựng", pages: [1,4], groups: [["問題1", 1, "3442321"], ["問題2", 8, "43123"], ["問題3", 13, "12134324"], ["問題4–5", 21, "24214131"]] },
      { id: "gram", name: "Ngữ pháp", pages: [5,7], groups: [["問題1", 1, "3242424331141"], ["問題2–3", 14, "32312134"]] },
      { id: "read", name: "Đọc hiểu", pages: [8,12], groups: [["問題4–6", 22, "24114313"]] }
    ]
  },
  "7-2021": {
    title: "JLPT N4 · 7/2021",
    file: "exams/7-2021.pdf",
    dir: "7. N4 7-2021",
    pdf: "7.N4   7-2021.pdf",
    doubts: {"gram:12":"PDF ghi 4 (ところです), nhưng theo ngữ cảnh (A: 山田さんおそいですね → B: そうですね。電車がおくれている…) đáp án hợp lý hơn là 1 (のかもしれません)."},
    sections: [
      { id: "vocab", name: "Chữ・Từ vựng", pages: [1,4], groups: [["問題1", 1, "2132341"], ["問題2", 8, "24321"], ["問題3", 13, "33214241"], ["問題4–5", 21, "41344123"]] },
      { id: "gram", name: "Ngữ pháp", pages: [5,7], groups: [["問題1", 1, "2334314421241"], ["問題2–3", 14, "24142143"]] },
      { id: "read", name: "Đọc hiểu", pages: [8,11], groups: [["問題4–6", 22, "32431422"]] }
    ]
  },
  "2018": {
    title: "JLPT N4 · 2018",
    file: "exams/2018.pdf",
    dir: "6. N4 2018",
    pdf: "6.N4   2018.pdf",
    sections: [
      { id: "vocab", name: "Chữ・Từ vựng", pages: [1,4], groups: [["問題1", 1, "341243421"], ["問題2", 10, "234134"], ["問題3", 16, "1223214341"], ["問題4–5", 26, "2241331324"]] },
      { id: "gram", name: "Ngữ pháp", pages: [5,7], groups: [["問題1", 1, "342141342432312"], ["問題2–3", 16, "3231412441"]] },
      { id: "read", name: "Đọc hiểu", pages: [8,12], groups: [["問題4–6", 26, "2421422141"]] }
    ]
  },
  "7-2014": {
    title: "JLPT N4 · 7/2014",
    file: "exams/7-2014.pdf",
    dir: "5. N4 7-2014",
    pdf: "5.N4  7-2014.pdf",
    sections: [
      { id: "vocab", name: "Chữ・Từ vựng", pages: [1,5], groups: [["問題1", 1, "431241223"], ["問題2", 10, "321432"], ["問題3", 16, "2442314113"], ["問題4–5", 26, "2441321134"]] },
      { id: "gram", name: "Ngữ pháp", pages: [6,10], groups: [["問題1", 1, "231241233411234"], ["問題2–3", 16, "2341324312"]] },
      { id: "read", name: "Đọc hiểu", pages: [11,16], groups: [["問題4–6", 26, "1112432433"]] }
    ]
  },
  "12-2013": {
    title: "JLPT N4 · 12/2013",
    file: "exams/12-2013.pdf",
    dir: "4. N4 12-2013",
    pdf: "4.N4  12-2013.pdf",
    sections: [
      { id: "vocab", name: "Chữ・Từ vựng", pages: [1,5], groups: [["問題1", 1, "322411342"], ["問題2", 10, "143214"], ["問題3", 16, "1321234241"], ["問題4–5", 26, "2143244211"]] },
      { id: "gram", name: "Ngữ pháp", pages: [6,10], groups: [["問題1", 1, "314144242232131"], ["問題2–3", 16, "2133441132"]] },
      { id: "read", name: "Đọc hiểu", pages: [11,15], groups: [["問題4–6", 26, "2134212434"]] }
    ]
  },
  "7-2013": {
    title: "JLPT N4 · 7/2013",
    file: "exams/7-2013.pdf",
    dir: "3. N4 7-2013",
    pdf: "3.N4  7-2013.pdf",
    doubts: {"read:34":"Chưa kiểm được: bảng lịch trong đề bị mất bố cục khi đọc chữ, nên không đối chiếu được câu này."},
    sections: [
      { id: "vocab", name: "Chữ・Từ vựng", pages: [1,7], groups: [["問題1", 1, "243142311"], ["問題2", 10, "433341"], ["問題3", 16, "1231422212"], ["問題4–5", 26, "4131432432"]] },
      { id: "gram", name: "Ngữ pháp", pages: [8,11], groups: [["問題1", 1, "132344223312414"], ["問題2–3", 16, "1412131234"]] },
      { id: "read", name: "Đọc hiểu", pages: [12,19], groups: [["問題4–6", 26, "1324143324"]] }
    ]
  },
  "12-2012": {
    title: "JLPT N4 · 12/2012",
    file: "exams/12-2012.pdf",
    dir: "2. N4 12-2012",
    pdf: "2.N4  12-2012.pdf",
    sections: [
      { id: "vocab", name: "Chữ・Từ vựng", pages: [1,5], groups: [["問題1", 1, "114223124"], ["問題2", 10, "124441"], ["問題3", 16, "432243123"], ["問題4–5", 25, "3213243412"]] },
      { id: "gram", name: "Ngữ pháp", pages: [6,9], groups: [["問題1", 1, "341242312411342"], ["問題2–3", 16, "3243323214"]] },
      { id: "read", name: "Đọc hiểu", pages: [10,16], groups: [["問題4–6", 26, "4323244132"]] }
    ]
  },
  "2010": {
    title: "JLPT N4 · 2010",
    file: "exams/2010.pdf",
    dir: "1.N4 2010",
    pdf: "1.N4  2010.pdf",
    doubts: {"read:30":"PDF ghi 4. Theo đoạn văn (mới làm nên còn nhiều việc, vất vả) đáp án 3 (まだ仕事に慣れなかったから) có vẻ hợp lý hơn; chưa chắc."},
    sections: [
      { id: "vocab", name: "Chữ・Từ vựng", pages: [1,6], groups: [["問題1", 1, "234243411"], ["問題2", 10, "312432"], ["問題3", 16, "1423213341"], ["問題4–5", 26, "4113243212"]] },
      { id: "gram", name: "Ngữ pháp", pages: [7,10], groups: [["問題1", 1, "123312231434134"], ["問題2–3", 16, "4123424132"]] },
      { id: "read", name: "Đọc hiểu", pages: [11,17], groups: [["問題4–6", 26, "3411424234"]] }
    ]
  },
  "Luyện đề 01": {
    title: "Luyện đề N4-01",
    file: "exams/ld01.pdf",
    dir: "LĐ N4-01",
    pdf: "LĐ N4-01.pdf",
    doubts: {"read:29":"Chưa kiểm độc lập được (lựa chọn dạng bảng bị mất khi đọc chữ); đáp án theo PDF.","read:34":"Chưa kiểm độc lập được (cần xem hình hướng dẫn A/B/C); đáp án theo PDF.","read:35":"Chưa kiểm độc lập được (cần xem hình hướng dẫn A/B/C); đáp án theo PDF."},
    sections: [
      { id: "vocab", name: "Chữ・Từ vựng", pages: [1,6], groups: [["問題1", 1, "213311442"], ["問題2", 10, "313324"], ["問題3", 16, "2321314234"], ["問題4–5", 26, "4231241132"]] },
      { id: "gram", name: "Ngữ pháp", pages: [7,10], groups: [["問題1", 1, "314412433134214"], ["問題2–3", 16, "3312422142"]] },
      { id: "read", name: "Đọc hiểu", pages: [11,16], groups: [["問題4–6", 26, "2341144114"]] }
    ]
  }
};
