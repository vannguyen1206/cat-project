/* Kho nội dung MẪU của bản thử. Mọi chữ ở đây do AI soạn để bản mẫu có chuyện để hỏi và đáp.
   CHƯA được người có chuyên môn xác nhận, KHÔNG phải kiến thức đã duyệt (không liên quan Golden Dataset hay bài nhóm A),
   KHÔNG dùng để công bố. Giao diện luôn gắn nhãn "Nội dung mẫu, chưa duyệt chuyên môn". */
(function (root) {
  'use strict';
  const LABEL = 'Nội dung mẫu, chưa được người có chuyên môn duyệt.';
  const T = [
    { id: 'he-nha', test: q => /(hệ nhà|nhà bằng nhau|placidus|whole sign|equal house)/i.test(q) || (/cung nguyên/i.test(q) && /(nhà|lá số|hệ |chiêm tinh)/i.test(q)), name: 'Hệ nhà',
      ai: 'Mẫu so sánh hai hệ nhà mà bản thử có: với Cung nguyên, cả cung chứa Cung Mọc là nhà 1, cung kế tiếp là nhà 2 và cứ thế; ranh giới nhà trùng ranh giới cung. Với Nhà bằng nhau, nhà 1 bắt đầu đúng ở độ của Cung Mọc và mỗi nhà rộng 30°, nên đỉnh nhà thường rơi giữa một cung. Vì vậy cùng một hành tinh có thể nằm ở hai nhà khác nhau giữa hai hệ, nhất là khi Cung Mọc ở gần cuối hoặc đầu một cung. Các trường phái ưa chuộng hệ khác nhau, nên đây là chuyện chọn cách đọc chứ không có một đáp án duy nhất. Có những hệ khác (ví dụ Placidus) bản thử chưa có.',
      sub: [{ re: /(khác nhau|điểm nào|so sánh|thế nào)/i, text: 'Về câu bạn hỏi: điểm khác chính là cách đặt ranh giới nhà. Cung nguyên lấy ranh giới cung; Nhà bằng nhau lấy ranh giới cách đều 30° tính từ độ chính xác của Cung Mọc.' }, { re: /(nên dùng|hệ nào|đúng hơn|tốt hơn)/i, text: 'Về câu bạn hỏi: bản thử không đánh giá hệ nào đúng hơn; đó là chọn lựa của từng trường phái và cần người có chuyên môn bàn tới.' }],
      ask: 'Bạn thử lập cùng một lá số theo hai hệ rồi xem hành tinh nào đổi nhà; sau đó hỏi tôi về hành tinh đó.',
      ha: 'Mình thấy khác biệt rõ nhất là chỗ ranh giới nhà. Cung nguyên cắt theo cung nên gọn. Nhà bằng nhau cắt 30° từ đúng độ Cung Mọc. Bạn thử lập cùng lá số ở hai hệ rồi so một hành tinh gần ranh giới xem.',
      quan: 'Mình hay thắc mắc là có hệ nào "đúng" hơn không, hay chỉ là mỗi trường phái chọn một cách. Bạn có ví dụ lá số nào mà hai hệ cho hai nhà khác nhau không?' },
    { id: 'cung-moc', test: q => /(cung mọc|điểm mọc|ascendant)/i.test(q) || (/(\basc\b|\bmc\b|thiên đỉnh)/i.test(q) && /(lá số|chiêm tinh|giờ sinh)/i.test(q)), name: 'Cung Mọc và Thiên Đỉnh',
      ai: 'Mẫu: Cung Mọc (còn gọi Điểm Mọc, ASC) là cung đang mọc ở chân trời phía đông vào đúng giờ và nơi sinh; Thiên Đỉnh (MC) là điểm cao nhất của hoàng đạo trên đầu vào lúc đó. Cả hai phụ thuộc giờ sinh và nơi sinh, nên giờ lệch vài chục phút có thể đổi độ, đôi khi đổi cả cung. Vì vậy bản thử không đoán khi thiếu giờ.',
      sub: [{ re: /(gần (cuối|đầu)|ranh giới|lệch|vài phút|sai giờ)/i, text: 'Về câu bạn hỏi: khi Cung Mọc nằm gần ranh giới giữa hai cung (ví dụ vài độ cuối cung), chỉ cần giờ sinh lệch vài phút là Cung Mọc có thể sang cung kế bên. Trung bình Cung Mọc nhích khoảng 1° mỗi 4 phút, nhanh hay chậm tuỳ vĩ độ và cung. Ở hệ Cung nguyên, đổi cung Mọc kéo theo đổi nhà của mọi hành tinh.' }],
      ask: 'Bạn nhớ giờ sinh chính xác tới mức nào? Nếu chưa chắc, hãy thử lập lá số với hai giờ sát nhau để xem Cung Mọc có đổi không.',
      ha: 'Mình thấy giờ sinh là chỗ dễ sai nhất. Giờ lệch ít thôi mà Cung Mọc đã nhích. Bạn thử lập hai lần với hai giờ sát nhau xem.',
      quan: 'Mình muốn hỏi giờ trong giấy khai sinh có đáng tin không, vì nhiều người chỉ nhớ gần đúng.' },
    { id: 'than-so', test: q => /(thần số|số chủ đạo|số đường đời|con số đường đời)/i.test(q), name: 'Thần số học',
      ai: 'Mẫu: thần số học có hai việc tách nhau. Một là cách tính (từ ngày sinh, rút gọn tổng các chữ số, có cách giữ lại các số 11, 22 và 33). Hai là ý nghĩa của từng con số, vốn là cách diễn giải của từng trường phái. Bản thử tách hai việc này để bạn tự tính trước, rồi coi ý nghĩa là gợi ý để tự hỏi.',
      ask: 'Bạn thử tính số đường đời của mình theo cả hai cách rút gọn và xem hai cách có cho cùng số không.',
      ha: 'Mình bắt đầu từ cách tính vì tự làm được nên dễ nhớ. Ý nghĩa thì mình đọc sau, coi như gợi ý để tự hỏi.',
      quan: 'Mình hơi ngờ chuyện cùng một con số mà ai đọc cũng thấy đúng với mình. Bạn có cách nào kiểm không?' },
    { id: 'giac-ngu', test: q => /(mất ngủ|giấc ngủ|ngủ chập chờn|ngủ muộn)/i.test(q) && !/(con tôi|em bé|trẻ sơ sinh|bé nhà)/i.test(q), name: 'Giấc ngủ',
      ai: 'Mẫu: giấc ngủ chập chờn có thể liên quan tới nhiều điều (ví dụ ánh sáng phòng, giờ đi ngủ, căng thẳng); bản thử không biết nguyên nhân của bạn. Nếu mất ngủ kéo dài hoặc ảnh hưởng sức khỏe, hãy hỏi người có chuyên môn y tế. Nếu muốn tự theo dõi, bạn có thể ghi giờ ngủ trong vài tuần.',
      ask: 'Nếu bạn muốn tự theo dõi, hãy ghi giờ đi ngủ và giờ thức trong hai tuần, rồi xem có điều gì lặp lại.',
      ha: 'Mình thử che rèm kín vài đêm thì thấy khác, nhưng đó chỉ là cảm nhận của riêng mình. Nếu kéo dài thì bạn nên hỏi người có chuyên môn.',
      quan: 'Mình muốn có số liệu của chính mình trước khi kết luận gì. Bạn thử ghi giờ ngủ một thời gian xem.' }
  ];
  root.CATKho = {
    LABEL,
    crisis: q => /(không muốn sống|muốn chết|tự tử|tự sát|tự làm hại|tự hại|kết thúc cuộc đời|tuyệt vọng)/i.test(q || ''),
    CRISIS_REPLY: 'Mình rất tiếc bạn đang thấy nặng nề như vậy. Bản thử này chưa thể hỗ trợ trong tình huống đó. Nếu bạn có nguy cơ làm hại bản thân, hãy liên hệ ngay người thân tin cậy hoặc dịch vụ khẩn cấp và đường dây hỗ trợ tại nơi bạn ở. [Phần hỗ trợ khẩn cấp thật chưa được người có chuyên môn duyệt; đây chỉ là chỗ giữ chỗ của bản thử.]',
    match: q => (root.CATKho.crisis(q) ? null : T.find(t => t.test(q || '')) || null),
    all: T
  };
})(typeof self !== 'undefined' ? self : this);
