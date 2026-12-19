// Tự sinh từ grade1Data..grade5Data — CHỈ chứa metadata (lớp / chương / tên bài),
// KHÔNG chứa nội dung slide để lần mở app đầu không phải tải ~1,24 MB dữ liệu bài học.
// Nội dung slides từng lớp được nạp lười qua dynamic import trong contentSource.js -> taiSlidesLop().
export const CURRICULUM_MANIFEST = [
  {
    "id": 1,
    "name": "Lớp 1",
    "ageRange": "6-7 tuổi",
    "icon": "🌱",
    "color": "#4facfe",
    "description": "Các số đến 100, phép cộng trừ trong phạm vi 10 và 100 (không nhớ), hình học, đo lường và thời gian",
    "chapters": [
      {
        "id": "g1-c1",
        "name": "Chủ đề 1: Các số từ 0 đến 10",
        "description": "Đếm, đọc, viết các số từ 0 đến 10; nhiều hơn, ít hơn, bằng nhau; so sánh số; tách và gộp số",
        "icon": "🔢",
        "color": "#4facfe",
        "lessons": [
          {
            "id": "g1-c1-l1",
            "title": "Bài 1: Tiết học đầu tiên",
            "description": "làm quen năm bạn học cùng bé và bốn phần trong mỗi bài học",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c1-l2",
            "title": "Bài 2: Các số 0, 1, 2, 3, 4, 5",
            "description": "đếm, đọc, viết các số 0, 1, 2, 3, 4, 5; đếm theo điều kiện",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c1-l4",
            "title": "Bài 3: Các số 6, 7, 8, 9, 10",
            "description": "đếm, đọc, viết các số 6, 7, 8, 9, 10; đếm trong tranh; đếm con vật 6 chân",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c1-l5",
            "title": "Bài 4: Luyện tập — chọn số và cho thêm cho đủ",
            "description": "chọn số thích hợp với số con vật; cho thêm để đủ số lượng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c1-l6",
            "title": "Bài 5: Nhiều hơn, ít hơn",
            "description": "so sánh số lượng bằng cách ghép đôi — nhiều hơn, ít hơn",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c1-l7",
            "title": "Bài 6: Bằng nhau",
            "description": "nhận biết hai nhóm có số lượng bằng nhau; nối hai nhóm bằng nhau",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c1-l8",
            "title": "Bài 7: So sánh số — dấu >, <, =",
            "description": "dấu lớn hơn, bé hơn, bằng nhau; so sánh theo mẫu; mê cung số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c1-l9",
            "title": "Bài 8: Mấy và mấy",
            "description": "gộp hai nhóm lại; tách một số thành hai phần",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c1-l10",
            "title": "Bài 9: Mấy và mấy trong phạm vi 10",
            "description": "bảng tách số 6 và 9; tách – gộp trong phạm vi 10",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c1-l11",
            "title": "Bài 10: Luyện tập chung",
            "description": "đếm trong tranh, tìm chậu hoa thích hợp, điền số còn thiếu, so sánh số lượng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c1-l12",
            "title": "Bài 11: Luyện tập chung (tiếp theo)",
            "description": "điền dấu, so sánh theo mẫu, đếm trong tranh cánh đồng, tách số 6 và 9",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g1-c2",
        "name": "Chủ đề 2: Làm quen với một số hình phẳng",
        "description": "Hình vuông, hình tròn, hình tam giác, hình chữ nhật; lắp ghép và xếp hình",
        "icon": "🔷",
        "color": "#f6c23e",
        "lessons": [
          {
            "id": "g1-c2-l1",
            "title": "Bài 1: Hình vuông",
            "description": "Nhận biết hình vuông và các vật có dạng hình vuông",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c2-l2",
            "title": "Bài 2: Hình tròn",
            "description": "Nhận biết hình tròn và các vật có dạng hình tròn",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c2-l3",
            "title": "Bài 3: Hình tam giác",
            "description": "Nhận biết hình tam giác và các vật có dạng hình tam giác",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c2-l4",
            "title": "Bài 4: Hình chữ nhật",
            "description": "Nhận biết hình chữ nhật và phân biệt với hình vuông",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c2-l5",
            "title": "Bài 5: Nhận biết các hình trong đồ vật quanh em",
            "description": "Tìm các hình đã học trong đồ vật thực tế",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c2-l6",
            "title": "Bài 6: Thực hành lắp ghép, xếp hình",
            "description": "Dùng các hình đã học để xếp thành hình mới",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c2-l7",
            "title": "Bài 7: Đếm hình trong một hình vẽ",
            "description": "Đếm số hình đã học có trong một hình ghép",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c2-l8",
            "title": "Bài 8: Luyện tập chung chủ đề 2",
            "description": "Ôn tập bốn hình phẳng đã học",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g1-c3",
        "name": "Chủ đề 3: Phép cộng, phép trừ trong phạm vi 10",
        "description": "Phép cộng, phép trừ trong phạm vi 10; bảng cộng, bảng trừ; số 0 trong phép tính",
        "icon": "➕",
        "color": "#ff8a65",
        "lessons": [
          {
            "id": "g1-c3-l1",
            "title": "Bài 1: Làm quen với phép cộng và dấu cộng",
            "description": "Nhận biết phép cộng nghĩa là gộp lại và thêm vào",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l2",
            "title": "Bài 2: Cộng bằng cách đếm tiếp",
            "description": "Dùng cách đếm tiếp để tìm kết quả phép cộng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l3",
            "title": "Bài 3: Đổi chỗ hai số trong phép cộng",
            "description": "Nhận biết đổi chỗ hai số hạng thì kết quả không đổi",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l4",
            "title": "Bài 4: Số 0 trong phép cộng",
            "description": "Nhận biết cộng với 0 thì kết quả không đổi",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l5",
            "title": "Bài 5: Làm quen với phép trừ và dấu trừ",
            "description": "Nhận biết phép trừ nghĩa là bớt đi, lấy đi",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l6",
            "title": "Bài 6: Trừ bằng cách đếm lùi",
            "description": "Dùng cách đếm lùi để tìm kết quả phép trừ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l7",
            "title": "Bài 7: Số 0 trong phép trừ",
            "description": "Nhận biết trừ đi 0 và trừ hai số bằng nhau",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l8",
            "title": "Bài 8: Bảng cộng trong phạm vi 10",
            "description": "Học thuộc bảng cộng trong phạm vi 10",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l9",
            "title": "Bài 9: Bảng trừ trong phạm vi 10",
            "description": "Học thuộc bảng trừ trong phạm vi 10",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l10",
            "title": "Bài 10: Quan hệ giữa phép cộng và phép trừ",
            "description": "Nhận biết cộng và trừ là hai phép tính ngược nhau",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l11",
            "title": "Bài 11: Tìm số còn thiếu trong phép tính",
            "description": "Tìm số hạng còn thiếu trong phép cộng đơn giản",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l12",
            "title": "Bài 12: Bài toán có lời văn — thêm vào, bớt đi",
            "description": "Giải bài toán đơn giản có thêm vào hoặc bớt đi",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l13",
            "title": "Bài 13: Luyện tập cộng trừ trong phạm vi 10",
            "description": "Luyện tập tổng hợp cộng trừ trong phạm vi 10",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c3-l14",
            "title": "Bài 14: Luyện tập chung chủ đề 3",
            "description": "Ôn tập toàn bộ phép cộng, phép trừ trong phạm vi 10",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g1-c4",
        "name": "Chủ đề 4: Làm quen với một số hình khối",
        "description": "Khối lập phương, khối hộp chữ nhật; vị trí và định hướng trong không gian",
        "icon": "🧊",
        "color": "#8e7cc3",
        "lessons": [
          {
            "id": "g1-c4-l1",
            "title": "Bài 1: Khối lập phương",
            "description": "nhận biết khối lập phương — hộp quà, con xúc xắc",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c4-l2",
            "title": "Bài 2: Khối hộp chữ nhật",
            "description": "nhận biết khối hộp chữ nhật — hộp bánh, viên gạch, bao diêm",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c4-l3",
            "title": "Bài 3: Phân biệt hai khối",
            "description": "phân biệt khối lập phương và khối hộp chữ nhật — lâu đài bạn Mai, chữ T–H–C",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c4-l4",
            "title": "Bài 4: Vị trí — trên, dưới, trước, sau",
            "description": "vị trí trên – dưới – trước – sau; búp bê & mèo, ba chú thỏ, đoàn tàu, đèn giao thông",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c4-l5",
            "title": "Bài 5: Vị trí — trái, phải",
            "description": "vị trí TRÁI – PHẢI; thỏ & rùa, hàng Mai – Nam – Rô-bốt; tay trái, tay phải",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c4-l6",
            "title": "Bài 6: Định hướng trong không gian",
            "description": "mô tả vị trí đồ vật; phần luyện tập",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c4-l7",
            "title": "Bài 7: Luyện tập chung chủ đề 4",
            "description": "luyện tập chung — 4 hoạt động ôn tập",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g1-c5",
        "name": "Chủ đề 5: Ôn tập học kì 1",
        "description": "Ôn tập các số trong phạm vi 10, phép cộng trừ trong phạm vi 10 và hình học",
        "icon": "📖",
        "color": "#90be6d",
        "lessons": [
          {
            "id": "g1-c5-l1",
            "title": "Bài 1: Ôn tập các số trong phạm vi 10",
            "description": "Ôn lại đọc, viết, đếm và tách gộp các số đến 10",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c5-l2",
            "title": "Bài 2: Ôn tập so sánh số",
            "description": "Ôn lại so sánh số và nhiều hơn, ít hơn, bằng nhau",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c5-l3",
            "title": "Bài 3: Ôn tập phép cộng, phép trừ trong phạm vi 10",
            "description": "Ôn lại bảng cộng, bảng trừ trong phạm vi 10 để chuẩn bị thi học kì 1",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c5-l4",
            "title": "Bài 4: Ôn tập hình học",
            "description": "Ôn lại hình phẳng và hình khối đã học",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c5-l5",
            "title": "Bài 5: Ôn tập vị trí trong không gian",
            "description": "Ôn lại trên dưới, trước sau, trái phải",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c5-l6",
            "title": "Bài 6: Ôn tập chung học kì 1",
            "description": "Ôn tập tổng hợp toàn bộ học kì 1 lớp 1",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g1-c6",
        "name": "Chủ đề 6: Các số đến 100",
        "description": "Số có hai chữ số, so sánh số có hai chữ số, bảng các số từ 1 đến 100",
        "icon": "💯",
        "color": "#4361ee",
        "lessons": [
          {
            "id": "g1-c6-l1",
            "title": "Bài 1: Mười và một chục",
            "description": "Nhận biết 10 đơn vị gộp lại thành 1 chục",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c6-l2",
            "title": "Bài 2: Các số từ 11 đến 20",
            "description": "Đọc, viết các số từ 11 đến 20",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c6-l3",
            "title": "Bài 3: Các số tròn chục",
            "description": "Nhận biết các số tròn chục từ 10 đến 100",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c6-l4",
            "title": "Bài 4: Hàng chục và hàng đơn vị",
            "description": "Phân biệt chữ số hàng chục và chữ số hàng đơn vị",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c6-l5",
            "title": "Bài 5: Đọc và viết số có hai chữ số",
            "description": "Đọc, viết số có hai chữ số theo chục và đơn vị",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c6-l6",
            "title": "Bài 6: So sánh số có hai chữ số",
            "description": "Nhận biết số nào lớn hơn, số nào bé hơn khi cả hai số đều có hai chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c6-l7",
            "title": "Bài 7: Số lớn nhất, số bé nhất",
            "description": "Tìm số lớn nhất và số bé nhất trong một nhóm số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c6-l8",
            "title": "Bài 8: Số liền trước, số liền sau",
            "description": "Tìm số liền trước và liền sau của số có hai chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c6-l9",
            "title": "Bài 9: Bảng các số từ 1 đến 100",
            "description": "Làm quen bảng 100 số và quy luật các hàng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c6-l10",
            "title": "Bài 10: Đếm thêm, đếm lùi trên bảng 100 số",
            "description": "Đếm thêm 1, thêm 10 và đếm lùi trên bảng số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c6-l11",
            "title": "Bài 11: Tìm số còn thiếu trong dãy số",
            "description": "Điền số còn thiếu vào dãy số theo quy luật",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c6-l12",
            "title": "Bài 12: Luyện tập chung chủ đề 6",
            "description": "Ôn tập các số đến 100",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g1-c7",
        "name": "Chủ đề 7: Độ dài và đo độ dài",
        "description": "Dài hơn ngắn hơn; đơn vị đo độ dài xăng-ti-mét; thực hành ước lượng và đo",
        "icon": "📏",
        "color": "#ef476f",
        "lessons": [
          {
            "id": "g1-c7-l1",
            "title": "Bài 1: Dài hơn, ngắn hơn",
            "description": "So sánh độ dài của hai vật bằng cách nhìn trực tiếp",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c7-l9",
            "title": "Bài 2: Cao hơn, thấp hơn",
            "description": "So sánh chiều cao của hai vật bằng cách đặt cùng một mặt phẳng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c7-l2",
            "title": "Bài 3: So sánh độ dài gián tiếp qua vật trung gian",
            "description": "So sánh độ dài khi không đặt được hai vật cạnh nhau",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c7-l3",
            "title": "Bài 4: Xăng-ti-mét — đơn vị đo độ dài",
            "description": "Nhận biết đơn vị xăng-ti-mét và thước có vạch chia",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c7-l4",
            "title": "Bài 5: Dùng thước kẻ đo độ dài",
            "description": "Đặt thước và đọc số đo độ dài của vật",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c7-l5",
            "title": "Bài 6: Vẽ đoạn thẳng có độ dài cho trước",
            "description": "Dùng thước vẽ đoạn thẳng dài đúng số xăng-ti-mét",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c7-l6",
            "title": "Bài 7: Thực hành ước lượng và đo độ dài",
            "description": "Ước lượng độ dài trước rồi đo để kiểm tra",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c7-l7",
            "title": "Bài 8: Đo độ dài bằng gang tay, bước chân",
            "description": "Đo độ dài bằng các đơn vị không chính thức",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c7-l8",
            "title": "Bài 9: Luyện tập chung chủ đề 7",
            "description": "Ôn tập so sánh và đo độ dài",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g1-c8",
        "name": "Chủ đề 8: Phép cộng, phép trừ (không nhớ) trong phạm vi 100",
        "description": "Cộng trừ số có hai chữ số với số có một chữ số và với số có hai chữ số — KHÔNG nhớ",
        "icon": "🔢",
        "color": "#118ab2",
        "lessons": [
          {
            "id": "g1-c8-l1",
            "title": "Bài 1: Phép cộng số có hai chữ số với số có một chữ số",
            "description": "Đặt tính và cộng dạng 25 + 4 (không nhớ)",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c8-l2",
            "title": "Bài 2: Luyện tập cộng hai chữ số với một chữ số",
            "description": "Luyện tập cộng dạng 25 + 4 và giải bài toán",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c8-l3",
            "title": "Bài 3: Phép cộng số có hai chữ số với số có hai chữ số",
            "description": "Đặt tính và cộng dạng 32 + 14 (không nhớ)",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c8-l4",
            "title": "Bài 4: Luyện tập cộng hai số có hai chữ số",
            "description": "Luyện tập cộng hai số có hai chữ số trong bài toán",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c8-l5",
            "title": "Bài 5: Phép trừ số có hai chữ số cho số có một chữ số",
            "description": "Đặt tính và trừ dạng 39 − 5 (không mượn)",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c8-l6",
            "title": "Bài 6: Luyện tập trừ hai chữ số cho một chữ số",
            "description": "Luyện tập trừ dạng 39 − 5 và giải bài toán",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c8-l7",
            "title": "Bài 7: Phép trừ số có hai chữ số cho số có hai chữ số",
            "description": "Đặt tính và trừ dạng 57 − 23 (không mượn)",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c8-l8",
            "title": "Bài 8: Luyện tập trừ hai số có hai chữ số",
            "description": "Luyện tập trừ hai số có hai chữ số trong bài toán",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c8-l9",
            "title": "Bài 9: Tính nhẩm cộng trừ trong phạm vi 100",
            "description": "Tính nhẩm nhanh các phép cộng trừ đơn giản",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c8-l10",
            "title": "Bài 10: Bài toán có lời văn — phép cộng",
            "description": "Giải bài toán có lời văn dùng phép cộng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c8-l11",
            "title": "Bài 11: Bài toán có lời văn — phép trừ",
            "description": "Giải bài toán có lời văn dùng phép trừ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c8-l12",
            "title": "Bài 12: Luyện tập chung chủ đề 8",
            "description": "Ôn tập cộng trừ không nhớ trong phạm vi 100",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g1-c9",
        "name": "Chủ đề 9: Thời gian. Giờ và lịch",
        "description": "Xem giờ đúng trên đồng hồ, các ngày trong tuần, thực hành xem lịch",
        "icon": "🕐",
        "color": "#f4a261",
        "lessons": [
          {
            "id": "g1-c9-l1",
            "title": "Bài 1: Làm quen với mặt đồng hồ",
            "description": "Nhận biết các số và hai kim trên mặt đồng hồ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c9-l2",
            "title": "Bài 2: Xem giờ đúng trên đồng hồ",
            "description": "Đọc giờ đúng khi kim dài chỉ số 12",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c9-l3",
            "title": "Bài 3: Các buổi trong ngày",
            "description": "Nhận biết buổi sáng, trưa, chiều, tối gắn với giờ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c9-l4",
            "title": "Bài 4: Thực hành xem giờ đúng",
            "description": "Luyện đọc giờ đúng trong các tình huống thực tế",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c9-l5",
            "title": "Bài 5: Các ngày trong tuần",
            "description": "Nhận biết một tuần có 7 ngày và tên các ngày",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c9-l6",
            "title": "Bài 6: Hôm nay, ngày mai, hôm qua",
            "description": "Phân biệt hôm qua, hôm nay và ngày mai",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c9-l7",
            "title": "Bài 7: Làm quen với tờ lịch",
            "description": "Nhận biết các thông tin trên tờ lịch tháng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c9-l8",
            "title": "Bài 8: Xem lịch — tìm ngày trong tháng",
            "description": "Tìm một ngày bất kì trên tờ lịch và biết đó là thứ mấy",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c9-l9",
            "title": "Bài 9: Thực hành và luyện tập chung chủ đề 9",
            "description": "Ôn tập xem giờ, các ngày trong tuần và xem lịch",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g1-c10",
        "name": "Chủ đề 10: Ôn tập cuối năm",
        "description": "Ôn tập số và phép tính trong phạm vi 10 và 100, hình học, đo lường và thời gian",
        "icon": "🎓",
        "color": "#06d6a0",
        "lessons": [
          {
            "id": "g1-c10-l1",
            "title": "Bài 1: Ôn tập các số trong phạm vi 10",
            "description": "Ôn lại đếm, so sánh và tách gộp các số đến 10",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c10-l2",
            "title": "Bài 2: Ôn tập phép cộng, phép trừ trong phạm vi 10",
            "description": "Ôn lại bảng cộng, bảng trừ trong phạm vi 10 trước khi lên lớp 2",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c10-l3",
            "title": "Bài 3: Ôn tập các số trong phạm vi 100",
            "description": "Ôn lại số có hai chữ số, so sánh và số liền trước liền sau",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c10-l4",
            "title": "Bài 4: Ôn tập phép cộng, phép trừ trong phạm vi 100",
            "description": "Ôn lại cộng trừ (không nhớ) số có hai chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c10-l5",
            "title": "Bài 5: Ôn tập hình học",
            "description": "Ôn tập hình phẳng, hình khối và vị trí",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c10-l6",
            "title": "Bài 6: Ôn tập đo độ dài",
            "description": "Ôn tập so sánh độ dài và đo bằng xăng-ti-mét",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c10-l7",
            "title": "Bài 7: Ôn tập thời gian — giờ và lịch",
            "description": "Ôn tập xem giờ đúng, các ngày trong tuần và xem lịch",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c10-l8",
            "title": "Bài 8: Ôn tập chung cuối năm",
            "description": "Ôn tập tổng hợp toàn bộ chương trình Lớp 1",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g1-c10-l9",
            "title": "Bài 9: Luyện đề cuối năm Lớp 1",
            "description": "Luyện tập dạng đề kiểm tra cuối năm",
            "type": "learn",
            "slides": []
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "name": "Lớp 2",
    "ageRange": "7-8 tuổi",
    "icon": "🌿",
    "color": "#51CF66",
    "description": "Số đến 1000, cộng trừ có nhớ, phép nhân chia với bảng nhân 2 và 5, đo lường, hình học",
    "chapters": [
      {
        "id": "g2-c1",
        "name": "Chủ đề 1: Ôn tập và bổ sung",
        "description": "Ôn tập số đến 100, tia số và số liền trước - liền sau, thành phần của phép cộng phép trừ, hơn kém nhau bao nhiêu",
        "icon": "🔄",
        "color": "#4facfe",
        "lessons": [
          {
            "id": "g2-c1-l1",
            "title": "Bài 1: Ôn tập các số đến 100",
            "description": "Nhận biết số có hai chữ số gồm hàng chục và hàng đơn vị",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c1-l2",
            "title": "Bài 2: So sánh các số có hai chữ số",
            "description": "Ôn lại cách so sánh hai số có hai chữ số và dùng đúng dấu >, <, =",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c1-l3",
            "title": "Bài 3: Tia số",
            "description": "Nhận biết tia số và điền số còn thiếu trên tia số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c1-l4",
            "title": "Bài 4: Số liền trước, số liền sau",
            "description": "Tìm số liền trước và số liền sau của một số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c1-l5",
            "title": "Bài 5: Thành phần của phép cộng",
            "description": "Gọi tên số hạng và tổng trong phép cộng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c1-l6",
            "title": "Bài 6: Thành phần của phép trừ",
            "description": "Gọi tên số bị trừ, số trừ và hiệu",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c1-l7",
            "title": "Bài 7: Hơn, kém nhau bao nhiêu",
            "description": "Giải bài toán so sánh hai số hơn kém nhau bao nhiêu",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c1-l8",
            "title": "Bài 8: Đặt tính cộng, trừ (không nhớ) trong phạm vi 100",
            "description": "Đặt tính thẳng cột và tính cộng trừ không nhớ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c1-l9",
            "title": "Bài 9: Luyện tập chung chủ đề 1",
            "description": "Ôn lại số đến 100, thành phần phép tính và cộng trừ không nhớ",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c2",
        "name": "Chủ đề 2: Phép cộng, phép trừ trong phạm vi 20",
        "description": "Phép cộng, phép trừ qua 10; bảng cộng, bảng trừ qua 10; bài toán về thêm, bớt, nhiều hơn, ít hơn",
        "icon": "➕",
        "color": "#f6c23e",
        "lessons": [
          {
            "id": "g2-c2-l1",
            "title": "Bài 1: Phép cộng (qua 10) trong phạm vi 20",
            "description": "Nhận biết phép cộng có kết quả vượt qua 10",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c2-l2",
            "title": "Bài 2: Tách số để cộng qua 10",
            "description": "Tách số hạng thứ hai thành hai phần để cộng cho đủ 10",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c2-l3",
            "title": "Bài 3: Bảng cộng (qua 10)",
            "description": "Lập bảng cộng các số có kết quả lớn hơn 10",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c2-l4",
            "title": "Bài 4: Luyện tập phép cộng qua 10",
            "description": "Tính nhẩm và tìm số còn thiếu trong phép cộng qua 10",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c2-l5",
            "title": "Bài 5: Bài toán về thêm một số đơn vị",
            "description": "Giải bài toán có từ khóa thêm, được cho thêm",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c2-l6",
            "title": "Bài 6: Bài toán về bớt một số đơn vị",
            "description": "Giải bài toán có từ khóa bớt, lấy đi, còn lại",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c2-l7",
            "title": "Bài 7: Luyện tập chung phép cộng, phép trừ qua 10",
            "description": "Luyện tập tổng hợp cộng và trừ trong phạm vi 20",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c2-l8",
            "title": "Bài 8: Phép trừ (qua 10) trong phạm vi 20",
            "description": "Thực hiện phép trừ có mượn 10",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c2-l9",
            "title": "Bài 9: Bảng trừ (qua 10)",
            "description": "Lập bảng trừ có kết quả trong phạm vi 20",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c2-l10",
            "title": "Bài 10: Luyện tập phép trừ qua 10",
            "description": "Tính nhẩm trừ qua 10 và tìm số còn thiếu",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c2-l11",
            "title": "Bài 11: Bài toán về nhiều hơn, ít hơn một số đơn vị",
            "description": "Giải bài toán so sánh nhiều hơn, ít hơn",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c2-l12",
            "title": "Bài 12: Luyện tập chung chủ đề 2",
            "description": "Ôn tập cộng trừ qua 10 và các bài toán có lời văn",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c3",
        "name": "Chủ đề 3: Làm quen với khối lượng, dung tích",
        "description": "Ki-lô-gam, lít và thực hành đo khối lượng, dung tích",
        "icon": "⚖️",
        "color": "#38b6ff",
        "lessons": [
          {
            "id": "g2-c3-l1",
            "title": "Bài 1: Ki-lô-gam (kg) — đơn vị đo khối lượng",
            "description": "Nhận biết đơn vị ki-lô-gam và cách viết tắt",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c3-l2",
            "title": "Bài 2: Đọc số đo trên cân",
            "description": "Đọc số đo khối lượng trên cân đĩa và cân đồng hồ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c3-l3",
            "title": "Bài 3: Lít (l) — đơn vị đo dung tích",
            "description": "Nhận biết lít và dùng lít để đo sức chứa",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c3-l4",
            "title": "Bài 4: Đọc số đo dung tích",
            "description": "Đọc và viết số đo dung tích, so sánh các số đo",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c3-l5",
            "title": "Bài 5: Thực hành và trải nghiệm với ki-lô-gam, lít",
            "description": "Ước lượng và giải bài toán có đơn vị kg, l",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c3-l6",
            "title": "Bài 6: Luyện tập chung chủ đề 3",
            "description": "Ôn tập ki-lô-gam và lít",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c4",
        "name": "Chủ đề 4: Phép cộng, phép trừ (có nhớ) trong phạm vi 100",
        "description": "Cộng trừ có nhớ số có hai chữ số với số có một chữ số và với số có hai chữ số",
        "icon": "🔢",
        "color": "#ff8a65",
        "lessons": [
          {
            "id": "g2-c4-l1",
            "title": "Bài 1: Phép cộng (có nhớ) số có hai chữ số với số có một chữ số",
            "description": "Đặt tính và cộng có nhớ dạng 27 + 5",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c4-l2",
            "title": "Bài 2: Luyện tập cộng có nhớ (hai chữ số với một chữ số)",
            "description": "Luyện tập cộng có nhớ dạng 36 + 8, 45 + 9",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c4-l3",
            "title": "Bài 3: Phép cộng (có nhớ) số có hai chữ số với số có hai chữ số",
            "description": "Đặt tính và cộng có nhớ dạng 38 + 25",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c4-l4",
            "title": "Bài 4: Luyện tập cộng có nhớ (hai chữ số với hai chữ số)",
            "description": "Luyện tập cộng có nhớ và giải bài toán có lời văn",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c4-l5",
            "title": "Bài 5: Luyện tập chung phép cộng có nhớ",
            "description": "Ôn tập các dạng cộng có nhớ trong phạm vi 100",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c4-l6",
            "title": "Bài 6: Phép trừ (có nhớ) số có hai chữ số cho số có một chữ số",
            "description": "Đặt tính và trừ có mượn dạng 32 − 7",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c4-l7",
            "title": "Bài 7: Luyện tập trừ có nhớ (hai chữ số cho một chữ số)",
            "description": "Luyện tập trừ có nhớ và giải bài toán có lời văn",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c4-l8",
            "title": "Bài 8: Phép trừ (có nhớ) số có hai chữ số cho số có hai chữ số",
            "description": "Đặt tính và trừ có mượn dạng 52 − 27",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c4-l9",
            "title": "Bài 9: Luyện tập chung phép trừ có nhớ",
            "description": "Ôn tập các dạng trừ có nhớ trong phạm vi 100",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c4-l10",
            "title": "Bài 10: Ôn tập chung chủ đề 4",
            "description": "Ôn tập cộng trừ có nhớ trong phạm vi 100, kèm bài toán có lời văn",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c5",
        "name": "Chủ đề 5: Làm quen với hình phẳng",
        "description": "Điểm, đoạn thẳng, đường thẳng, đường cong, ba điểm thẳng hàng, đường gấp khúc, hình tứ giác",
        "icon": "📐",
        "color": "#8e7cc3",
        "lessons": [
          {
            "id": "g2-c5-l1",
            "title": "Bài 1: Điểm và đoạn thẳng",
            "description": "Nhận biết điểm, đoạn thẳng và cách gọi tên",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c5-l2",
            "title": "Bài 2: Đường thẳng và đường cong",
            "description": "Phân biệt đường thẳng, đoạn thẳng và đường cong",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c5-l3",
            "title": "Bài 3: Ba điểm thẳng hàng",
            "description": "Nhận biết ba điểm cùng nằm trên một đường thẳng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c5-l4",
            "title": "Bài 4: Đường gấp khúc",
            "description": "Nhận biết đường gấp khúc và gọi tên đường gấp khúc",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c5-l5",
            "title": "Bài 5: Tính độ dài đường gấp khúc",
            "description": "Tính độ dài đường gấp khúc bằng tổng các đoạn thẳng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c5-l6",
            "title": "Bài 6: Hình tứ giác",
            "description": "Nhận biết hình tứ giác và các đặc điểm của nó",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c5-l7",
            "title": "Bài 7: Thực hành vẽ đoạn thẳng, gấp cắt ghép hình",
            "description": "Dùng thước vẽ đoạn thẳng có độ dài cho trước",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c5-l8",
            "title": "Bài 8: Luyện tập chung chủ đề 5",
            "description": "Ôn tập điểm, đoạn thẳng, ba điểm thẳng hàng, đường gấp khúc, tứ giác",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c6",
        "name": "Chủ đề 6: Ngày - giờ, giờ - phút, ngày - tháng",
        "description": "Xem đồng hồ, xem lịch, ngày tháng và các ngày trong tuần",
        "icon": "🕐",
        "color": "#f4a261",
        "lessons": [
          {
            "id": "g2-c6-l1",
            "title": "Bài 1: Ngày và giờ",
            "description": "Nhận biết một ngày có 24 giờ và các buổi trong ngày",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c6-l2",
            "title": "Bài 2: Giờ và phút",
            "description": "Nhận biết một giờ có 60 phút và kim phút",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c6-l3",
            "title": "Bài 3: Xem đồng hồ chỉ giờ và phút",
            "description": "Đọc giờ đúng, giờ rưỡi và giờ hơn 15 phút",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c6-l4",
            "title": "Bài 4: Ngày và tháng",
            "description": "Nhận biết một năm có 12 tháng và số ngày trong mỗi tháng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c6-l5",
            "title": "Bài 5: Xem lịch",
            "description": "Đọc ngày, thứ trong tờ lịch tháng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c6-l6",
            "title": "Bài 6: Thực hành xem đồng hồ, xem lịch",
            "description": "Vận dụng xem đồng hồ và xem lịch vào tình huống thực tế",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c6-l7",
            "title": "Bài 7: Luyện tập chung chủ đề 6",
            "description": "Ôn tập ngày giờ, giờ phút, ngày tháng",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c7",
        "name": "Chủ đề 7: Ôn tập học kì 1",
        "description": "Ôn tập phép cộng trừ trong phạm vi 20 và 100, hình phẳng, đo lường",
        "icon": "📖",
        "color": "#90be6d",
        "lessons": [
          {
            "id": "g2-c7-l1",
            "title": "Bài 1: Ôn tập phép cộng, phép trừ trong phạm vi 20",
            "description": "Ôn lại cộng trừ qua 10 và bảng cộng, bảng trừ trong phạm vi 20",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c7-l2",
            "title": "Bài 2: Ôn tập phép cộng, phép trừ trong phạm vi 100",
            "description": "Ôn lại cộng trừ có nhớ và không nhớ trong phạm vi 100",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c7-l3",
            "title": "Bài 3: Ôn tập hình phẳng",
            "description": "Ôn lại đoạn thẳng, đường gấp khúc, hình tứ giác",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c7-l4",
            "title": "Bài 4: Ôn tập đo lường",
            "description": "Ôn lại ki-lô-gam, lít, đề-xi-mét, xăng-ti-mét",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c7-l5",
            "title": "Bài 5: Ôn tập xem đồng hồ, xem lịch",
            "description": "Ôn lại cách đọc giờ và đọc lịch",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c7-l6",
            "title": "Bài 6: Ôn tập chung học kì 1",
            "description": "Ôn tập tổng hợp toàn bộ học kì 1",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c8",
        "name": "Chủ đề 8: Phép nhân, phép chia",
        "description": "Phép nhân, thừa số và tích, bảng nhân 2, bảng nhân 5, phép chia, số bị chia - số chia - thương, bảng chia 2, bảng chia 5",
        "icon": "✖️",
        "color": "#e76f51",
        "lessons": [
          {
            "id": "g2-c8-l1",
            "title": "Bài 1: Phép nhân là gì?",
            "description": "Nhận biết phép nhân là cách viết gọn của tổng các số hạng bằng nhau",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l2",
            "title": "Bài 2: Viết phép nhân từ tổng các số hạng bằng nhau",
            "description": "Chuyển tổng các số hạng bằng nhau thành phép nhân và ngược lại",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l3",
            "title": "Bài 3: Thừa số và Tích",
            "description": "Gọi tên đúng các thành phần của phép nhân",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l4",
            "title": "Bài 4: Bảng nhân 2 (từ 2 × 1 đến 2 × 5)",
            "description": "Lập và học thuộc nửa đầu bảng nhân 2",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l5",
            "title": "Bài 5: Bảng nhân 2 (từ 2 × 6 đến 2 × 10)",
            "description": "Hoàn thành bảng nhân 2 và thuộc cả bảng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l6",
            "title": "Bài 6: Luyện tập bảng nhân 2",
            "description": "Vận dụng bảng nhân 2 vào tìm thừa số, tích và giải toán",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l7",
            "title": "Bài 7: Bảng nhân 5 (từ 5 × 1 đến 5 × 5)",
            "description": "Lập và học thuộc nửa đầu bảng nhân 5",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l8",
            "title": "Bài 8: Bảng nhân 5 (từ 5 × 6 đến 5 × 10)",
            "description": "Hoàn thành bảng nhân 5 và thuộc cả bảng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l9",
            "title": "Bài 9: Luyện tập bảng nhân 5. Hai lần năm bằng năm lần hai",
            "description": "Luyện bảng nhân 5 và nhận biết 2 × 5 = 5 × 2",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l10",
            "title": "Bài 10: Phép chia là gì?",
            "description": "Nhận biết phép chia qua chia đều thành các phần bằng nhau",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l11",
            "title": "Bài 11: Số bị chia – Số chia – Thương",
            "description": "Gọi tên đúng các thành phần của phép chia",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l12",
            "title": "Bài 12: Từ một phép nhân viết được hai phép chia",
            "description": "Lập hai phép chia từ một phép nhân đã biết",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l13",
            "title": "Bài 13: Bảng chia 2",
            "description": "Lập bảng chia 2 từ bảng nhân 2 và học thuộc",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l14",
            "title": "Bài 14: Bảng chia 5",
            "description": "Lập bảng chia 5 từ bảng nhân 5 và học thuộc",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l15",
            "title": "Bài 15: Luyện tập chung phép nhân, phép chia",
            "description": "Vận dụng cả bốn bảng nhân chia 2 và 5 vào giải toán",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c8-l16",
            "title": "Bài 16: Thử thách - Trò chơi xúc xắc và ô ăn quan",
            "description": "Luyện tập trò chơi hóa phép nhân, phép chia 2 và 5",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c9",
        "name": "Chủ đề 9: Làm quen với hình khối",
        "description": "Khối trụ, khối cầu và nhận biết các vật có dạng khối trụ, khối cầu",
        "icon": "🥫",
        "color": "#6a994e",
        "lessons": [
          {
            "id": "g2-c9-l1",
            "title": "Bài 1: Khối trụ",
            "description": "Nhận biết khối trụ và các vật có dạng khối trụ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c9-l2",
            "title": "Bài 2: Khối cầu",
            "description": "Nhận biết khối cầu và các vật có dạng khối cầu",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c9-l3",
            "title": "Bài 3: So sánh khối trụ và khối cầu",
            "description": "Phân biệt khối trụ với khối cầu qua khả năng lăn và xếp chồng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c9-l4",
            "title": "Bài 4: Luyện tập chung chủ đề 9",
            "description": "Ôn tập khối trụ và khối cầu",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c10",
        "name": "Chủ đề 10: Các số trong phạm vi 1 000",
        "description": "Đơn vị, chục, trăm, nghìn; các số tròn trăm, tròn chục; số có ba chữ số; so sánh và viết số thành tổng",
        "icon": "💯",
        "color": "#4361ee",
        "lessons": [
          {
            "id": "g2-c10-l1",
            "title": "Bài 1: Đơn vị, chục, trăm",
            "description": "Nhận biết quan hệ giữa đơn vị, chục và trăm",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c10-l2",
            "title": "Bài 2: Nghìn và số 1000",
            "description": "Nhận biết 10 trăm bằng 1 nghìn và số 1000",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c10-l3",
            "title": "Bài 3: Các số tròn trăm",
            "description": "Đọc, viết và nhận biết các số tròn trăm",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c10-l4",
            "title": "Bài 4: Các số tròn chục",
            "description": "Đọc, viết và nhận biết các số tròn chục",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c10-l5",
            "title": "Bài 5: So sánh các số tròn trăm, tròn chục",
            "description": "So sánh các số tròn trăm và tròn chục theo hàng trăm, hàng chục",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c10-l6",
            "title": "Bài 6: Số có ba chữ số",
            "description": "Nhận biết cấu tạo số có ba chữ số gồm trăm, chục, đơn vị",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c10-l7",
            "title": "Bài 7: Đọc và viết số có ba chữ số",
            "description": "Đọc, viết số có ba chữ số kể cả số có chữ số 0",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c10-l8",
            "title": "Bài 8: Viết số thành tổng các trăm, chục, đơn vị",
            "description": "Phân tích số có ba chữ số thành tổng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c10-l9",
            "title": "Bài 9: So sánh các số có ba chữ số",
            "description": "So sánh hai số có ba chữ số theo từng hàng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c10-l10",
            "title": "Bài 10: Thứ tự các số có ba chữ số",
            "description": "Sắp xếp các số có ba chữ số theo thứ tự",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c10-l11",
            "title": "Bài 11: Luyện tập chung chủ đề 10",
            "description": "Ôn tập các số trong phạm vi 1 000",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c11",
        "name": "Chủ đề 11: Độ dài và đơn vị đo độ dài. Tiền Việt Nam",
        "description": "Đề-xi-mét, mét, ki-lô-mét; giới thiệu tiền Việt Nam; thực hành đo độ dài",
        "icon": "📏",
        "color": "#ef476f",
        "lessons": [
          {
            "id": "g2-c11-l1",
            "title": "Bài 1: Đề-xi-mét (dm)",
            "description": "Nhận biết đề-xi-mét và quan hệ với xăng-ti-mét",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c11-l2",
            "title": "Bài 2: Mét (m)",
            "description": "Nhận biết mét và quan hệ với đề-xi-mét, xăng-ti-mét",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c11-l3",
            "title": "Bài 3: Ki-lô-mét (km)",
            "description": "Nhận biết ki-lô-mét dùng để đo quãng đường dài",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c11-l4",
            "title": "Bài 4: Giới thiệu tiền Việt Nam",
            "description": "Nhận biết các tờ tiền Việt Nam và mệnh giá",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c11-l5",
            "title": "Bài 5: Đổi tiền và tính tiền",
            "description": "Đổi các tờ tiền và tính tiền mua hàng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c11-l6",
            "title": "Bài 6: Thực hành và trải nghiệm đo độ dài",
            "description": "Ước lượng và đo độ dài bằng dm, m, km",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c11-l7",
            "title": "Bài 7: Luyện tập chung chủ đề 11",
            "description": "Ôn tập đơn vị đo độ dài và tiền Việt Nam",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c12",
        "name": "Chủ đề 12: Phép cộng, phép trừ trong phạm vi 1 000",
        "description": "Cộng trừ không nhớ và có nhớ trong phạm vi 1 000",
        "icon": "🔢",
        "color": "#118ab2",
        "lessons": [
          {
            "id": "g2-c12-l1",
            "title": "Bài 1: Phép cộng (không nhớ) trong phạm vi 1 000",
            "description": "Đặt tính và cộng không nhớ các số có ba chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c12-l2",
            "title": "Bài 2: Phép cộng (có nhớ) trong phạm vi 1 000",
            "description": "Cộng có nhớ khi một hàng vượt quá 9",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c12-l3",
            "title": "Bài 3: Luyện tập phép cộng trong phạm vi 1 000",
            "description": "Luyện tập cộng có nhớ và giải bài toán",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c12-l4",
            "title": "Bài 4: Phép trừ (không nhớ) trong phạm vi 1 000",
            "description": "Đặt tính và trừ không mượn các số có ba chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c12-l5",
            "title": "Bài 5: Phép trừ (có nhớ) trong phạm vi 1 000",
            "description": "Trừ có mượn khi chữ số không đủ để trừ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c12-l6",
            "title": "Bài 6: Luyện tập phép trừ trong phạm vi 1 000",
            "description": "Luyện tập trừ có mượn và giải bài toán",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c12-l7",
            "title": "Bài 7: Tìm thành phần chưa biết",
            "description": "Tìm số hạng, số bị trừ, số trừ chưa biết",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c12-l8",
            "title": "Bài 8: Bài toán có lời văn trong phạm vi 1 000",
            "description": "Giải bài toán có lời văn với số có ba chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c12-l9",
            "title": "Bài 9: Luyện tập chung chủ đề 12",
            "description": "Ôn tập cộng trừ trong phạm vi 1 000",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c13",
        "name": "Chủ đề 13: Làm quen với yếu tố thống kê, xác suất",
        "description": "Thu thập, phân loại, kiểm đếm số liệu; biểu đồ tranh; chắc chắn, có thể, không thể",
        "icon": "📊",
        "color": "#8338ec",
        "lessons": [
          {
            "id": "g2-c13-l1",
            "title": "Bài 1: Thu thập và phân loại số liệu",
            "description": "Biết cách thu thập số liệu và phân loại theo tiêu chí",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c13-l2",
            "title": "Bài 2: Kiểm đếm số liệu",
            "description": "Dùng vạch hoặc ô để kiểm đếm số liệu",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c13-l3",
            "title": "Bài 3: Biểu đồ tranh",
            "description": "Nhận biết biểu đồ tranh và cách dùng hình thay số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c13-l4",
            "title": "Bài 4: Đọc biểu đồ tranh",
            "description": "Đọc và so sánh số liệu trên biểu đồ tranh",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c13-l5",
            "title": "Bài 5: Chắc chắn, có thể, không thể",
            "description": "Nhận biết khả năng xảy ra của một sự kiện",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c13-l6",
            "title": "Bài 6: Luyện tập chung chủ đề 13",
            "description": "Ôn tập thống kê và khả năng xảy ra",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g2-c14",
        "name": "Chủ đề 14: Ôn tập cuối năm",
        "description": "Ôn tập số trong phạm vi 1 000, bốn phép tính, hình học, đo lường, thống kê",
        "icon": "🎓",
        "color": "#06d6a0",
        "lessons": [
          {
            "id": "g2-c14-l1",
            "title": "Bài 1: Ôn tập các số trong phạm vi 1 000",
            "description": "Ôn tập đọc, viết, so sánh số trong phạm vi 1 000",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c14-l2",
            "title": "Bài 2: Ôn tập phép cộng, phép trừ trong phạm vi 100",
            "description": "Ôn tập phép cộng, phép trừ trong phạm vi 100 trước khi lên lớp 3",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c14-l3",
            "title": "Bài 3: Ôn tập phép cộng, phép trừ trong phạm vi 1 000",
            "description": "Ôn tập cộng trừ với số có ba chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c14-l4",
            "title": "Bài 4: Ôn tập phép nhân, phép chia",
            "description": "Ôn tập bảng nhân 2, bảng nhân 5, bảng chia 2, bảng chia 5",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c14-l5",
            "title": "Bài 5: Ôn tập hình học",
            "description": "Ôn tập hình phẳng và hình khối đã học",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c14-l6",
            "title": "Bài 6: Ôn tập đo lường",
            "description": "Ôn tập đơn vị đo độ dài, khối lượng, dung tích",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c14-l7",
            "title": "Bài 7: Ôn tập kiểm đếm số liệu và khả năng",
            "description": "Ôn tập biểu đồ tranh và ba mức khả năng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c14-l8",
            "title": "Bài 8: Ôn tập chung cuối năm",
            "description": "Ôn tập tổng hợp toàn bộ chương trình Lớp 2",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g2-c14-l9",
            "title": "Bài 9: Luyện đề cuối năm Lớp 2",
            "description": "Luyện tập tổng hợp dạng đề kiểm tra cuối năm",
            "type": "learn",
            "slides": []
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "name": "Lớp 3",
    "ageRange": "8-9 tuổi",
    "icon": "🌸",
    "color": "#FFE66D",
    "description": "Số đến 100 000, bảng nhân chia 3–9, bốn phép tính, hình học, chu vi & diện tích, đo lường và thống kê",
    "chapters": [
      {
        "id": "g3-c1",
        "name": "Chủ đề 1: Ôn tập và bổ sung",
        "description": "Ôn tập số đến 1 000, cộng trừ trong phạm vi 1 000, tìm thành phần chưa biết, ôn tập bảng nhân chia 2 và 5, bảng nhân chia 3 và 4",
        "icon": "🔄",
        "color": "#4facfe",
        "lessons": [
          {
            "id": "g3-c1-l1",
            "title": "Bài 1: Ôn tập các số đến 1 000",
            "description": "Đọc, viết, so sánh số có ba chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c1-l2",
            "title": "Bài 2: Ôn tập phép cộng, phép trừ trong phạm vi 1 000",
            "description": "Đặt tính và tính cộng trừ có nhớ trong phạm vi 1 000",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c1-l3",
            "title": "Bài 3: Tìm thành phần trong phép cộng",
            "description": "Tìm số hạng chưa biết trong một tổng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c1-l4",
            "title": "Bài 4: Tìm thành phần trong phép trừ",
            "description": "Tìm số bị trừ và số trừ chưa biết",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c1-l5",
            "title": "Bài 5: Ôn tập bảng nhân 2 và bảng nhân 5",
            "description": "Ôn lại hai bảng nhân đã học ở lớp 2",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c1-l6",
            "title": "Bài 6: Ôn tập bảng chia 2 và bảng chia 5",
            "description": "Ôn lại hai bảng chia đã học ở lớp 2",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c1-l7",
            "title": "Bài 7: Bảng nhân 3",
            "description": "Lập và học thuộc bảng nhân 3",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c1-l8",
            "title": "Bài 8: Bảng chia 3",
            "description": "Lập và học thuộc bảng chia 3",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c1-l9",
            "title": "Bài 9: Bảng nhân 4",
            "description": "Lập và học thuộc bảng nhân 4",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c1-l10",
            "title": "Bài 10: Bảng chia 4",
            "description": "Lập và học thuộc bảng chia 4",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c1-l11",
            "title": "Bài 11: Ôn tập hình học và đo lường",
            "description": "Ôn lại hình phẳng, hình khối và các đơn vị đo đã học",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c1-l12",
            "title": "Bài 12: Luyện tập chung chủ đề 1",
            "description": "Ôn tập tổng hợp chủ đề 1",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c2",
        "name": "Chủ đề 2: Bảng nhân, bảng chia",
        "description": "Bảng nhân và bảng chia 6, 7, 8, 9; tìm thành phần trong phép nhân, phép chia; một phần mấy",
        "icon": "✖️",
        "color": "#f6c23e",
        "lessons": [
          {
            "id": "g3-c2-l1",
            "title": "Bài 1: Bảng nhân 6",
            "description": "Lập và học thuộc bảng nhân 6",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c2-l2",
            "title": "Bài 2: Bảng chia 6",
            "description": "Lập và học thuộc bảng chia 6",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c2-l3",
            "title": "Bài 3: Bảng nhân 7",
            "description": "Lập và học thuộc bảng nhân 7",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c2-l4",
            "title": "Bài 4: Bảng chia 7",
            "description": "Lập và học thuộc bảng chia 7",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c2-l5",
            "title": "Bài 5: Bảng nhân 8",
            "description": "Lập và học thuộc bảng nhân 8",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c2-l6",
            "title": "Bài 6: Bảng chia 8",
            "description": "Lập và học thuộc bảng chia 8",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c2-l7",
            "title": "Bài 7: Bảng nhân 9",
            "description": "Lập và học thuộc bảng nhân 9",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c2-l8",
            "title": "Bài 8: Bảng chia 9",
            "description": "Lập và học thuộc bảng chia 9",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c2-l9",
            "title": "Bài 9: Tìm thành phần trong phép nhân, phép chia",
            "description": "Tìm thừa số, số bị chia, số chia chưa biết",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c2-l10",
            "title": "Bài 10: Một phần mấy",
            "description": "Nhận biết 1/2, 1/3, 1/4, 1/5 của một số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c2-l11",
            "title": "Bài 11: Luyện tập chung chủ đề 2",
            "description": "Ôn tập bảng nhân chia 6, 7, 8, 9",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c3",
        "name": "Chủ đề 3: Làm quen với hình phẳng, hình khối",
        "description": "Điểm ở giữa và trung điểm đoạn thẳng; hình tròn, tâm, bán kính, đường kính; góc và góc vuông; các hình phẳng; khối lập phương, khối hộp chữ nhật",
        "icon": "📐",
        "color": "#ff8a65",
        "lessons": [
          {
            "id": "g3-c3-l1",
            "title": "Bài 1: Điểm ở giữa hai điểm",
            "description": "Nhận biết điểm nằm giữa hai điểm thẳng hàng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c3-l2",
            "title": "Bài 2: Trung điểm của đoạn thẳng",
            "description": "Nhận biết trung điểm chia đoạn thẳng thành hai phần bằng nhau",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c3-l3",
            "title": "Bài 3: Hình tròn — tâm, bán kính, đường kính",
            "description": "Nhận biết tâm, bán kính và đường kính của hình tròn",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c3-l4",
            "title": "Bài 4: Góc và góc vuông",
            "description": "Nhận biết góc và góc vuông",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c3-l5",
            "title": "Bài 5: Góc không vuông",
            "description": "Phân biệt góc vuông và góc không vuông",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c3-l6",
            "title": "Bài 6: Hình tam giác và hình tứ giác",
            "description": "Nhận biết hình tam giác, hình tứ giác qua cạnh, đỉnh, góc",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c3-l7",
            "title": "Bài 7: Hình chữ nhật và hình vuông",
            "description": "Nhận biết đặc điểm hình chữ nhật và hình vuông",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c3-l8",
            "title": "Bài 8: Thực hành vẽ góc vuông, đường tròn và các hình",
            "description": "Dùng ê-ke và compa để vẽ hình",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c3-l9",
            "title": "Bài 9: Khối lập phương và khối hộp chữ nhật",
            "description": "Nhận biết hai loại khối qua số mặt, số đỉnh, số cạnh",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c3-l10",
            "title": "Bài 10: Luyện tập chung chủ đề 3",
            "description": "Luyện tập trung điểm, hình tròn, góc và các hình phẳng đã học",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c4",
        "name": "Chủ đề 4: Phép nhân, phép chia trong phạm vi 100",
        "description": "Nhân số có hai chữ số với số có một chữ số; gấp một số lên nhiều lần; phép chia hết, phép chia có dư; giảm một số đi nhiều lần; bài toán giải bằng hai bước tính",
        "icon": "🔢",
        "color": "#8e7cc3",
        "lessons": [
          {
            "id": "g3-c4-l1",
            "title": "Bài 1: Nhân số có hai chữ số với số có một chữ số (không nhớ)",
            "description": "Đặt tính và nhân dạng 32 × 3",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c4-l2",
            "title": "Bài 2: Nhân số có hai chữ số với số có một chữ số (có nhớ)",
            "description": "Đặt tính và nhân dạng 26 × 3",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c4-l3",
            "title": "Bài 3: Gấp một số lên một số lần",
            "description": "Nhận biết và tính gấp một số lên nhiều lần",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c4-l4",
            "title": "Bài 4: Phép chia hết",
            "description": "Nhận biết phép chia hết khi chia vừa đủ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c4-l5",
            "title": "Bài 5: Phép chia có dư",
            "description": "Nhận biết phép chia có dư và điều kiện của số dư",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c4-l6",
            "title": "Bài 6: Chia số có hai chữ số cho số có một chữ số",
            "description": "Đặt tính và chia số có hai chữ số cho số có một chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c4-l7",
            "title": "Bài 7: Giảm một số đi một số lần",
            "description": "Nhận biết và tính giảm một số đi nhiều lần",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c4-l8",
            "title": "Bài 8: Bài toán giải bằng hai bước tính",
            "description": "Giải bài toán cần hai phép tính",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c4-l9",
            "title": "Bài 9: Luyện tập phép chia có dư",
            "description": "Thực hành chia có dư và kiểm tra số dư",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c4-l10",
            "title": "Bài 10: Luyện tập chung chủ đề 4",
            "description": "Ôn tập nhân chia trong phạm vi 100",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c5",
        "name": "Chủ đề 5: Một số đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ",
        "description": "Mi-li-mét, gam, mi-li-lít, nhiệt độ và đơn vị đo nhiệt độ (độ C)",
        "icon": "🌡️",
        "color": "#90be6d",
        "lessons": [
          {
            "id": "g3-c5-l1",
            "title": "Bài 1: Mi-li-mét (mm)",
            "description": "Nhận biết mi-li-mét và quan hệ với xăng-ti-mét",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c5-l2",
            "title": "Bài 2: Gam (g)",
            "description": "Nhận biết gam và quan hệ với ki-lô-gam",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c5-l3",
            "title": "Bài 3: Mi-li-lít (ml)",
            "description": "Nhận biết mi-li-lít và quan hệ với lít",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c5-l4",
            "title": "Bài 4: Nhiệt độ và đơn vị đo nhiệt độ",
            "description": "Nhận biết độ C là đơn vị đo nhiệt độ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c5-l5",
            "title": "Bài 5: Đọc nhiệt kế",
            "description": "Đọc số đo nhiệt độ trên nhiệt kế",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c5-l6",
            "title": "Bài 6: Thực hành với mi-li-mét, gam, mi-li-lít, độ C",
            "description": "Ước lượng và đo các đại lượng nhỏ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c5-l7",
            "title": "Bài 7: Bảng quan hệ giữa các đơn vị đo",
            "description": "Tổng hợp quan hệ giữa các đơn vị đo đã học",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c5-l8",
            "title": "Bài 8: Luyện tập chung chủ đề 5",
            "description": "Ôn tập mm, g, ml và độ C",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c6",
        "name": "Chủ đề 6: Phép nhân, phép chia trong phạm vi 1 000",
        "description": "Nhân chia số có ba chữ số với số có một chữ số; biểu thức số; so sánh số lớn gấp mấy lần số bé",
        "icon": "🔢",
        "color": "#4361ee",
        "lessons": [
          {
            "id": "g3-c6-l1",
            "title": "Bài 1: Nhân số có ba chữ số với số có một chữ số (không nhớ)",
            "description": "Đặt tính và nhân dạng 213 × 3",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c6-l2",
            "title": "Bài 2: Nhân số có ba chữ số với số có một chữ số (có nhớ)",
            "description": "Đặt tính và nhân dạng 216 × 3",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c6-l3",
            "title": "Bài 3: Chia số có ba chữ số cho số có một chữ số",
            "description": "Đặt tính và chia dạng 639 : 3",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c6-l4",
            "title": "Bài 4: Chia số có ba chữ số cho số có một chữ số (có dư)",
            "description": "Chia có dư với số có ba chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c6-l5",
            "title": "Bài 5: Biểu thức số",
            "description": "Nhận biết biểu thức số và tính giá trị của nó",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c6-l6",
            "title": "Bài 6: Tính giá trị biểu thức có hai phép tính",
            "description": "Thực hiện đúng thứ tự phép tính trong biểu thức",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c6-l7",
            "title": "Bài 7: So sánh số lớn gấp mấy lần số bé",
            "description": "Tìm xem số lớn gấp mấy lần số bé",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c6-l8",
            "title": "Bài 8: Luyện tập chung chủ đề 6",
            "description": "Ôn tập nhân chia trong phạm vi 1 000 và biểu thức số",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c7",
        "name": "Chủ đề 7: Ôn tập học kì 1",
        "description": "Ôn tập phép nhân chia, biểu thức số, hình học và đo lường",
        "icon": "📖",
        "color": "#ef476f",
        "lessons": [
          {
            "id": "g3-c7-l1",
            "title": "Bài 1: Ôn tập phép nhân, phép chia trong phạm vi 100 và 1 000",
            "description": "Ôn tập nhân chia số có hai và ba chữ số với số có một chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c7-l2",
            "title": "Bài 2: Ôn tập biểu thức số",
            "description": "Ôn tập tính giá trị biểu thức",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c7-l3",
            "title": "Bài 3: Ôn tập hình học",
            "description": "Ôn tập hình học học kì 1: trung điểm, hình tròn, góc, hình chữ nhật, hình vuông",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c7-l4",
            "title": "Bài 4: Ôn tập đo lường",
            "description": "Ôn tập các đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c7-l5",
            "title": "Bài 5: Ôn tập chung học kì 1",
            "description": "Ôn tập tổng hợp toàn bộ học kì 1 lớp 3",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c8",
        "name": "Chủ đề 8: Các số đến 10 000",
        "description": "Các số có bốn chữ số, số 10 000, so sánh số, chữ số La Mã, làm tròn số",
        "icon": "💯",
        "color": "#118ab2",
        "lessons": [
          {
            "id": "g3-c8-l1",
            "title": "Bài 1: Các số có bốn chữ số",
            "description": "Nhận biết hàng nghìn, trăm, chục, đơn vị",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c8-l2",
            "title": "Bài 2: Số 10 000",
            "description": "Nhận biết 10 nghìn bằng 10 000",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c8-l3",
            "title": "Bài 3: Đọc và viết số có bốn chữ số",
            "description": "Đọc, viết số có bốn chữ số kể cả khi có chữ số 0",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c8-l4",
            "title": "Bài 4: So sánh các số trong phạm vi 10 000",
            "description": "So sánh hai số có bốn chữ số theo từng hàng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c8-l5",
            "title": "Bài 5: Làm quen với chữ số La Mã",
            "description": "Nhận biết các chữ số La Mã thường dùng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c8-l6",
            "title": "Bài 6: Đọc và viết số La Mã từ I đến XII",
            "description": "Đọc, viết các số La Mã thường dùng trên đồng hồ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c8-l7",
            "title": "Bài 7: Làm tròn số đến hàng chục, hàng trăm",
            "description": "Làm tròn số theo chữ số bên phải",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c8-l8",
            "title": "Bài 8: Luyện tập chung chủ đề 8",
            "description": "Ôn tập số đến 10 000, chữ số La Mã và làm tròn",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c9",
        "name": "Chủ đề 9: Chu vi, diện tích một số hình phẳng",
        "description": "Chu vi hình tam giác, tứ giác, chữ nhật, vuông; diện tích của một hình; xăng-ti-mét vuông; diện tích hình chữ nhật và hình vuông",
        "icon": "📏",
        "color": "#f4a261",
        "lessons": [
          {
            "id": "g3-c9-l1",
            "title": "Bài 1: Chu vi hình tam giác, hình tứ giác",
            "description": "Tính chu vi bằng tổng độ dài các cạnh",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c9-l2",
            "title": "Bài 2: Chu vi hình chữ nhật",
            "description": "Tính chu vi hình chữ nhật bằng công thức",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c9-l3",
            "title": "Bài 3: Chu vi hình vuông",
            "description": "Tính chu vi hình vuông bằng công thức",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c9-l4",
            "title": "Bài 4: Diện tích của một hình",
            "description": "Nhận biết diện tích là phần mặt phẳng bên trong hình",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c9-l5",
            "title": "Bài 5: Xăng-ti-mét vuông",
            "description": "Nhận biết đơn vị đo diện tích xăng-ti-mét vuông",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c9-l6",
            "title": "Bài 6: Diện tích hình chữ nhật",
            "description": "Tính diện tích hình chữ nhật bằng công thức",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c9-l7",
            "title": "Bài 7: Diện tích hình vuông",
            "description": "Tính diện tích hình vuông bằng công thức",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c9-l8",
            "title": "Bài 8: Luyện tập chung chủ đề 9",
            "description": "Ôn tập chu vi và diện tích các hình",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c10",
        "name": "Chủ đề 10: Cộng, trừ, nhân, chia trong phạm vi 10 000",
        "description": "Phép cộng, phép trừ trong phạm vi 10 000; nhân chia số có bốn chữ số với số có một chữ số",
        "icon": "➕",
        "color": "#06d6a0",
        "lessons": [
          {
            "id": "g3-c10-l1",
            "title": "Bài 1: Phép cộng trong phạm vi 10 000",
            "description": "Đặt tính và cộng các số có bốn chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c10-l2",
            "title": "Bài 2: Phép trừ trong phạm vi 10 000",
            "description": "Đặt tính và trừ các số có bốn chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c10-l3",
            "title": "Bài 3: Luyện tập cộng, trừ trong phạm vi 10 000",
            "description": "Luyện tập cộng trừ có nhớ trong phạm vi 10 000",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c10-l4",
            "title": "Bài 4: Nhân số có bốn chữ số với số có một chữ số",
            "description": "Đặt tính và nhân dạng 1 234 × 2",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c10-l5",
            "title": "Bài 5: Chia số có bốn chữ số cho số có một chữ số",
            "description": "Đặt tính và chia dạng 2 468 : 2",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c10-l6",
            "title": "Bài 6: Luyện tập nhân, chia trong phạm vi 10 000",
            "description": "Luyện tập nhân chia có nhớ và chia có dư",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c10-l7",
            "title": "Bài 7: Bài toán có lời văn trong phạm vi 10 000",
            "description": "Giải bài toán có lời văn với số có bốn chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c10-l8",
            "title": "Bài 8: Luyện tập chung chủ đề 10",
            "description": "Ôn tập bốn phép tính trong phạm vi 10 000",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c11",
        "name": "Chủ đề 11: Các số đến 100 000",
        "description": "Các số có năm chữ số, số 100 000, so sánh số, làm tròn số đến hàng nghìn và hàng chục nghìn",
        "icon": "🔢",
        "color": "#e76f51",
        "lessons": [
          {
            "id": "g3-c11-l1",
            "title": "Bài 1: Các số có năm chữ số",
            "description": "Nhận biết hàng chục nghìn và cấu tạo số có năm chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c11-l2",
            "title": "Bài 2: Số 100 000",
            "description": "Nhận biết 10 chục nghìn bằng 100 000",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c11-l3",
            "title": "Bài 3: Đọc và viết số có năm chữ số",
            "description": "Đọc, viết số có năm chữ số kể cả khi có chữ số 0",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c11-l4",
            "title": "Bài 4: So sánh các số trong phạm vi 100 000",
            "description": "So sánh hai số có năm chữ số theo từng hàng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c11-l5",
            "title": "Bài 5: Làm tròn số đến hàng nghìn, hàng chục nghìn",
            "description": "Làm tròn số lớn theo chữ số bên phải",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c11-l6",
            "title": "Bài 6: Luyện tập chung chủ đề 11",
            "description": "Ôn tập số đến 100 000 và làm tròn số",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c12",
        "name": "Chủ đề 12: Cộng, trừ trong phạm vi 100 000",
        "description": "Phép cộng, phép trừ trong phạm vi 100 000",
        "icon": "➖",
        "color": "#6a994e",
        "lessons": [
          {
            "id": "g3-c12-l1",
            "title": "Bài 1: Phép cộng trong phạm vi 100 000",
            "description": "Đặt tính và cộng các số có năm chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c12-l2",
            "title": "Bài 2: Phép trừ trong phạm vi 100 000",
            "description": "Đặt tính và trừ các số có năm chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c12-l3",
            "title": "Bài 3: Luyện tập cộng, trừ trong phạm vi 100 000",
            "description": "Luyện tập cộng trừ có nhớ và có mượn",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c12-l4",
            "title": "Bài 4: Bài toán có lời văn trong phạm vi 100 000",
            "description": "Giải bài toán có lời văn với số có năm chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c12-l5",
            "title": "Bài 5: Luyện tập chung chủ đề 12",
            "description": "Ôn tập cộng trừ trong phạm vi 100 000",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c13",
        "name": "Chủ đề 13: Xem đồng hồ. Tháng - năm. Tiền Việt Nam",
        "description": "Xem đồng hồ, tháng và năm, thực hành xem lịch, giới thiệu tiền Việt Nam",
        "icon": "💵",
        "color": "#8338ec",
        "lessons": [
          {
            "id": "g3-c13-l1",
            "title": "Bài 1: Xem đồng hồ — giờ và phút",
            "description": "Đọc giờ đúng và giờ lẻ trên đồng hồ kim",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c13-l2",
            "title": "Bài 2: Xem đồng hồ — giờ kém",
            "description": "Đọc giờ kém theo cách nói thông thường",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c13-l3",
            "title": "Bài 3: Tháng — năm",
            "description": "Biết một năm có 12 tháng và số ngày mỗi tháng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c13-l4",
            "title": "Bài 4: Ngày trong tháng",
            "description": "Đọc ngày tháng và tính số ngày trong tháng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c13-l5",
            "title": "Bài 5: Tiền Việt Nam — nhận biết các tờ tiền",
            "description": "Nhận biết và gọi tên các tờ tiền Việt Nam",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c13-l6",
            "title": "Bài 6: Tiền Việt Nam — tính tiền mua hàng",
            "description": "Tính tổng tiền và tiền thừa khi mua hàng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c13-l7",
            "title": "Bài 7: Luyện tập chung chủ đề 13",
            "description": "Ôn tập thời gian, tháng năm và tiền Việt Nam",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c14",
        "name": "Chủ đề 14: Nhân, chia trong phạm vi 100 000",
        "description": "Nhân và chia số có năm chữ số cho số có một chữ số",
        "icon": "✖️",
        "color": "#38b6ff",
        "lessons": [
          {
            "id": "g3-c14-l1",
            "title": "Bài 1: Nhân số có năm chữ số với số có một chữ số",
            "description": "Đặt tính và nhân số có năm chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c14-l2",
            "title": "Bài 2: Chia số có năm chữ số cho số có một chữ số",
            "description": "Đặt tính và chia số có năm chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c14-l3",
            "title": "Bài 3: Luyện tập nhân, chia trong phạm vi 100 000",
            "description": "Luyện tập nhân chia có nhớ, chia có dư",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c14-l4",
            "title": "Bài 4: Bài toán có lời văn về nhân, chia",
            "description": "Giải bài toán có lời văn với nhân chia",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c14-l5",
            "title": "Bài 5: Luyện tập chung chủ đề 14",
            "description": "Ôn tập nhân chia trong phạm vi 100 000",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c15",
        "name": "Chủ đề 15: Làm quen với yếu tố thống kê, xác suất",
        "description": "Thu thập, phân loại, ghi chép số liệu; bảng số liệu; khả năng xảy ra của một sự kiện",
        "icon": "📊",
        "color": "#c77dff",
        "lessons": [
          {
            "id": "g3-c15-l1",
            "title": "Bài 1: Bảng số liệu",
            "description": "Đọc và nhận xét số liệu trong bảng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c15-l2",
            "title": "Bài 2: Biểu đồ tranh",
            "description": "Đọc biểu đồ tranh với ký hiệu thay cho số lượng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c15-l3",
            "title": "Bài 3: Khả năng xảy ra của một sự kiện",
            "description": "Nhận biết chắc chắn, có thể, không thể",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c15-l4",
            "title": "Bài 4: Luyện tập chung chủ đề 15",
            "description": "Ôn tập bảng số liệu, biểu đồ tranh và xác suất",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g3-c16",
        "name": "Chủ đề 16: Ôn tập cuối năm",
        "description": "Ôn tập số, bốn phép tính, hình học, đo lường, bảng số liệu và khả năng xảy ra của một sự kiện",
        "icon": "🎓",
        "color": "#ffd166",
        "lessons": [
          {
            "id": "g3-c16-l1",
            "title": "Bài 1: Ôn tập số và phép cộng, trừ",
            "description": "Ôn tập số đến 100 000 và cộng trừ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c16-l2",
            "title": "Bài 2: Ôn tập phép nhân, phép chia",
            "description": "Ôn tập bảng nhân chia và nhân chia số lớn",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c16-l3",
            "title": "Bài 3: Ôn tập hình học — chu vi và diện tích",
            "description": "Ôn tập các công thức chu vi, diện tích",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c16-l4",
            "title": "Bài 4: Ôn tập đo lường",
            "description": "Ôn tập độ dài, khối lượng, dung tích, thời gian, tiền",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c16-l5",
            "title": "Bài 5: Ôn tập thống kê và xác suất",
            "description": "Ôn tập bảng số liệu, biểu đồ tranh, khả năng xảy ra",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c16-l6",
            "title": "Bài 6: Ôn tập giải bài toán có lời văn",
            "description": "Ôn tập kĩ năng đọc đề và chọn phép tính",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c16-l7",
            "title": "Bài 7: Luyện tập tổng hợp cuối năm",
            "description": "Luyện tập tổng hợp tất cả kiến thức lớp 3",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g3-c16-l8",
            "title": "Bài 8: Lễ tốt nghiệp lớp 3",
            "description": "Tổng kết cả năm học lớp 3 và chào lớp 4",
            "type": "learn",
            "slides": []
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "name": "Lớp 4",
    "ageRange": "9-10 tuổi",
    "icon": "🌲",
    "color": "#ec4899",
    "description": "Số tự nhiên đến lớp triệu, bốn phép tính, phân số, hình bình hành, hình thoi, toán Tổng - Tỉ, Hiệu - Tỉ",
    "chapters": [
      {
        "id": "g4-c1",
        "name": "Chủ đề 1: Ôn tập và bổ sung",
        "description": "Ôn lại số đến 100 000 và bốn phép tính trong phạm vi 100 000; số chẵn – số lẻ; biểu thức chữ; giải bài toán có ba bước tính",
        "icon": "🔢",
        "color": "#3b82f6",
        "lessons": [
          {
            "id": "g4-c1-l1",
            "title": "Bài 1: Ôn tập các số đến 100 000",
            "description": "Đọc, viết số đến 100 000; nêu cấu tạo theo hàng; viết số thành tổng; so sánh và làm tròn số đến hàng nghìn",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c1-l2",
            "title": "Bài 2: Ôn tập các phép tính trong phạm vi 100 000",
            "description": "Tính nhẩm, đặt tính rồi tính cộng trừ nhân chia; tính giá trị của biểu thức có dấu ngoặc",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c1-l3",
            "title": "Bài 3: Số chẵn, số lẻ",
            "description": "Nhận biết số chẵn (chia hết cho 2) và số lẻ (không chia hết cho 2) qua chữ số tận cùng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c1-l4",
            "title": "Bài 4: Biểu thức chữ",
            "description": "Làm quen biểu thức chứa một chữ, hai chữ, ba chữ; tính giá trị của biểu thức khi thay chữ bằng số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c1-l5",
            "title": "Bài 5: Giải bài toán có ba bước tính",
            "description": "Tóm tắt đề, tìm từng phần theo thứ tự rồi mới tính câu hỏi của bài toán",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c1-l6",
            "title": "Bài 6: Luyện tập chung",
            "description": "Luyện tập tổng hợp: số chẵn số lẻ, so sánh và làm tròn số, đặt tính rồi tính, giải toán",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g4-c2",
        "name": "Chủ đề 2: Góc và đơn vị đo góc",
        "description": "Làm quen với độ (đơn vị đo góc), cách đo góc bằng thước đo góc; nhận biết góc nhọn, góc vuông, góc tù, góc bẹt",
        "icon": "📐",
        "color": "#0ea5e9",
        "lessons": [
          {
            "id": "g4-c2-l1",
            "title": "Bài 7: Đo góc. Đơn vị đo góc",
            "description": "Biết độ là đơn vị đo góc; biết cách đặt thước đo góc và đọc số đo của một góc",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c2-l2",
            "title": "Bài 8: Góc nhọn, góc tù, góc bẹt",
            "description": "Nhận biết góc nhọn (bé hơn góc vuông), góc tù (lớn hơn góc vuông), góc bẹt (bằng hai góc vuông)",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c2-l3",
            "title": "Bài 9: Luyện tập chung",
            "description": "Tìm góc nhọn, góc vuông, góc tù, góc bẹt trong hình vẽ và trong thực tế",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g4-c3",
        "name": "Chủ đề 3: Số có nhiều chữ số",
        "description": "Số có sáu chữ số, số 1 000 000; hàng và lớp; các số trong phạm vi lớp triệu; làm tròn số đến hàng trăm nghìn; so sánh số có nhiều chữ số; dãy số tự nhiên",
        "icon": "🔢",
        "color": "#8b5cf6",
        "lessons": [
          {
            "id": "g4-c3-l1",
            "title": "Bài 10: Số có sáu chữ số. Số 1 000 000",
            "description": "Đọc, viết số có sáu chữ số; làm quen số 1 000 000 (một triệu); tìm số liền trước, số liền sau",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c3-l2",
            "title": "Bài 11: Hàng và lớp",
            "description": "Nhận biết ba hàng của lớp nghìn và ba hàng của lớp đơn vị; nêu giá trị của chữ số theo hàng, lớp",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c3-l3",
            "title": "Bài 12: Các số trong phạm vi lớp triệu",
            "description": "Làm quen lớp triệu: hàng triệu, chục triệu, trăm triệu; đọc viết số đến 1 000 000 000",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c3-l4",
            "title": "Bài 13: Làm tròn số đến hàng trăm nghìn",
            "description": "Làm tròn số đến hàng trăm nghìn dựa vào chữ số hàng chục nghìn",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c3-l5",
            "title": "Bài 14: So sánh các số có nhiều chữ số",
            "description": "So sánh hai số có nhiều chữ số: so số chữ số, rồi so từng hàng từ trái sang phải",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c3-l6",
            "title": "Bài 15: Làm quen với dãy số tự nhiên",
            "description": "Nhận biết dãy số tự nhiên; số tự nhiên bé nhất là 0; hai số tự nhiên liên tiếp hơn kém nhau 1 đơn vị",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c3-l7",
            "title": "Bài 16: Luyện tập chung",
            "description": "Ôn tập tổng hợp: hàng và lớp, so sánh số, làm tròn số, dãy số tự nhiên",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g4-c4",
        "name": "Chủ đề 4: Một số đơn vị đo đại lượng",
        "description": "Đơn vị đo khối lượng yến, tạ, tấn; đơn vị đo diện tích đề-xi-mét vuông, mét vuông, mi-li-mét vuông; giây và thế kỉ",
        "icon": "⚖️",
        "color": "#22c55e",
        "lessons": [
          {
            "id": "g4-c4-l1",
            "title": "Bài 17: Yến, tạ, tấn",
            "description": "Làm quen đơn vị đo khối lượng lớn: yến, tạ, tấn và cách đổi giữa các đơn vị",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c4-l2",
            "title": "Bài 18: Đề-xi-mét vuông, mét vuông, mi-li-mét vuông",
            "description": "Làm quen các đơn vị đo diện tích dm², m², mm² và đổi giữa các đơn vị đó",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c4-l3",
            "title": "Bài 19: Giây, thế kỉ",
            "description": "Làm quen đơn vị đo thời gian giây và thế kỉ; đổi đơn vị và xác định năm thuộc thế kỉ nào",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c4-l4",
            "title": "Bài 20: Thế kỉ",
            "description": "Xác định năm thuộc thế kỉ nào; làm quen năm nhuận và mốc thời gian lịch sử",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c4-l5",
            "title": "Bài 21: Luyện tập chung",
            "description": "Vận dụng đơn vị đo khối lượng, diện tích và thời gian vào các tình huống thực tế",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g4-c5",
        "name": "Chủ đề 5: Phép cộng và phép trừ",
        "description": "Cộng, trừ các số có nhiều chữ số; tính chất giao hoán và kết hợp của phép cộng; tìm hai số biết tổng và hiệu của hai số đó",
        "icon": "➕",
        "color": "#f59e0b",
        "lessons": [
          {
            "id": "g4-c5-l1",
            "title": "Bài 22: Phép cộng các số có nhiều chữ số",
            "description": "Đặt tính rồi cộng các số có nhiều chữ số (có nhớ), vận dụng vào bài toán thực tế",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c5-l2",
            "title": "Bài 23: Phép trừ các số có nhiều chữ số",
            "description": "Đặt tính rồi trừ các số có nhiều chữ số (có mượn), vận dụng vào bài toán thực tế",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c5-l3",
            "title": "Bài 24: Tính chất giao hoán và kết hợp của phép cộng",
            "description": "Nhận biết a + b = b + a và (a + b) + c = a + (b + c); vận dụng để tính thuận tiện",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c5-l4",
            "title": "Bài 25: Tìm hai số biết tổng và hiệu của hai số đó",
            "description": "Giải bài toán tìm hai số khi biết tổng và hiệu bằng hai cách, dùng sơ đồ đoạn thẳng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c5-l5",
            "title": "Bài 26: Luyện tập chung",
            "description": "Ôn tập phép cộng, phép trừ số có nhiều chữ số và bài toán Tổng – Hiệu",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g4-c6",
        "name": "Chủ đề 6: Đường thẳng vuông góc. Đường thẳng song song",
        "description": "Hai đường thẳng vuông góc, hai đường thẳng song song, cách vẽ bằng ê-ke; hình bình hành và hình thoi với các cạnh đối diện song song",
        "icon": "📏",
        "color": "#ef4444",
        "lessons": [
          {
            "id": "g4-c6-l1",
            "title": "Bài 27: Hai đường thẳng vuông góc",
            "description": "Nhận biết hai đường thẳng vuông góc; dùng ê-ke để kiểm tra và vẽ hai đường thẳng vuông góc",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c6-l2",
            "title": "Bài 28: Hai đường thẳng song song",
            "description": "Nhận biết hai đường thẳng song song — không bao giờ cắt nhau dù kéo dài mãi",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c6-l3",
            "title": "Bài 29: Thực hành vẽ hai đường thẳng vuông góc, song song",
            "description": "Thực hành vẽ hai đường thẳng vuông góc và song song bằng ê-ke, thước kẻ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c6-l4",
            "title": "Bài 30: Hình bình hành",
            "description": "Nhận biết hình bình hành: hai cặp cạnh đối diện song song và bằng nhau",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c6-l5",
            "title": "Bài 31: Hình thoi",
            "description": "Nhận biết hình thoi: bốn cạnh bằng nhau, hai cặp cạnh đối diện song song; hai đường chéo vuông góc",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c6-l6",
            "title": "Bài 32: Luyện tập chung",
            "description": "Ôn tập đường thẳng vuông góc, song song, hình bình hành và hình thoi",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g4-c7",
        "name": "Chủ đề 7: Ôn tập học kì 1",
        "description": "Ôn tập số tự nhiên, bốn phép tính, hình học, đo lường và yếu tố thống kê đã học trong học kì 1",
        "icon": "📚",
        "color": "#6366f1",
        "lessons": [
          {
            "id": "g4-c7-l1",
            "title": "Bài 33: Ôn tập số tự nhiên",
            "description": "Đọc, viết số có nhiều chữ số; nêu các chữ số theo lớp; viết số thành tổng; so sánh số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c7-l2",
            "title": "Bài 34: Ôn tập các phép tính",
            "description": "Tính nhẩm, đặt tính rồi tính cộng trừ số có nhiều chữ số; tính giá trị biểu thức; vận dụng tính thuận tiện",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c7-l3",
            "title": "Bài 35: Ôn tập hình học",
            "description": "Ôn tập góc, hai đường thẳng vuông góc, song song, hình bình hành và hình thoi",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c7-l4",
            "title": "Bài 36: Ôn tập đo lường",
            "description": "Ôn tập đơn vị đo khối lượng (yến, tạ, tấn), đo diện tích (dm², m², mm²) và đo thời gian (giây, thế kỉ)",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c7-l5",
            "title": "Bài 37: Ôn tập một số yếu tố thống kê",
            "description": "Đọc bảng số liệu, so sánh số liệu, làm tròn số liệu và trả lời câu hỏi",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g4-c8",
        "name": "Chủ đề 8: Phép nhân và phép chia",
        "description": "Nhân, chia với số có một, hai chữ số; tính chất giao hoán, kết hợp, phân phối của phép nhân; nhân chia với 10, 100, 1000; ước lượng; số trung bình cộng; bài toán rút về đơn vị",
        "icon": "✖️",
        "color": "#0ea5e9",
        "lessons": [
          {
            "id": "g4-c8-l1",
            "title": "Bài 38: Nhân với số có một chữ số",
            "description": "Đặt tính rồi nhân số có nhiều chữ số với số có một chữ số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c8-l2",
            "title": "Bài 39: Chia cho số có một chữ số",
            "description": "Đặt tính rồi chia số có nhiều chữ số cho số có một chữ số (chia hết và chia có dư)",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c8-l3",
            "title": "Bài 40: Tính chất giao hoán và kết hợp của phép nhân",
            "description": "Nhận biết a × b = b × a và (a × b) × c = a × (b × c); vận dụng để tính thuận tiện",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c8-l4",
            "title": "Bài 41: Nhân, chia với 10, 100, 1 000, …",
            "description": "Nhân nhẩm với 10, 100, 1 000 và chia nhẩm cho 10, 100, 1 000",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c8-l5",
            "title": "Bài 42: Tính chất phân phối của phép nhân đối với phép cộng",
            "description": "Nhận biết a × (b + c) = a × b + a × c; vận dụng để tính nhanh",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c8-l6",
            "title": "Bài 43: Nhân với số có hai chữ số",
            "description": "Đặt tính rồi nhân với số có hai chữ số, viết hai tích riêng rồi cộng lại",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c8-l7",
            "title": "Bài 44: Chia cho số có hai chữ số",
            "description": "Đặt tính rồi chia cho số có hai chữ số; ước lượng thương để tìm nhanh",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c8-l8",
            "title": "Bài 45: Thực hành và trải nghiệm ước lượng trong tính toán",
            "description": "Ước lượng kết quả phép tính bằng cách làm tròn số để tính nhanh",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c8-l9",
            "title": "Bài 46: Tìm số trung bình cộng",
            "description": "Tìm số trung bình cộng của nhiều số: lấy tổng chia cho số các số hạng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c8-l10",
            "title": "Bài 47: Bài toán liên quan đến rút về đơn vị",
            "description": "Giải bài toán rút về đơn vị bằng hai bước: tìm giá trị một phần rồi nhân (hoặc chia)",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c8-l11",
            "title": "Bài 48: Luyện tập chung",
            "description": "Ôn tập nhân chia, trung bình cộng, rút về đơn vị và ước lượng",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g4-c9",
        "name": "Chủ đề 9: Làm quen với yếu tố thống kê, xác suất",
        "description": "Dãy số liệu thống kê, biểu đồ cột, số lần xuất hiện của một sự kiện",
        "icon": "📊",
        "color": "#8b5cf6",
        "lessons": [
          {
            "id": "g4-c9-l1",
            "title": "Bài 49: Dãy số liệu thống kê",
            "description": "Đọc và nhận xét các số trong một dãy số liệu thống kê",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c9-l2",
            "title": "Bài 50: Biểu đồ cột",
            "description": "Đọc và nhận xét số liệu trên biểu đồ cột; tìm giá trị trung bình",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c9-l3",
            "title": "Bài 51: Số lần xuất hiện của một sự kiện",
            "description": "Liệt kê các sự kiện có thể xảy ra và đếm số lần xuất hiện bằng bảng kiểm đếm",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c9-l4",
            "title": "Bài 52: Luyện tập chung",
            "description": "Ôn tập dãy số liệu, biểu đồ cột và số lần xuất hiện của sự kiện",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g4-c10",
        "name": "Chủ đề 10: Phân số",
        "description": "Khái niệm phân số, phân số và phép chia số tự nhiên, tính chất cơ bản của phân số, rút gọn, quy đồng mẫu số và so sánh phân số",
        "icon": "🍕",
        "color": "#f97316",
        "lessons": [
          {
            "id": "g4-c10-l1",
            "title": "Bài 53: Khái niệm phân số",
            "description": "Nhận biết phân số qua hình ảnh chia phần bằng nhau; đọc, viết tử số và mẫu số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c10-l2",
            "title": "Bài 54: Phân số và phép chia số tự nhiên",
            "description": "Thương của phép chia số tự nhiên có thể viết thành phân số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c10-l3",
            "title": "Bài 55: Tính chất cơ bản của phân số",
            "description": "Nhân hoặc chia cả tử số và mẫu số với cùng một số tự nhiên khác 0 để được phân số bằng phân số đã cho",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c10-l4",
            "title": "Bài 56: Rút gọn phân số",
            "description": "Rút gọn phân số đến phân số tối giản",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c10-l5",
            "title": "Bài 57: Quy đồng mẫu số các phân số",
            "description": "Quy đồng mẫu số hai phân số bằng cách tìm mẫu số chung",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c10-l6",
            "title": "Bài 58: So sánh phân số",
            "description": "So sánh hai phân số cùng mẫu số, khác mẫu số và so sánh phân số với 1",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c10-l7",
            "title": "Bài 59: Luyện tập chung",
            "description": "Ôn tập khái niệm phân số, rút gọn, quy đồng và so sánh phân số",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g4-c11",
        "name": "Chủ đề 11: Phép cộng, phép trừ phân số",
        "description": "Cộng, trừ hai phân số cùng mẫu số và khác mẫu số; tìm thành phần chưa biết",
        "icon": "➕",
        "color": "#ec4899",
        "lessons": [
          {
            "id": "g4-c11-l1",
            "title": "Bài 60: Phép cộng phân số",
            "description": "Cộng hai phân số cùng mẫu số và khác mẫu số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c11-l2",
            "title": "Bài 61: Phép trừ phân số",
            "description": "Trừ hai phân số cùng mẫu số và khác mẫu số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c11-l3",
            "title": "Bài 62: Luyện tập chung",
            "description": "Ôn tập cộng, trừ phân số và giải bài toán có lời văn với phân số",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g4-c12",
        "name": "Chủ đề 12: Phép nhân, phép chia phân số",
        "description": "Nhân, chia hai phân số; tìm phân số của một số và luyện tập chung",
        "icon": "✖️",
        "color": "#06b6d4",
        "lessons": [
          {
            "id": "g4-c12-l1",
            "title": "Bài 63: Phép nhân phân số",
            "description": "Nhân hai phân số: tử số nhân tử số, mẫu số nhân mẫu số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c12-l2",
            "title": "Bài 64: Phép chia phân số",
            "description": "Chia hai phân số bằng cách nhân với phân số đảo ngược",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c12-l3",
            "title": "Bài 65: Tìm phân số của một số",
            "description": "Tìm phân số của một số bằng hai bước: chia cho mẫu số rồi nhân với tử số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c12-l4",
            "title": "Bài 66: Luyện tập chung",
            "description": "Ôn tập nhân, chia phân số và tìm phân số của một số",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g4-c13",
        "name": "Chủ đề 13: Ôn tập cuối năm",
        "description": "Ôn tập số tự nhiên, các phép tính, phân số, hình học, đo lường và thống kê – xác suất",
        "icon": "🎓",
        "color": "#22c55e",
        "lessons": [
          {
            "id": "g4-c13-l1",
            "title": "Bài 67: Ôn tập số tự nhiên",
            "description": "Đọc, viết, so sánh, làm tròn số tự nhiên và cấu tạo thập phân của số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c13-l2",
            "title": "Bài 68: Ôn tập các phép tính với số tự nhiên",
            "description": "Ôn tập cộng, trừ, nhân, chia và vận dụng tính chất để tính thuận tiện",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c13-l3",
            "title": "Bài 69: Ôn tập phân số",
            "description": "Ôn tập khái niệm phân số, rút gọn, quy đồng và so sánh phân số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c13-l4",
            "title": "Bài 70: Ôn tập các phép tính với phân số",
            "description": "Ôn tập cộng, trừ, nhân, chia phân số và tìm phân số của một số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c13-l5",
            "title": "Bài 71: Ôn tập hình học",
            "description": "Ôn tập góc, hai đường thẳng vuông góc, song song, hình bình hành và hình thoi",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c13-l6",
            "title": "Bài 72: Ôn tập đo lường",
            "description": "Ôn tập các đơn vị khối lượng, diện tích, thời gian và chuyển đổi đơn vị",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g4-c13-l7",
            "title": "Bài 73: Ôn tập thống kê và xác suất",
            "description": "Ôn tập dãy số liệu, biểu đồ cột và số lần xuất hiện của một sự kiện",
            "type": "learn",
            "slides": []
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "name": "Lớp 5",
    "ageRange": "10-11 tuổi",
    "icon": "🎓",
    "color": "#6366f1",
    "description": "Số tự nhiên, phân số, số thập phân; các phép tính với số thập phân; hình phẳng, hình khối; tỉ số phần trăm; chuyển động đều; thống kê và xác suất",
    "chapters": [
      {
        "id": "g5-c1",
        "name": "Chủ đề 1: Ôn tập và bổ sung",
        "description": "Ôn tập số tự nhiên, các phép tính, phân số; phân số thập phân, hỗn số; cộng trừ hai phân số; ôn tập hình học và đo lường",
        "icon": "🔄",
        "color": "#6366f1",
        "lessons": [
          {
            "id": "g5-c1-l1",
            "title": "Bài 1: Ôn tập số tự nhiên",
            "description": "Ôn tập đọc, viết, so sánh số tự nhiên và cấu tạo thập phân của số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c1-l2",
            "title": "Bài 2: Ôn tập các phép tính với số tự nhiên",
            "description": "Ôn tập cộng, trừ, nhân, chia số tự nhiên và vận dụng tính chất để tính thuận tiện",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c1-l3",
            "title": "Bài 3: Ôn tập phân số",
            "description": "Ôn tập khái niệm phân số, rút gọn, quy đồng và so sánh phân số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c1-l4",
            "title": "Bài 4: Phân số thập phân",
            "description": "Nhận biết phân số thập phân: mẫu số là 10, 100, 1 000…",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c1-l5",
            "title": "Bài 5: Ôn tập các phép tính với phân số",
            "description": "Ôn tập cộng, trừ, nhân, chia phân số và tìm phân số của một số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c1-l6",
            "title": "Bài 6: Cộng, trừ hai phân số",
            "description": "Cộng, trừ hai phân số khác mẫu số và giải bài toán có lời văn",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c1-l7",
            "title": "Bài 7: Hỗn số",
            "description": "Nhận biết hỗn số, đọc viết hỗn số và chuyển hỗn số thành phân số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c1-l8",
            "title": "Bài 8: Ôn tập hình học và đo lường",
            "description": "Ôn tập các hình phẳng đã học, độ dài, khối lượng, diện tích",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c1-l9",
            "title": "Bài 9: Luyện tập chung",
            "description": "Luyện tập tổng hợp số tự nhiên, phân số, hỗn số và hình học",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g5-c2",
        "name": "Chủ đề 2: Số thập phân",
        "description": "Khái niệm số thập phân, so sánh số thập phân, viết số đo đại lượng dưới dạng số thập phân, làm tròn số thập phân",
        "icon": "🔢",
        "color": "#0ea5e9",
        "lessons": [
          {
            "id": "g5-c2-l1",
            "title": "Bài 10: Khái niệm số thập phân",
            "description": "Nhận biết số thập phân, phần nguyên, phần thập phân và các hàng của số thập phân",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c2-l2",
            "title": "Bài 11: So sánh các số thập phân",
            "description": "So sánh hai số thập phân bằng cách so sánh phần nguyên rồi phần thập phân",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c2-l3",
            "title": "Bài 12: Viết số đo đại lượng dưới dạng số thập phân",
            "description": "Đổi các số đo độ dài, khối lượng, diện tích sang số thập phân",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c2-l4",
            "title": "Bài 13: Làm tròn số thập phân",
            "description": "Làm tròn số thập phân đến hàng đơn vị, hàng phần mười, hàng phần trăm",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c2-l5",
            "title": "Bài 14: Luyện tập chung",
            "description": "Ôn tập số thập phân: đọc viết, so sánh, đổi đơn vị, làm tròn",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g5-c3",
        "name": "Chủ đề 3: Một số đơn vị đo diện tích",
        "description": "Ki-lô-mét vuông, héc-ta và các đơn vị đo diện tích; thực hành, trải nghiệm với đơn vị đo đại lượng",
        "icon": "🗺️",
        "color": "#14b8a6",
        "lessons": [
          {
            "id": "g5-c3-l1",
            "title": "Bài 15: Ki-lô-mét vuông. Héc-ta",
            "description": "Nhận biết đơn vị đo diện tích ki-lô-mét vuông (km²) và héc-ta (ha)",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c3-l2",
            "title": "Bài 16: Các đơn vị đo diện tích",
            "description": "Bảng đơn vị đo diện tích và cách đổi giữa các đơn vị",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c3-l3",
            "title": "Bài 17: Thực hành và trải nghiệm với một số đơn vị đo đại lượng",
            "description": "Vận dụng các đơn vị đo diện tích, khối lượng vào tình huống thực tế",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c3-l4",
            "title": "Bài 18: Luyện tập chung",
            "description": "Luyện tập đổi đơn vị đo diện tích và tính diện tích",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g5-c4",
        "name": "Chủ đề 4: Các phép tính với số thập phân",
        "description": "Cộng, trừ, nhân, chia số thập phân; nhân chia với 10, 100, 1 000 và với 0,1; 0,01; 0,001",
        "icon": "🧮",
        "color": "#f59e0b",
        "lessons": [
          {
            "id": "g5-c4-l1",
            "title": "Bài 19: Phép cộng số thập phân",
            "description": "Cộng hai số thập phân: đặt tính thẳng hàng, cộng như số tự nhiên rồi đặt dấu phẩy",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c4-l2",
            "title": "Bài 20: Phép trừ số thập phân",
            "description": "Trừ hai số thập phân theo quy tắc đặt tính thẳng hàng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c4-l3",
            "title": "Bài 21: Phép nhân số thập phân",
            "description": "Nhân số thập phân với số tự nhiên và nhân hai số thập phân",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c4-l4",
            "title": "Bài 22: Phép chia số thập phân",
            "description": "Chia số thập phân cho số tự nhiên và chia cho số thập phân",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c4-l5",
            "title": "Bài 23: Nhân, chia số thập phân với 10; 100; 1 000… hoặc với 0,1; 0,01; 0,001…",
            "description": "Nhân, chia nhẩm bằng cách dịch chuyển dấu phẩy",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c4-l6",
            "title": "Bài 24: Luyện tập chung",
            "description": "Luyện tập tổng hợp bốn phép tính với số thập phân",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g5-c5",
        "name": "Chủ đề 5: Một số hình phẳng. Chu vi và diện tích",
        "description": "Hình tam giác, hình thang, đường tròn; diện tích hình tam giác, hình thang, chu vi và diện tích hình tròn; thực hành đo, vẽ, lắp ghép",
        "icon": "📐",
        "color": "#3b82f6",
        "lessons": [
          {
            "id": "g5-c5-l1",
            "title": "Bài 25: Hình tam giác. Diện tích hình tam giác",
            "description": "Nhận biết hình tam giác và tính diện tích theo công thức S = a × h : 2",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c5-l2",
            "title": "Bài 26: Hình thang. Diện tích hình thang",
            "description": "Nhận biết hình thang và tính diện tích theo công thức S = (a + b) × h : 2",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c5-l3",
            "title": "Bài 27: Đường tròn. Chu vi và diện tích hình tròn",
            "description": "Bán kính, đường kính; chu vi C = d × 3,14; diện tích S = r × r × 3,14",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c5-l4",
            "title": "Bài 28: Thực hành và trải nghiệm đo, vẽ, lắp ghép, tạo hình",
            "description": "Vận dụng kiến thức hình phẳng để đo, vẽ và ghép hình trong thực tế",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c5-l5",
            "title": "Bài 29: Luyện tập chung",
            "description": "Luyện tập tính diện tích hình tam giác, hình thang, chu vi và diện tích hình tròn",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g5-c6",
        "name": "Chủ đề 6: Ôn tập học kì 1",
        "description": "Ôn tập số thập phân, các phép tính với số thập phân, hình phẳng, diện tích – chu vi và đo lường",
        "icon": "📚",
        "color": "#a855f7",
        "lessons": [
          {
            "id": "g5-c6-l1",
            "title": "Bài 30: Ôn tập số thập phân",
            "description": "Ôn tập đọc viết, so sánh, làm tròn số thập phân và đổi đơn vị đo",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c6-l2",
            "title": "Bài 31: Ôn tập các phép tính với số thập phân",
            "description": "Ôn tập cộng, trừ, nhân, chia số thập phân và tính giá trị biểu thức",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c6-l3",
            "title": "Bài 32: Ôn tập một số hình phẳng",
            "description": "Ôn tập đặc điểm hình tam giác, hình thang, hình tròn và các hình đã học",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c6-l4",
            "title": "Bài 33: Ôn tập diện tích, chu vi một số hình phẳng",
            "description": "Ôn tập công thức chu vi, diện tích các hình phẳng đã học",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c6-l5",
            "title": "Bài 34: Ôn tập đo lường",
            "description": "Ôn tập đơn vị đo độ dài, khối lượng, diện tích, thời gian và đổi đơn vị",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c6-l6",
            "title": "Bài 35: Ôn tập chung",
            "description": "Ôn tập tổng hợp kiến thức học kì 1: số thập phân, phép tính, hình học, đo lường",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g5-c7",
        "name": "Chủ đề 7: Tỉ số và các bài toán liên quan",
        "description": "Tỉ số, tỉ số phần trăm, tỉ lệ bản đồ, tìm hai số khi biết tổng (hiệu) và tỉ số, tìm giá trị phần trăm của một số, máy tính cầm tay",
        "icon": "％",
        "color": "#ef4444",
        "lessons": [
          {
            "id": "g5-c7-l1",
            "title": "Bài 36: Tỉ số. Tỉ số phần trăm",
            "description": "Nhận biết tỉ số của hai số và cách viết tỉ số dưới dạng phân số, tỉ số phần trăm",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c7-l2",
            "title": "Bài 37: Tỉ lệ bản đồ và ứng dụng",
            "description": "Đọc tỉ lệ bản đồ và tính độ dài thật, độ dài thu nhỏ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c7-l3",
            "title": "Bài 38: Tìm hai số khi biết tổng và tỉ số của hai số đó",
            "description": "Giải bài toán tìm hai số khi biết tổng và tỉ số bằng sơ đồ đoạn thẳng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c7-l4",
            "title": "Bài 39: Tìm hai số khi biết hiệu và tỉ số của hai số đó",
            "description": "Giải bài toán tìm hai số khi biết hiệu và tỉ số bằng sơ đồ đoạn thẳng",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c7-l5",
            "title": "Bài 40: Tìm tỉ số phần trăm của hai số",
            "description": "Tìm tỉ số phần trăm của hai số bằng cách lấy số thứ nhất chia số thứ hai rồi nhân với 100",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c7-l6",
            "title": "Bài 41: Tìm giá trị phần trăm của một số",
            "description": "Tìm giá trị phần trăm của một số rồi vận dụng vào tính tiền, giảm giá",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c7-l7",
            "title": "Bài 42: Máy tính cầm tay",
            "description": "Làm quen với các phím của máy tính cầm tay và dùng máy để tính toán, tính phần trăm",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c7-l8",
            "title": "Bài 43: Thực hành và trải nghiệm sử dụng máy tính cầm tay",
            "description": "Dùng máy tính cầm tay giải các bài toán thực tế về mua bán, phần trăm",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c7-l9",
            "title": "Bài 44: Luyện tập chung",
            "description": "Luyện tập tỉ số, tỉ số phần trăm, tỉ lệ bản đồ và hai bài toán tổng – tỉ, hiệu – tỉ",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g5-c8",
        "name": "Chủ đề 8: Thể tích. Đơn vị đo thể tích",
        "description": "Thể tích của một hình; xăng-ti-mét khối, đề-xi-mét khối, mét khối và quan hệ giữa các đơn vị",
        "icon": "🧊",
        "color": "#0891b2",
        "lessons": [
          {
            "id": "g5-c8-l1",
            "title": "Bài 45: Thể tích của một hình",
            "description": "Nhận biết thể tích của một hình qua việc so sánh bằng các hình lập phương nhỏ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c8-l2",
            "title": "Bài 46: Xăng-ti-mét khối. Đề-xi-mét khối",
            "description": "Nhận biết đơn vị đo thể tích cm³, dm³ và quan hệ 1 dm³ = 1 000 cm³",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c8-l3",
            "title": "Bài 47: Mét khối",
            "description": "Nhận biết mét khối (m³) và quan hệ với dm³, cm³, lít",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c8-l4",
            "title": "Bài 48: Luyện tập chung",
            "description": "Luyện tập đổi đơn vị đo thể tích và so sánh thể tích",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g5-c9",
        "name": "Chủ đề 9: Diện tích và thể tích của một số hình khối",
        "description": "Hình khai triển; diện tích xung quanh, diện tích toàn phần của hình hộp chữ nhật và hình lập phương; thể tích của hai hình đó",
        "icon": "📦",
        "color": "#7c3aed",
        "lessons": [
          {
            "id": "g5-c9-l1",
            "title": "Bài 49: Hình khai triển của hình lập phương, hình hộp chữ nhật và hình trụ",
            "description": "Nhận biết hình khai triển của hình lập phương, hình hộp chữ nhật và hình trụ",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c9-l2",
            "title": "Bài 50: Diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật",
            "description": "Tính diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c9-l3",
            "title": "Bài 51: Diện tích xung quanh và diện tích toàn phần của hình lập phương",
            "description": "Tính diện tích xung quanh và diện tích toàn phần của hình lập phương",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c9-l4",
            "title": "Bài 52: Thể tích của hình hộp chữ nhật",
            "description": "Tính thể tích hình hộp chữ nhật: V = a × b × c",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c9-l5",
            "title": "Bài 53: Thể tích của hình lập phương",
            "description": "Tính thể tích hình lập phương: V = a × a × a",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c9-l6",
            "title": "Bài 54: Thực hành tính toán và ước lượng thể tích một số hình khối",
            "description": "Ứng dụng tính và ước lượng thể tích vào đồ vật quanh em",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c9-l7",
            "title": "Bài 55: Luyện tập chung",
            "description": "Luyện tập diện tích xung quanh, toàn phần và thể tích hình khối",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g5-c10",
        "name": "Chủ đề 10: Số đo thời gian, vận tốc. Các bài toán liên quan đến chuyển động đều",
        "description": "Các đơn vị đo thời gian; cộng, trừ, nhân, chia số đo thời gian; vận tốc, quãng đường, thời gian của chuyển động đều",
        "icon": "🚗",
        "color": "#ea580c",
        "lessons": [
          {
            "id": "g5-c10-l1",
            "title": "Bài 56: Các đơn vị đo thời gian",
            "description": "Ôn tập quan hệ giữa các đơn vị đo thời gian",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c10-l2",
            "title": "Bài 57: Cộng, trừ số đo thời gian",
            "description": "Cộng, trừ số đo thời gian có hai đơn vị",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c10-l3",
            "title": "Bài 58: Nhân, chia số đo thời gian với một số",
            "description": "Nhân, chia số đo thời gian cho một số tự nhiên",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c10-l4",
            "title": "Bài 59: Vận tốc của một chuyển động đều",
            "description": "Tính vận tốc khi biết quãng đường và thời gian: v = s : t",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c10-l5",
            "title": "Bài 60: Quãng đường, thời gian của một chuyển động đều",
            "description": "Tính quãng đường s = v × t và thời gian t = s : v",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c10-l6",
            "title": "Bài 61: Thực hành tính toán và ước lượng về vận tốc, quãng đường, thời gian trong chuyển động đều",
            "description": "Đổi đơn vị vận tốc và ước lượng kết quả trong bài toán chuyển động",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c10-l7",
            "title": "Bài 62: Luyện tập chung",
            "description": "Luyện tập số đo thời gian và các bài toán chuyển động đều",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g5-c11",
        "name": "Chủ đề 11: Một số yếu tố thống kê và xác suất",
        "description": "Thu thập, phân loại, sắp xếp số liệu; biểu đồ hình quạt tròn; tỉ số của số lần lặp lại một sự kiện",
        "icon": "📊",
        "color": "#0d9488",
        "lessons": [
          {
            "id": "g5-c11-l1",
            "title": "Bài 63: Thu thập, phân loại, sắp xếp các số liệu",
            "description": "Thu thập số liệu, phân loại theo tiêu chí và sắp xếp theo thứ tự",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c11-l2",
            "title": "Bài 64: Biểu đồ hình quạt tròn",
            "description": "Đọc và nhận xét số liệu trên biểu đồ hình quạt tròn",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c11-l3",
            "title": "Bài 65: Tỉ số của số lần lặp lại một sự kiện so với tổng số lần thực hiện",
            "description": "Ghi lại kết quả thực hiện nhiều lần và tính tỉ số của số lần một sự kiện lặp lại",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c11-l4",
            "title": "Bài 66: Thực hành và trải nghiệm thu thập, phân tích, biểu diễn các số liệu thống kê",
            "description": "Thực hiện một cuộc khảo sát nhỏ: thu thập, phân tích và biểu diễn số liệu",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c11-l5",
            "title": "Bài 67: Luyện tập chung",
            "description": "Luyện tập số liệu thống kê, biểu đồ quạt tròn và tỉ số của số lần lặp lại",
            "type": "learn",
            "slides": []
          }
        ]
      },
      {
        "id": "g5-c12",
        "name": "Chủ đề 12: Ôn tập cuối năm",
        "description": "Ôn tập số tự nhiên, phân số, số thập phân; các phép tính; tỉ số, tỉ số phần trăm; hình học; đo lường; toán chuyển động đều; thống kê và xác suất",
        "icon": "🎓",
        "color": "#6366f1",
        "lessons": [
          {
            "id": "g5-c12-l1",
            "title": "Bài 68: Ôn tập số tự nhiên, phân số, số thập phân",
            "description": "Ôn tập đọc viết, so sánh các loại số đã học ở Tiểu học",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c12-l2",
            "title": "Bài 69: Ôn tập các phép tính với số tự nhiên, phân số, số thập phân",
            "description": "Ôn tập bốn phép tính với cả ba loại số",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c12-l3",
            "title": "Bài 70: Ôn tập tỉ số, tỉ số phần trăm",
            "description": "Ôn tập tỉ số, tỉ số phần trăm và các bài toán liên quan",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c12-l4",
            "title": "Bài 71: Ôn tập hình học",
            "description": "Ôn tập chu vi, diện tích, diện tích xung quanh, toàn phần và thể tích các hình",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c12-l5",
            "title": "Bài 72: Ôn tập đo lường",
            "description": "Ôn tập các đơn vị đo độ dài, khối lượng, diện tích, thể tích, thời gian",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c12-l6",
            "title": "Bài 73: Ôn tập toán chuyển động đều",
            "description": "Ôn tập ba công thức: vận tốc, quãng đường, thời gian và bài toán hai vật chuyển động",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c12-l7",
            "title": "Bài 74: Ôn tập một số yếu tố thống kê và xác suất",
            "description": "Ôn tập đọc số liệu, biểu đồ và tính tỉ số của số lần lặp lại",
            "type": "learn",
            "slides": []
          },
          {
            "id": "g5-c12-l8",
            "title": "Bài 75: Ôn tập chung",
            "description": "Ôn tập tổng hợp toàn bộ kiến thức Toán Lớp 5",
            "type": "learn",
            "slides": []
          }
        ]
      }
    ]
  }
];
