// Dữ liệu câu hỏi gốc được trích xuất nguyên văn từ File 1 (109 câu) và File 3 (59 câu).
// Các câu hỏi trùng hoàn toàn nội dung và phương án được gộp thành 1 bản ghi duy nhất,
// đồng thời lưu đầy đủ thông tin nguồn gốc trong `sources`.

export const RAW_STATS = {
  file1Count: 109,
  file3Count: 59,
  totalRaw: 168
};

export const QUESTIONS = [
  {
    id: "Q001",
    chapter: 5,
    topic: "Số dư đảm phí",
    question: "“số dư đảm phí” (contribution Margin) là chỉ tiêu biểu hiện chênh lệch giữa khoản nào?",
    options: {
      A: "Doanh thu với định phí sản xuất kinh doanh.",
      B: "Doanh thu với biên phí sản xuất kinh doanh.",
      C: "Lợi nhuận với tổng chi phí.",
      D: "Lợi nhuận với doanh thu."
    },
    sources: ["File 1 - Phần 1 (Câu 1)", "File 1 - Phần 5 (Câu 8)"]
  },
  {
    id: "Q002",
    chapter: 5,
    topic: "Điểm hòa vốn",
    question: "“Điểm hòa vốn” (Break even point) được định nghĩa là một điểm mà tại đó điều gì xảy ra?",
    options: {
      A: "Tổng doanh thu đạt mức tối đa.",
      B: "Lợi nhuận của nông trại đạt mức cao nhất.",
      C: "Doanh thu bằng chi phí hoặc số dư đảm phí bằng định phí sản xuất kinh doanh.",
      D: "Doanh thu an toàn đạt mức cao nhất."
    },
    sources: ["File 1 - Phần 1 (Câu 2)", "File 1 - Phần 5 (Câu 55)"]
  },
  {
    id: "Q003",
    chapter: 5,
    topic: "Tỷ suất doanh lợi tài sản (ROA)",
    question: "Chỉ tiêu “Tỷ suất doanh lợi tài sản (ROA)” phản ánh điều gì?",
    options: {
      A: "Khả năng thanh toán nợ của nông trại.",
      B: "Khả năng sinh lợi (hiệu quả) được tạo ra từ toàn bộ tài sản.",
      C: "Khả năng kiểm soát chi phí của nông trại.",
      D: "Mức độ nợ phải trả so với vốn chủ sở hữu."
    },
    sources: ["File 1 - Phần 1 (Câu 3)", "File 1 - Phần 5 (Câu 74)"]
  },
  {
    id: "Q004",
    chapter: 5,
    topic: "Phương hướng nâng cao hiệu quả",
    question: "Để nâng cao hiệu quả trong sản xuất kinh doanh nông trại, một trong những phương hướng cơ bản là gì?",
    options: {
      A: "Cố định đầu ra, tăng đầu vào.",
      B: "Tăng đầu vào nhưng đầu ra tăng chậm hơn.",
      C: "Đầu vào và đầu ra đều thay đổi nhưng tốc độ tăng đầu ra lớn hơn tốc độ tăng đầu vào.",
      D: "Luôn giữ nguyên quy mô sản xuất."
    },
    sources: ["File 1 - Phần 1 (Câu 5)", "File 3 (Câu 25)"]
  },
  {
    id: "Q005",
    chapter: 5,
    topic: "Ma trận SWOT",
    question: "Một trong những ưu điểm của ma trận SWOT là gì?",
    options: {
      A: "Luôn chỉ ra phương án chiến lược tốt nhất.",
      B: "Dễ dàng đánh giá các yếu tố một cách khách quan tuyệt đối.",
      C: "Là công cụ tổng hợp giúp trang trại thấy được đầy đủ thế và lực, cơ hội và nguy cơ.",
      D: "Chỉ tập trung vào các yếu tố bên trong nông trại."
    },
    sources: ["File 1 - Phần 1 (Câu 6)", "File 3 (Câu 52)"]
  },
  {
    id: "Q006",
    chapter: 5,
    topic: "Phương pháp bình quân di động",
    question: "Khi phân tích xu hướng bằng phương pháp bình quân di động mục đích chính là gì?",
    options: {
      A: "Đưa ra số liệu cụ thể trong tương lai.",
      B: "So sánh số liệu với các tiêu chuẩn đã định trước.",
      C: "Điều chỉnh dãy số có biến động tăng giảm thất thường để vạch ra xu thế phát triển cơ bản của hiện tượng.",
      D: "Chỉ phân tích số liệu của từng năm riêng lẻ."
    },
    sources: ["File 1 - Phần 1 (Câu 7)", "File 1 - Phần 4 (Câu 33)", "File 1 - Phần 5 (Câu 1)", "File 3 (Câu 33)"]
  },
  {
    id: "Q007",
    chapter: 5,
    topic: "Phương hướng nâng cao hiệu quả",
    question: "Phương hướng nâng cao hiệu quả sản xuất kinh doanh nông trại nào được coi là đòi hỏi kỹ năng quản trị cao của chủ nông trại?",
    options: {
      A: "Cố định đầu vào, tăng đầu ra.",
      B: "Cố định đầu ra, giảm đầu vào.",
      C: "Tăng đầu ra, giảm đầu vào.",
      D: "Đầu vào và đầu ra đều thay đổi theo cùng một tốc độ."
    },
    sources: ["File 1 - Phần 1 (Câu 8)"]
  },
  {
    id: "Q008",
    chapter: 1,
    topic: "Khái niệm kinh tế nông trại",
    question: "Khái niệm “ Kinh tế nông trại” được định nghĩa là gì?",
    options: {
      A: "Là hình thức tổ chức kinh tế cơ sở của sản xuất nông nghiệp chỉ dựa vào lao động gia đinh và không có sự can thiệp của thị trường.",
      B: "Là một hình thức tổ chức kinh tế cơ sở của sản xuất nông nghiệp dựa trên cơ sở hiệp tác và phân công lao động xã hội, sử dụng tư liệu sản xuất và hoạt động sản xuất kinh doanh phù hợp với yêu cầu của nền kinh tế thị trường được Nhà nước bảo hộ.",
      C: "Là một mô hình sản xuất nông nghiệp tự cấp tự túc, không có mục đích sản xuất hàng hóa.",
      D: "Là tập đoàn kinh tế lớn chuyên sản xuất nông sản hàng hóa cho xuất khẩu."
    },
    sources: ["File 1 - Phần 1 (Câu 9)", "File 1 - Phần 5 (Câu 12)"]
  },
  {
    id: "Q009",
    chapter: 1,
    topic: "Nghị quyết 03/2000/NQ-CP",
    question: "Đặc trưng chủ yếu nào sau đây không phải của kinh tế nông trại theo Nghị quyết 03/2000/NQ-CP của chính phủ Việt Nam?",
    options: {
      A: "Mục đích sản xuất nông Lâm thủy sản hàng hóa với quy mô lớn.",
      B: "Mức độ tập trung hóa và chuyên môn hóa các điều kiện và yếu tố sản xuất cao hơn hẳn so với sản xuất nông hộ.",
      C: "Chủ nông trại chỉ sử dụng lao động gia đình và không thuê lao động thêm ngoài.",
      D: "Chủ nông trại có kiến thức và kinh nghiệm trực tiếp điều hành sản xuất, biết áp dụng tiến bộ khoa học kỹ thuật."
    },
    sources: ["File 1 - Phần 1 (Câu 10)"]
  },
  {
    id: "Q010",
    chapter: 1,
    topic: "Thông tư 27/2011/TT-BNNPTNT",
    question: "Theo thông tư số 27/2011/TT-BNNPTNT, một cơ sở trồng trọt ở Đồng bằng Sông Cửu Long cần đạt diện tích tối thiểu bao nhiêu để được coi là kinh tế trang trại?",
    options: {
      A: "2,1 ha.",
      B: "3,1 ha.",
      C: "5,0 ha.",
      D: "10 ha."
    },
    sources: ["File 1 - Phần 1 (Câu 11)"]
  },
  {
    id: "Q011",
    chapter: 1,
    topic: "Lịch sử phát triển tại Việt Nam",
    question: "Tính đến năm 1999, số lượng nông trại trên cả nước Việt Nam là bao nhiêu?",
    options: {
      A: "5,125 nông trại.",
      B: "13,246 nông trại.",
      C: "90,167 nông trại.",
      D: "29,500 nông trại."
    },
    sources: ["File 1 - Phần 1 (Câu 12)"]
  },
  {
    id: "Q012",
    chapter: 1,
    topic: "Phân loại trang trại",
    question: "Mô hình trang trại nào được xác định khi có tỷ trọng giá trị sản lượng nông sản hàng hóa của nhanh chiếm trên 50% cơ cấu giá trị sản lượng hàng hóa của trang trại trong năm?",
    options: {
      A: "Trang trại tổng hợp.",
      B: "Trang trại chuyên ngành (trồng trọt, chăn nuôi, lâm nghiệp, nuôi trồng thủy sản)",
      C: "Trang trại gia đình.",
      D: "Trang trại liên doanh."
    },
    sources: ["File 1 - Phần 1 (Câu 13)", "File 1 - Phần 4 (Câu 20)", "File 3 (Câu 20)", "File 3 (Câu 41)"]
  },
  {
    id: "Q013",
    chapter: 1,
    topic: "Kinh tế nông trại thế giới",
    question: "Kinh tế nông trại trên thế giới hình thành và phát triển trong điều kiện nào?",
    options: {
      A: "Nền kinh tế tự cấp tự túc.",
      B: "Nền kinh tế thị trường.",
      C: "Nền kinh tế tập trung bao cấp.",
      D: "Nền kinh tế kế hoạch hóa."
    },
    sources: ["File 1 - Phần 1 (Câu 14)", "File 3 (Câu 55)"]
  },
  {
    id: "Q014",
    chapter: 1,
    topic: "Đặc điểm kinh tế nông trại",
    question: "So với nên kinh tế tiểu nông tự cấp tự túc, kinh tế nông trại có đặc điểm gì nổi bật?",
    options: {
      A: "Chủ yếu sản xuất để tự tiêu dùng trong gia đinh.",
      B: "Chủ nông trại bán ra thị trường hầu hết sản phẩm làm ra.",
      C: "Quy mô sản xuất nhỏ lẻ, phân tán.",
      D: "Ít áp dụng tiến bộ kỹ thuật vào sản xuất."
    },
    sources: ["File 1 - Phần 1 (Câu 15)", "File 1 - Phần 5 (Câu 42)"]
  },
  {
    id: "Q015",
    chapter: 1,
    topic: "Nghị quyết 03/2000/NQ-CP",
    question: "Theo Nghị quyết 03/2000/NQ-CP của Chính phủ Việt Nam, một trong những đặc trưng của nông trại là gì?",
    options: {
      A: "Mục đích sản xuất chính là tự cung tự cấp.",
      B: "Mức độ tập trung hóa và chuyên môn hóa thấp hơn nông hộ.",
      C: "Chủ nông trại có kiến thức và kinh nghiệm trực tiếp điều hành sản xuất, biết áp dụng tiến bộ khoa học kỹ thuật.",
      D: "Luôn sử dụng lao động thuê ngoài không giới hạn."
    },
    sources: ["File 1 - Phần 1 (Câu 16)"]
  },
  {
    id: "Q016",
    chapter: 1,
    topic: "Khó khăn của kinh tế nông trại",
    question: "Yếu tố nào sau đây được nhận định là “khó khăn trở ngại hàng đầu” đối với sự phát triển của kinh tế nông trại Việt Nam?",
    options: {
      A: "Năng lực quản lý của chủ nông trại.",
      B: "Thiếu vốn đầu tư tín dụng.",
      C: "Chính sách thuế chưa rõ ràng.",
      D: "Thị trường và sự biến động của thị trường trong và ngoài nước."
    },
    sources: ["File 1 - Phần 1 (Câu 18)", "File 1 - Phần 5 (Câu 22)"]
  },
  {
    id: "Q017",
    chapter: 1,
    topic: "Kinh nghiệm quốc tế (Malaysia)",
    question: "Bài học từ Malaysia trong việc phát triển ngành dầu cọ cho thấy vai trò quan trọng của yếu tố nào?",
    options: {
      A: "Chỉ dựa vào vốn tự có của nông dân.",
      B: "Sự định hướng ưu tiên chiến lược sản xuất nông nghiệp và chính sách khuyến khích từ nhà nước.",
      C: "Hoàn toàn phụ thuộc vào thị trường xuất khẩu.",
      D: "Cắt giảm thuế nông nghiệp đến mức tối đa."
    },
    sources: ["File 1 - Phần 1 (Câu 20)"]
  },
  {
    id: "Q018",
    chapter: 1,
    topic: "Đặc trưng kinh tế nông trại",
    question: "Đặc trưng “chuyên môn hóa, tập trung hóa sản xuất hàng hóa và dịch vụ theo yêu cầu của thị trường, quy mô sản xuất lớn, có lợi nhuận cao thuộc về loại hình nông trại nào?",
    options: {
      A: "Nông hộ gia đình truyền thống.",
      B: "Kinh tế tự cấp tự túc.",
      C: "Kinh tế nông trại.",
      D: "Mô hình sản xuất công nghiệp hóa hoàn toàn."
    },
    sources: ["File 1 - Phần 1 (Câu 21)", "File 1 - Phần 5 (Câu 79)"]
  },
  {
    id: "Q019",
    chapter: 2,
    topic: "Tiêu chuẩn của mục tiêu",
    question: "Một trong những tiêu chuẩn của mục tiêu trong quản trị nông trại là “tính linh hoạt” điều này có nghĩa là gì?",
    options: {
      A: "Mục tiêu phải đủ linh hoạt để điều chỉnh cho phù hợp với những cơ hội và nguy cơ của môi trường.",
      B: "Mục tiêu phải là một mục tiêu cụ thể, rõ ràng.",
      C: "Mục tiêu phải luôn cố định và không thay đổi.",
      D: "Mục tiêu phải định ra dưới dạng các chỉ tiêu có thể đánh giá hoặc định lượng được."
    },
    sources: ["File 1 - Phần 2 (Câu 2)", "File 1 - Phần 4 (Câu 56)", "File 1 - Phần 5 (Câu 76)", "File 3 (Câu 56)"]
  },
  {
    id: "Q020",
    chapter: 2,
    topic: "Ra quyết định trong điều kiện có rủi ro",
    question: "Khi ra quyết định trong điều kiện “ có rủi ro”, người ra quyết định biết được điều gì?",
    options: {
      A: "Biết chắc kết quả cuối cùng của mỗi phương án.",
      B: "Không biết rõ kết quả cuối cùng của mỗi phương án và cũng không biết xác suất xảy ra.",
      C: "Chưa biết rõ kết quả cuối cùng của mỗi phương án, nhưng biết được xác suất xảy ra của mỗi phương án.",
      D: "Chỉ biết các phương án có thể xảy ra nhưng không biết kết quả."
    },
    sources: ["File 1 - Phần 2 (Câu 4)", "File 1 - Phần 4 (Câu 4)"]
  },
  {
    id: "Q021",
    chapter: 2,
    topic: "Nguồn rủi ro sản xuất nông nghiệp",
    question: "Nguồn rủi ro chính trong lĩnh vực sản xuất nông nghiệp liên quan đến cây trồng và vật nuôi thường là gì?",
    options: {
      A: "Biến động lãi suất trong tương lai.",
      B: "Sự thay đổi giá trị thị trường của các khoản thế chấp.",
      C: "Các tiến trình sinh học chịu tác động của thời tiết, dịch bệnh, côn trùng, cỏ dại, sự thay đổi thức ăn và độ phì của đất.",
      D: "Các chính sách xuất khẩu và sức mạnh của nền kinh tế."
    },
    sources: ["File 1 - Phần 2 (Câu 5)", "File 1 - Phần 4 (Câu 51)", "File 1 - Phần 5 (Câu 66)", "File 3 (Câu 51)"]
  },
  {
    id: "Q022",
    chapter: 2,
    topic: "Nguyên tắc Maximin",
    question: "Trong phương pháp ra quyết định “Maximin”, chủ nông trại sẽ lựa chọn phương án nào?",
    options: {
      A: "Phương án cho kết quả cao nhất.",
      B: "Phương án có giá trị kỳ vọng cao nhất.",
      C: "Phương án có kết quả tốt nhất trong những trường hợp xấu nhất có thể xảy ra.",
      D: "Phương án có khoảng biến thiên thấp nhất."
    },
    sources: ["File 1 - Phần 2 (Câu 6)", "File 1 - Phần 5 (Câu 35)", "File 3 (Câu 46)"]
  },
  {
    id: "Q023",
    chapter: 2,
    topic: "Giá trị kỳ vọng (EMV)",
    question: "Khi tinh toán Giá trị kỳ vọng (EMV), công thức được sử dụng là gì?",
    options: {
      A: "EMV = ⅀vi*Pi (lưu ý Pi là xác suất xảy ra tình huống i).",
      B: "EMV = Q/x.",
      C: "EMV = Px*Q.",
      D: "EMV = TR-TC."
    },
    sources: ["File 1 - Phần 2 (Câu 7)", "File 1 - Phần 4 (Câu 29)", "File 3 (Câu 29)"]
  },
  {
    id: "Q024",
    chapter: 3,
    topic: "Phân phối nguồn lực đầu vào có hạn",
    question: "Mục tiêu của việc phân phối ưu nguồn lực đầu vào có hạn là để đảm bảo điều gì?",
    options: {
      A: "Đảm bảo rằng chỉ một sản phẩm được sản xuất.",
      B: "Đảm bảo rằng doanh thu biên tương đương cho các sản phẩm đầu vào khác nhau.",
      C: "Đảm bảo rằng tất cả các đầu vào đều được sử dụng hết.",
      D: "Đảm bảo rằng chi phí sản xuất là tối đa."
    },
    sources: ["File 1 - Phần 2 (Câu 8)", "File 1 - Phần 4 (Câu 16)", "File 3 (Câu 16)"]
  },
  {
    id: "Q025",
    chapter: 2,
    topic: "Phân loại quyết định theo tính cấp thiết",
    question: "Theo phân loại quyết định dựa trên tính cấp thiết, loại quyết định “Quan trọng nhưng không khẩn cấp” thường đòi hỏi chủ nông trại làm gì?",
    options: {
      A: "Phải khẩn trương ra quyết định để tranh bỏ lỡ cơ hội.",
      B: "Có thể thông qua nhanh những bước ra quyết định và không cần những thông tin hoàn hảo.",
      C: "Cần làm tốt công tác hoạch định để tranh biến chúng thành loại “quan trọng và khẩn cấp”.",
      D: "Không cần quan tâm vì chúng không ảnh hưởng nhiều đến hoạt động."
    },
    sources: ["File 1 - Phần 2 (Câu 9)", "File 1 - Phần 5 (Câu 13)"]
  },
  {
    id: "Q026",
    chapter: 2,
    topic: "Tiêu chuẩn của mục tiêu",
    question: "Tiêu chí nào sau đây không phải là tiêu chuẩn của một mục tiêu tốt được đề cập trong nguồn?",
    options: {
      A: "Tính cụ thể.",
      B: "Tính cứng nhắc.",
      C: "Tính định lượng.",
      D: "Tính khả thi."
    },
    sources: ["File 1 - Phần 2 (Câu 10)"]
  },
  {
    id: "Q027",
    chapter: 2,
    topic: "Ba câu hỏi cơ bản trong quản trị",
    question: "Đặc trưng cơ bản của những vấn đề mà nhà quản trị nông trại phải giải quyết khi ra quyết định là gì?",
    options: {
      A: "Định giá tài sản và quản lý vốn.",
      B: "Kiểm soát chi phí và tối đa hóa năng suất.",
      C: "Sản xuất cái gì? Sản xuất như thế nào? Sản xuất bao nhiêu?",
      D: "Tuyển dụng lao động và tiếp thị sản phẩm."
    },
    sources: ["File 1 - Phần 2 (Câu 11)", "File 1 - Phần 4 (Câu 43)", "File 3 (Câu 43)", "File 3 (Câu 57)"]
  },
  {
    id: "Q028",
    chapter: 2,
    topic: "Tiêu chuẩn của mục tiêu",
    question: "Tiêu chuẩn nào sau đây không phải là tiêu chuẩn của một mục tiêu tốt trong quản trị nông trại?",
    options: {
      A: "Tính cụ thể.",
      B: "Tính định lượng.",
      C: "Tính khả thi.",
      D: "Tính độc lập hoàn toàn với các mục tiêu khác."
    },
    sources: ["File 1 - Phần 2 (Câu 12)"]
  },
  {
    id: "Q029",
    chapter: 2,
    topic: "Phân loại quyết định theo khả năng hủy bỏ",
    question: "Khi một quyết định có thể bị hủy bỏ một cách dễ dàng và nhanh chóng nếu nó không tối ưu, quyết định đó thuộc loại nào về khả năng hủy bỏ?",
    options: {
      A: "Quyết định quan trọng.",
      B: "Quyết định không thường xuyên.",
      C: "Quyết định có khả năng hủy bỏ dễ dàng.",
      D: "Quyết định cấp thiết."
    },
    sources: ["File 1 - Phần 2 (Câu 13)"]
  },
  {
    id: "Q030",
    chapter: 2,
    topic: "Nguyên tắc Maximin",
    question: "Trong ra quyết định dưới điều kiện có rủi ro, nguyên tắc Maximin thường được áp dụng cho đối tượng nào?",
    options: {
      A: "Người thích rủi ro.",
      B: "Người trung hòa rủi ro.",
      C: "Người rất sợ rủi ro, né tránh rủi ro.",
      D: "Người không quan tâm đến lợi nhuận."
    },
    sources: ["File 1 - Phần 2 (Câu 14)", "File 3 (Câu 5)"]
  },
  {
    id: "Q031",
    chapter: 2,
    topic: "Nguồn rủi ro trong nông nghiệp",
    question: "Nguồn rủi ro nào sau đây không được đề cập là rủi ro trong lĩnh vực sản xuất nông nghiệp?",
    options: {
      A: "Thời tiết, dịch bệnh, côn trùng, cỏ dại.",
      B: "Sự thay đổi thức ăn và độ phì của đất.",
      C: "Công nghệ mới.",
      D: "Biến động lãi suất cho vay."
    },
    sources: ["File 1 - Phần 2 (Câu 15)", "File 3 (Câu 7)"]
  },
  {
    id: "Q032",
    chapter: 2,
    topic: "Giải pháp hạn chế rủi ro",
    question: "Giải pháp nào giúp chủ nông trại hạn chế được rủi ro do giá cả hoặc dịch bệnh, mặc dù phải tốn thêm chi phí và làm giảm lợi nhuận?",
    options: {
      A: "Đa dạng hóa sản phẩm.",
      B: "Dự trữ tài chính.",
      C: "Linh hoạt trong kinh doanh.",
      D: "Mua bảo hiểm."
    },
    sources: ["File 1 - Phần 2 (Câu 16)"]
  },
  {
    id: "Q033",
    chapter: 2,
    topic: "Kỹ năng quản trị của chủ nông trại",
    question: "Yếu tố nào sau đây được xem là điểm khác biệt cơ bản và quan trọng trong kỹ năng quản trị giữa nhà quản trị doan nghiệp cấp cao và chủ nông trại?",
    options: {
      A: "Kỹ năng tư duy.",
      B: "Kỹ năng nhân sự.",
      C: "Kỹ năng quản lý kinh tế.",
      D: "Kỹ năng chuyên môn kỹ thuật."
    },
    sources: ["File 1 - Phần 2 (Câu 17)", "File 1 - Phần 4 (Câu 21)", "File 3 (Câu 21)"]
  },
  {
    id: "Q034",
    chapter: 2,
    topic: "Quy trình ra quyết định",
    question: "Bước đâu tiên trong quy trinh ra quyết định được trình bày trong nguồn là gì?",
    options: {
      A: "Lựa chọn dữ liệu và thông tin.",
      B: "Nhận dạng và xác định rõ vấn đề.",
      C: "Nhận dạng và phân tích các phương án.",
      D: "Thi hành quyết định."
    },
    sources: ["File 1 - Phần 2 (Câu 19)", "File 1 - Phần 4 (Câu 26)", "File 1 - Phần 5 (Câu 51)", "File 3 (Câu 26)", "File 3 (Câu 28)"]
  },
  {
    id: "Q035",
    chapter: 3,
    topic: "Quy luật năng suất biên giảm dần",
    question: "Quy luật năng suất biên giảm dần phát biểu rằng khi tăng thêm một yếu tố đầu vào biến đổi trong khi các yếu tố khác giữ nguyên, điều gì sẽ xảy ra?",
    options: {
      A: "Năng suất biên của yếu tố đầu vào đó ngày căng tăng lên.",
      B: "Năng suất biên của yếu tố đầu vào đó ngày càng giảm xuống.",
      C: "Năng suất trung bình của yếu tố đầu vào đó ngày căng tăng lên.",
      D: "Sản lượng đầu ra sẽ giảm."
    },
    sources: ["File 1 - Phần 3 (Câu 1)", "File 3 (Câu 45)"]
  },
  {
    id: "Q036",
    chapter: 3,
    topic: "Chi phí cơ hội",
    question: "“Chi phí cơ hội” được định nghĩa là gì?",
    options: {
      A: "Là chi phí bằng tiền mà doanh nghiệp đã chi ra để mua các yếu tố đầu vào.",
      B: "Là phần giá trị của thu nhập (hay lợi nhuận) bị bỏ lỡ (bị mất đi- lớn nhất) khi thực hiện phương án này mà không thực hiện phương án khác.",
      C: "Là tổng chi phí cố định và chi phí biến đổi.",
      D: "Là chi phí phát sinh khi có cơ hội kinh doanh mới."
    },
    sources: ["File 1 - Phần 3 (Câu 2)", "File 3 (Câu 50)"]
  },
  {
    id: "Q037",
    chapter: 3,
    topic: "Biến phí",
    question: "Biến phí là loại chi phí có đặc điểm gì khi xét về tổng số?",
    options: {
      A: "Không thay đổi theo mức độ hoạt động.",
      B: "Thay đổi tỷ lệ thuận với mức độ hoạt động.",
      C: "Luôn là một hằng số.",
      D: "Chỉ thay đổi khi mức độ hoạt động đạt đến một giới hạn nhất định."
    },
    sources: ["File 1 - Phần 3 (Câu 3)", "File 3 (Câu 31)"]
  },
  {
    id: "Q038",
    chapter: 3,
    topic: "Nguyên lý thay thế đầu vào",
    question: "Khi xác định tổ hợp đầu vào để sản xuất với chi phí nhỏ nhất bằng phương pháp biên tế, điều kiện cần đạt được là gì?",
    options: {
      A: "Tỷ lệ thay thế = tỷ lệ giá đầu vào",
      B: "Tổng chi phí là lớn nhất",
      C: "Năng suất biên đạt cực đại",
      D: "Năng suất trung bình bằng không."
    },
    sources: ["File 1 - Phần 3 (Câu 4)", "File 3 (Câu 19)", "File 3 (Câu 38)"]
  },
  {
    id: "Q039",
    chapter: 3,
    topic: "Nguyên lý thay thế đầu ra",
    question: "Khi xác định mức sản xuất tối ưu cho 2 sản phẩm cạnh tranh bằng phương pháp biến tế, điều kiện cần đạt để có doanh thu cao nhất là gì?",
    options: {
      A: "Tỷ lệ thay thế = Tỷ lệ giá đầu ra.",
      B: "Tổng doanh thu các sản phẩm bằng nhau.",
      C: "Sản lượng của mỗi sản phẩm là như nhau.",
      D: "Chi phí sản xuất mỗi sản phẩm là như nhau."
    },
    sources: ["File 1 - Phần 3 (Câu 5)", "File 1 - Phần 4 (Câu 36)", "File 3 (Câu 36)"]
  },
  {
    id: "Q040",
    chapter: 3,
    topic: "Chi phí trung bình (AC) trong ngắn hạn",
    question: "Trong ngắn hạn, khi sản lượng vượt qua điểm làm chi phí trung bình (AC) đạt mức tối thiểu, điều gì sẽ xảy ra với AC?",
    options: {
      A: "AC sẽ tiếp tục giảm.",
      B: "AC sẽ tăng.",
      C: "AC sẽ không đổi.",
      D: "AC sẽ bằng không."
    },
    sources: ["File 1 - Phần 3 (Câu 6)", "File 1 - Phần 4 (Câu 22)", "File 3 (Câu 22)"]
  },
  {
    id: "Q041",
    chapter: 3,
    topic: "Quy mô trong dài hạn",
    question: "Trong dài hạn, nếu tăng tất cả các yếu tố đầu vào với tỷ lệ a và sản lượng đầu ra Q gia tăng với tỷ lệ denta, khi denta > a thì nông trại nên làm gì?",
    options: {
      A: "Không nên tăng quy mô.",
      B: "Nên tăng quy mô vì quy mô sản xuất lớn hơn, có hiệu quả hơn.",
      C: "Giữ nguyên quy mô sản xuất.",
      D: "Giảm quy mô sản xuất."
    },
    sources: ["File 1 - Phần 3 (Câu 7)", "File 1 - Phần 4 (Câu 49)", "File 3 (Câu 49)"]
  },
  {
    id: "Q042",
    chapter: 3,
    topic: "Năng suất biên (MP)",
    question: "“Phần thay đổi trong sản lượng đầu ra khi thay đổi 1 đơn vị yếu tố đầu vào” là định nghĩa của khai niệm nào?",
    options: {
      A: "Hàm sản xuất (Q).",
      B: "Hàm trung bình (AP).",
      C: "Năng suất biên (MP).",
      D: "Năng suất tổng hợp."
    },
    sources: ["File 1 - Phần 3 (Câu 8)", "File 1 - Phần 4 (Câu 10)", "File 3 (Câu 10)", "File 3 (Câu 54)"]
  },
  {
    id: "Q043",
    chapter: 3,
    topic: "Quy luật năng suất biên giảm dần",
    question: "Theo quy luật năng suất biên giảm dần, khi nào thì năng suất biên (MP) sẽ giảm xuống?",
    options: {
      A: "Khi tăng yếu tố đầu vào cố định.",
      B: "Khi giảm yếu tố đầu vào biến đổi.",
      C: "Khi sử dụng ngày càng tăng 1 yếu tố đầu vào biến đổi trong khi các yếu tố khác giữ nguyên.",
      D: "Khi tất cả các yếu tố đầu vào đều tăng."
    },
    sources: ["File 1 - Phần 3 (Câu 9)"]
  },
  {
    id: "Q044",
    chapter: 3,
    topic: "Tối đa hóa lợi nhuận (MR = MC)",
    question: "Nông trại tối đa hóa lợi nhuận từ sự thay đổi của đầu vào (NR max) khi điều kiện nào sau đây được thỏa mãn?",
    options: {
      A: "Doanh thu biên (MR)< chi phí biên (MC).",
      B: "Doanh thu biên (MR) = 0.",
      C: "Doanh thu biên (MR) = Chi phí biên (MC).",
      D: "Tổng doanh thu (TR) đạt cực đại."
    },
    sources: ["File 1 - Phần 3 (Câu 10)"]
  },
  {
    id: "Q045",
    chapter: 3,
    topic: "Phân phối vốn có hạn",
    question: "Khi sản xuất nhiều loại sản phẩm và chủ nông trại không đủ vốn để mua các đầu vào, cách phân phối tối ưu được thực hiện như thế nào?",
    options: {
      A: "Chọn phân phối lần lượt cho các đầu vào có doanh thu biên lớn nhất, nhì, ba… cho đến khi nguồn đầu vào giới hạn được sử dụng hết.",
      B: "Ưu tiên phân phối cho sản phẩm có giá trị bán cao nhất.",
      C: "Chỉ tập trung vào một loại sản phẩm duy nhất.",
      D: "Chia đều lượng đầu vào cho tất cả các sản phẩm."
    },
    sources: ["File 1 - Phần 4 (Câu 1)", "File 3 (Câu 1)"]
  },
  {
    id: "Q046",
    chapter: 1,
    topic: "Triển vọng phát triển kinh tế nông trại",
    question: "Tại sao kinh tế nông trại, đặc biệt là nông trại gia đình, vẫn có triển vọng phát triển trong thời gian tới? Chọn một đáp án đúng",
    options: {
      A: "Luôn đạt được lợi nhuận cao và ổn định.",
      B: "Dễ dàng tiếp cận các nguồn vốn ưu đãi từ nước ngoài.",
      C: "Nhận được sự bảo hộ tuyệt đối từ chính phủ.",
      D: "Là hình thức tổ chức sản xuất phù hợp với đặc điểm của sản xuất nông nghiệp mà đối tượng sản xuất là sinh vật."
    },
    sources: ["File 1 - Phần 4 (Câu 2)", "File 3 (Câu 2)"]
  },
  {
    id: "Q047",
    chapter: 3,
    topic: "Nguyên lý thay thế đầu ra",
    question: "Một nông trại đang xem xét việc chuyển từ trồng cà phê sang trồng hồ tiêu để tối đa hóa lợi nhuận. Đây là một ví dụ điển hình của nguyên lý nào trong quản trị nông trại?",
    options: {
      A: "Nguyên lý chi phí sản xuất.",
      B: "Nguyên lý năng suất biên giảm dần.",
      C: "Nguyên lý thay thế với các yếu tố đầu ra.",
      D: "Nguyên lý sản xuất tối ưu."
    },
    sources: ["File 1 - Phần 4 (Câu 3)", "File 3 (Câu 3)"]
  },
  {
    id: "Q048",
    chapter: 4,
    topic: "Đặc điểm tài sản lưu động",
    question: "Đặc điểm nào sau đây không đúng về tài sản lưu động so với tài sản cố định?",
    options: {
      A: "Chức năng trọng yếu là tạo khả năng chịu đựng rủi ro dài hạn.",
      B: "Các khoản đầu tư thường dễ dàng thay đổi.",
      C: "Chịu sự lệ thuộc nhiều vào dao động mang tính mùa vụ và chu kỳ.",
      D: "Có thể chuyển đổi nhanh hơn thành tiền mặt."
    },
    sources: ["File 1 - Phần 4 (Câu 6)", "File 3 (Câu 6)"]
  },
  {
    id: "Q049",
    chapter: 4,
    topic: "Đặc điểm vốn lưu động",
    question: "Đặc điểm nào sau đây không đúng về vốn lưu động trong trang trại?",
    options: {
      A: "Các tài sản lưu động có thể chuyển đổi nhanh hơn so với TSCĐ.",
      B: "Chức năng trọng yếu là tạo cho trang trại khả năng thanh khoản cần thiết.",
      C: "Luôn được giữ cố định, không thay đổi theo mùa vụ hoặc chu kỳ kinh doanh.",
      D: "Các khoản đầu tư vốn lưu động thường có thể dễ dàng thay đổi."
    },
    sources: ["File 1 - Phần 4 (Câu 8)", "File 3 (Câu 8)"]
  },
  {
    id: "Q050",
    chapter: 5,
    topic: "Phương pháp so sánh",
    question: "Khi sử dụng phương pháp so sánh trong phân tích, tiêu chuẩn của chỉ tiêu gốc thường là gì?",
    options: {
      A: "Các chỉ tiêu kế hoạch, tình hình thực hiện các năm trước, chỉ tiêu bình quân trong ngành, chỉ tiêu của nông trại tiêu biểu cùng ngành.",
      B: "Chỉ tiêu mong muốn đạt được trong tương lai.",
      C: "Chỉ tiêu được chuyên gia khuyến nghị.",
      D: "Chỉ tiêu trung bình của các đối thủ cạnh tranh."
    },
    sources: ["File 1 - Phần 4 (Câu 9)", "File 3 (Câu 9)", "File 3 (Câu 48)"]
  },
  {
    id: "Q051",
    chapter: 4,
    topic: "Phạm vi TSCĐ tính khấu hao",
    question: "Loại tài sản cố định nào sau đây không phải tính khấu hao theo quy định hiện hành?",
    options: {
      A: "Máy kéo dùng cho nông nghiệp.",
      B: "Gia súc sinh sản.",
      C: "Nhà kho đã sử dụng được 5 năm.",
      D: "Quyền sử dụng đất lâu dài."
    },
    sources: ["File 1 - Phần 4 (Câu 12)", "File 3 (Câu 12)"]
  },
  {
    id: "Q052",
    chapter: 4,
    topic: "Phương pháp thị giá",
    question: "Phương pháp định giá tài sản nông trại nào sử dụng giá trị trường hiện hành và trừ đi các khoản chi phí vận chuyển, hoa hồng bán hàng để tìm giá ròng?",
    options: {
      A: "Phương pháp tư bản hóa thu nhập.",
      B: "Phương pháp chi phí trừ khấu hao.",
      C: "Phương pháp chi phí mua.",
      D: "Phương pháp thị giá."
    },
    sources: ["File 1 - Phần 4 (Câu 13)", "File 3 (Câu 13)"]
  },
  {
    id: "Q053",
    chapter: 5,
    topic: "Phương pháp thay thế liên hoàn",
    question: "Phương pháp phân tích nào nhằm xác định ảnh hưởng của các nhân tố có quan hệ tích, thương, tích thương hỗn hợp đến một chỉ tiêu bằng cách thay thế từng nhân tố một?",
    options: {
      A: "Phương pháp bình quân di động.",
      B: "Phương pháp phân tích xu hướng.",
      C: "Phương pháp thay thế liên hoàn.",
      D: "Phương pháp so sánh."
    },
    sources: ["File 1 - Phần 4 (Câu 15)", "File 3 (Câu 15)"]
  },
  {
    id: "Q054",
    chapter: 5,
    topic: "Khả năng thanh toán hiện hành",
    question: "Chỉ tiêu nào biểu thị quan hệ giữa tài sản lưu động hiện hành (những tài sản có thể chuyển thành tiền nhanh) so với những khoản phải trả hiện hành (nợ ngắn hạn)?",
    options: {
      A: "Vốn luân chuyển.",
      B: "Khả năng thanh toán hiện hành.",
      C: "Giá trị tài sản thuần.",
      D: "Cấu trúc nợ."
    },
    sources: ["File 1 - Phần 4 (Câu 17)", "File 3 (Câu 17)"]
  },
  {
    id: "Q055",
    chapter: 4,
    topic: "Phương pháp thị giá",
    question: "Phương pháp định giá tài sản nào sử dụng giá trị thị trường hiện hành để định giá tài sản, thường áp dụng cho tài sản có thể hoặc sẽ được bán trong thời gian ngắn?",
    options: {
      A: "Phương pháp tư bản hóa thu nhập.",
      B: "Phương pháp thị giá.",
      C: "Phương pháp chi phí sản xuất.",
      D: "Phương pháp chi phí mua."
    },
    sources: ["File 1 - Phần 4 (Câu 18)", "File 3 (Câu 18)"]
  },
  {
    id: "Q056",
    chapter: 4,
    topic: "Hồ sơ nông trại",
    question: "Hồ sơ nông trại chủ yếu cung cấp các thông tin về những khía cạnh nào của quá trình sản xuất kinh doanh?",
    options: {
      A: "Tài chính và kỹ thuật.",
      B: "Lịch sử hình thành và phát triển của nông trại.",
      C: "Các mối quan hệ với đối tác và khách hàng.",
      D: "Chính sách và quy hoạch của nhà nước."
    },
    sources: ["File 1 - Phần 4 (Câu 24)", "File 3 (Câu 24)"]
  },
  {
    id: "Q057",
    chapter: 3,
    topic: "Xác định số lượng đầu vào tối ưu",
    question: "Điều kiện để xác định số lượng đầu vào tối ưu khi giả định thị trường cạnh tranh hoàn hảo, muốn tối đa hóa lợi nhuận từ sự thay đổi của đầu vào và giá cả là chắc chắn là gì?",
    options: {
      A: "Năng suất trung bình (AP) đạt tối đa.",
      B: "Chi phí biên (MC) bằng không.",
      C: "Tổng doanh thu đạt tối đa.",
      D: "Doanh thu biên (MR) bằng chi phí biên (MC)."
    },
    sources: ["File 1 - Phần 4 (Câu 27)", "File 3 (Câu 27)"]
  },
  {
    id: "Q058",
    chapter: 3,
    topic: "Các giai đoạn sản xuất",
    question: "Trong các giai đoạn sản xuất, giai đoạn nào người sản xuất đạt hiệu quả cao nhất của việc tăng thêm yếu tố đầu vào vì AP và MP đều gia tăng?",
    options: {
      A: "Giai đoạn 1.",
      B: "Cả giai đoạn 1 và 2.",
      C: "Giai đoạn 3.",
      D: "Giai đoạn 2."
    },
    sources: ["File 1 - Phần 4 (Câu 30)", "File 3 (Câu 30)"]
  },
  {
    id: "Q059",
    chapter: 4,
    topic: "Khái niệm khấu hao",
    question: "Khấu hao là việc tính và phân bổ một cách có hệ thống nguyên giá tài sản vào đâu?",
    options: {
      A: "Doanh thu của nông trại.",
      B: "Chi phí sản phẩm qua các thời kỳ kinh doanh.",
      C: "Chi phí lãi vay.",
      D: "Vốn chủ sở hữu."
    },
    sources: ["File 1 - Phần 4 (Câu 32)", "File 3 (Câu 32)"]
  },
  {
    id: "Q060",
    chapter: 4,
    topic: "Khấu hao số dư giảm dần có điều chỉnh",
    question: "Theo phương pháp khấu hao số dư giảm dần có điều chỉnh, mức khấu hao năm sẽ được tính bằng cách nào vào những năm cuối?",
    options: {
      A: "Bằng khấu hao của năm đầu tiên.",
      B: "Vẫn theo tỷ lệ giảm dần của nguyên giá.",
      C: "Bằng 0.",
      D: "Bằng giá trị còn lại của TSCĐ chia cho số năm sử dụng còn lại."
    },
    sources: ["File 1 - Phần 4 (Câu 34)", "File 3 (Câu 34)"]
  },
  {
    id: "Q061",
    chapter: 3,
    topic: "Quan hệ thay thế giữa các đầu vào",
    question: "\"Quan hệ thay thế giữa các yếu tố đầu vào\" có nghĩa là gì?",
    options: {
      A: "Sử dụng đầu vào này không ảnh hưởng đến đầu vào kia.",
      B: "Tăng đầu vào này làm giảm mức sử dụng đầu vào kia.",
      C: "Tăng đầu vào này làm tăng mức sử dụng đầu vào kia.",
      D: "Các yếu tố đầu vào có thể thay thế hoàn toàn cho nhau mà không ảnh hưởng đến sản lượng."
    },
    sources: ["File 1 - Phần 4 (Câu 35)", "File 3 (Câu 35)"]
  },
  {
    id: "Q062",
    chapter: 2,
    topic: "Ra quyết định trong điều kiện không chắc chắn",
    question: "Ra quyết định trong điều kiện nào mà người ra quyết định chưa biết rõ kết quả cuối cùng của mỗi phương án và cũng không biết được xác suất xảy ra của các yếu tố khác nhau?",
    options: {
      A: "Ra quyết định trong điều kiện không chắc chắn.",
      B: "Ra quyết định trong điều kiện có rủi ro.",
      C: "Ra quyết định trong điều kiện biến động.",
      D: "Ra quyết định trong điều kiện chắc chắn."
    },
    sources: ["File 1 - Phần 4 (Câu 37)", "File 3 (Câu 14)", "File 3 (Câu 37)"]
  },
  {
    id: "Q063",
    chapter: 4,
    topic: "Hồ sơ nông trại",
    question: "Hồ sơ nông trại là gì?",
    options: {
      A: "Là các văn bản pháp lý liên quan đến quyền sở hữu đất đai.",
      B: "Là danh sách các công nhân viên làm việc trong nông trại.",
      C: "Là bản kế hoạch sản xuất kinh doanh của nông trại trong tương lai.",
      D: "Là các số liệu cung cấp các thông tin về tài chính và kỹ thuật của quá trình sản xuất kinh doanh của nông trại."
    },
    sources: ["File 1 - Phần 4 (Câu 39)", "File 3 (Câu 39)"]
  },
  {
    id: "Q064",
    chapter: 1,
    topic: "Thông tư 02/2020/TT-BNNPTNT",
    question: "Theo thông tư số 02/2020/TT-BNNPTNT, một cơ sở nuôi trồng thủy sản cần đạt diện tích tối thiểu bao nhiêu để được coi là kinh tế trang trại?",
    options: {
      A: "5 ha.",
      B: "1 ha.",
      C: "10 ha.",
      D: "15 ha."
    },
    sources: ["File 1 - Phần 4 (Câu 40)", "File 3 (Câu 40)"]
  },
  {
    id: "Q065",
    chapter: 3,
    topic: "Chi phí cơ hội",
    question: "Chi phí nào sau đây là chi phí không biểu hiện bằng tiền mặt và không ghi chép vào sổ sách kế toán?",
    options: {
      A: "Chi phí cơ hội.",
      B: "Định phí.",
      C: "Biến phí.",
      D: "Chi phí kế toán."
    },
    sources: ["File 1 - Phần 4 (Câu 42)", "File 3 (Câu 42)"]
  },
  {
    id: "Q066",
    chapter: 5,
    topic: "Môi trường bên ngoài",
    question: "Các yếu tố thuộc \"Môi trường bên ngoài\" của nông trại có đặc điểm gì?",
    options: {
      A: "Nông trại có khả năng kiểm soát và điều chỉnh được.",
      B: "Luôn mang lại cơ hội và không có nguy cơ.",
      C: "Bao gồm nguồn nhân lực và khả năng tài chính của nông trại.",
      D: "Nông trại chỉ có thể lợi dụng và chuẩn bị những phương án dự phòng làm giảm những rủi ro thiệt hại do chúng đem lại."
    },
    sources: ["File 1 - Phần 4 (Câu 44)", "File 3 (Câu 44)"]
  },
  {
    id: "Q067",
    chapter: 4,
    topic: "Chu chuyển vốn lưu động",
    question: "Vốn lưu động luân chuyển giá trị của nó vào giá trị hàng hóa và hoàn thành một vòng tuần hoàn trong bao lâu?",
    options: {
      A: "Trong một thời gian dài không xác định.",
      B: "Ngay trong 1 lần và sau 1 chu kỳ sản xuất.",
      C: "Nhiều chu kỳ sản xuất.",
      D: "Ổn định theo từng quý."
    },
    sources: ["File 1 - Phần 4 (Câu 47)", "File 3 (Câu 47)"]
  },
  {
    id: "Q068",
    chapter: 1,
    topic: "Thông tư 02/2020/TT-BNNPTNT",
    question: "Đặc trưng chủ yếu nào sau đây không phải của kinh tế nông trại theo Thông tư quy định tiêu chí trang trại năm 2020 của Bộ NNPTNT?",
    options: {
      A: "Mức độ tập trung hóa và chuyên môn hóa các điều kiện và yếu tố sản xuất cao hơn hẳn so với sản xuất nông hộ.",
      B: "Chủ nông trại có kiến thức và kinh nghiệm trực tiếp điều hành sản xuất, biết áp dụng tiến bộ khoa học kỹ thuật.",
      C: "Mục đích sản xuất nông lâm thủy sản hàng hóa với quy mô lớn.",
      D: "Chủ nông trại chỉ sử dụng lao động gia đình và không thuê lao động bên ngoài."
    },
    sources: ["File 1 - Phần 4 (Câu 53)", "File 3 (Câu 53)"]
  },
  {
    id: "Q069",
    chapter: 4,
    topic: "Khấu hao theo sản lượng",
    question: "Đặc điểm nào sau đây là ưu điểm của phương pháp khấu hao theo sản lượng?",
    options: {
      A: "Luôn thu hồi đủ vốn trong mọi trường hợp.",
      B: "Không tính khấu hao khi không hoạt động, khấu hao gắn liền với kết quả hoạt động.",
      C: "Tốc độ khấu hao nhanh trong những năm đầu.",
      D: "Phức tạp hơn các phương pháp khác."
    },
    sources: ["File 1 - Phần 4 (Câu 58)", "File 3 (Câu 58)"]
  },
  {
    id: "Q070",
    chapter: 4,
    topic: "Hao mòn vô hình",
    question: "\"Hao mòn vô hình\" của TSCĐ đề cập đến điều gì?",
    options: {
      A: "Sự giảm sút giá trị do không sử dụng tài sản.",
      B: "TSCĐ lạc hậu và bị mất giá do tiến bộ khoa học kỹ thuật.",
      C: "Chi phí sửa chữa và bảo dưỡng tài sản cố định.",
      D: "Sự hư hỏng do tác động vật lý và hóa học."
    },
    sources: ["File 1 - Phần 4 (Câu 59)", "File 3 (Câu 59)"]
  },
  {
    id: "Q071",
    chapter: 5,
    topic: "Hiệu quả kỹ thuật",
    question: "Trong phân tích hiệu quả sản xuất kinh doanh nông trại, \"Hiệu quả kỹ thuật\" thể hiện mối quan hệ gì?",
    options: {
      A: "Mối quan hệ giữa vốn cố định và vốn lưu động.",
      B: "Mối quan hệ giữa tổng chi phí và tổng doanh thu.",
      C: "Mối quan hệ hiện vật giữa đầu vào và đầu ra.",
      D: "Mối quan hệ giữa giá trị đầu vào và giá trị đầu ra."
    },
    sources: ["File 1 - Phần 4 (Câu 60)", "File 3 (Câu 60)"]
  },
  {
    id: "Q072",
    chapter: 1,
    topic: "Thông tư 02/2020/TT-BNNPTNT",
    question: "Theo thông tư số 02/2020/TT-BNNPTNT, một cơ sở trồng trọt cần đạt diện tích tối thiểu bao nhiêu để được coi là kinh tế trang trại?",
    options: {
      A: "1 ha.",
      B: "10 ha.",
      C: "15 ha.",
      D: "5 ha."
    },
    sources: ["File 1 - Phần 5 (Câu 10)"]
  },
  {
    id: "Q073",
    chapter: 5,
    topic: "Ma trận SWOT",
    question: "Công cụ phân tích phổ biến nào được sử dụng để hình thành nhiều phương án chiến lược trên cơ sở kết hợp các yếu tố quan trọng bên trong và ngoài nông trại?",
    options: {
      A: "Phân tích chi phí biên.",
      B: "Biểu đồ Gantt.",
      C: "Ma trận SWOT.",
      D: "Phân tích hồi quy."
    },
    sources: ["File 1 - Phần 5 (Câu 19)", "File 1 - Phần 5 (Câu 72)"]
  },
  {
    id: "Q074",
    chapter: 1,
    topic: "Vai trò kinh tế nông trại",
    question: "Vai trò \"đánh thức dậy nhiều vùng đất hoang hóa đồi núi trọc, sử dụng một phần sức lao động dư thừa tại chỗ để sản xuất ra nông sản hàng hóa\" thuộc về vai trò nào của kinh tế nông trại?",
    options: {
      A: "Tất cả các vai trò",
      B: "Vai trò môi trường.",
      C: "Vai trò xã hội.",
      D: "Vai trò kinh tế."
    },
    sources: ["File 1 - Phần 5 (Câu 26)"]
  },
  {
    id: "Q075",
    chapter: 4,
    topic: "Kiểm kê tài sản",
    question: "Mục đích của việc kiểm kê tài sản trong nông trại là gì?",
    options: {
      A: "Cân đong đo đếm số lượng, xác nhận và đánh giá chất lượng, giá trị của tài sản, nguồn vốn hiện có tại thời điểm kiểm kê để kiểm tra đối chiếu với số liệu trong sổ kế toán.",
      B: "Để xác định số lượng tài sản mà không cần quan tâm chất lượng.",
      C: "Để lập báo cáo tài chính cuối kỳ cho ngân hàng.",
      D: "Chỉ để tính toán giá trị tài sản ròng."
    },
    sources: ["File 1 - Phần 5 (Câu 27)"]
  },
  {
    id: "Q076",
    chapter: 5,
    topic: "Nông nghiệp 4.0",
    question: "Nông nghiệp 4.0 được định nghĩa là giai đoạn ứng dụng mạnh mẽ các thiết bị cảm biến kết nối internet (IoT), công nghệ đèn LED, thiết bị bay không người lái, robot nông nghiệp và quản trị tài chính trang trại thông minh. Giai đoạn này bắt đầu diễn ra đồng thời với sự phát triển của cuộc cách mạng công nghiệp nào?",
    options: {
      A: "Công nghiệp 4.0.",
      B: "Công nghiệp 1.0.",
      C: "Công nghiệp 3.0.",
      D: "Công nghiệp 2.0."
    },
    sources: ["File 1 - Phần 5 (Câu 34)"]
  },
  {
    id: "Q077",
    chapter: 1,
    topic: "Phân loại nông trại",
    question: "Nông trại gia đình được phân loại theo hình thức nào là chủ yếu?",
    options: {
      A: "Theo hình thức tổ chức quản lý.",
      B: "Theo phương thức điều hành sản xuất.",
      C: "Theo cơ cấu sản xuất.",
      D: "Theo sở hữu tư liệu sản xuất."
    },
    sources: ["File 1 - Phần 5 (Câu 46)"]
  },
  {
    id: "Q078",
    chapter: 1,
    topic: "Thông tư 02/2020/TT-BNNPTNT",
    question: "Theo thông tư số 02/2020/TT-BNNPTNT, một cơ sở chăn nuôi cần đạt giá trị sản xuất bình quân tối thiểu bao nhiêu để được coi là kinh tế trang trại?",
    options: {
      A: "3 tỷ đồng.",
      B: "4 tỷ đồng.",
      C: "2 tỷ đồng.",
      D: "1 tỷ đồng."
    },
    sources: ["File 1 - Phần 5 (Câu 71)"]
  },
  {
    id: "Q079",
    chapter: 4,
    topic: "Khấu hao tính thuế (BTC Việt Nam)",
    question: "Theo quy định của Bộ Tài chính Việt Nam, thời gian sử dụng tối thiểu và tối đa để tính khấu hao cho \"Máy kéo, máy dùng cho nông lâm nghiệp, bơm nước\" là bao nhiêu?",
    options: {
      A: "6 - 40 năm.",
      B: "5 - 20 năm.",
      C: "6 - 8 năm.",
      D: "4 - 15 năm."
    },
    sources: ["File 1 - Phần 5 (Câu 80)"]
  },
  {
    id: "Q080",
    chapter: 4,
    topic: "Khấu hao tuyến tính cố định",
    question: "Theo phương pháp khấu hao tuyến tính cố định (phương pháp đường thẳng), mức khấu hao năm được tính bằng công thức nào?",
    options: {
      A: "Mức khấu hao năm = Nguyên giá TSCĐ * Tỷ lệ Khấu hao.",
      B: "Mức khấu hao năm = (Nguyên giá TSCĐ - Giá trị thanh lý) / Số năm sử dụng.",
      C: "Mức khấu hao năm = Giá trị còn lại của TSCĐ đầu năm i * Tỷ lệ khấu hao.",
      D: "Mức khấu hao năm = Nguyên giá TSCĐ / Số năm sử dụng thực tế."
    },
    sources: ["File 3 (Câu 23)"]
  }
];
