(function(){
const SUBJECT_INFO = {
  title: "Quản Trị Trang Trại",
  subtitle: "Ngân hàng câu hỏi & Ôn tập theo Giáo trình ĐH Nông Lâm TP.HCM (2020)",
  textbook: "Tài liệu học tập và giảng dạy Quản trị Nông trại — Mai Hoàng Giang, Khoa Kinh Tế, Trường ĐH Nông Lâm TP.HCM (2020)"
};

const CHAPTERS = [
  {
    id: 1,
    code: "Chương 1",
    title: "Khái quát về kinh tế nông trại",
    shortTitle: "Khái quát kinh tế nông trại",
    description: "Quá trình hình thành, khái niệm, đặc trưng, phân loại trang trại, vai trò và triển vọng phát triển.",
    pages: "Trang 1 – 13"
  },
  {
    id: 2,
    code: "Chương 2",
    title: "Quá trình ra quyết định quản trị nông trại",
    shortTitle: "Quá trình ra quyết định",
    description: "Mục tiêu, quy trình 6 bước, phân loại quyết định, cây quyết định, EMV, Maximin và quản trị rủi ro.",
    pages: "Trang 14 – 39"
  },
  {
    id: 3,
    code: "Chương 3",
    title: "Các nguyên lý kinh tế và quản trị nông trại",
    shortTitle: "Nguyên lý kinh tế & Tối ưu",
    description: "Năng suất biên giảm dần, chi phí sản xuất, sản xuất tối ưu (MR=MC), nguyên lý thay thế và quy mô.",
    pages: "Trang 40 – 66"
  },
  {
    id: 4,
    code: "Chương 4",
    title: "Hồ sơ - Kiểm kê và vốn nông trại",
    shortTitle: "Hồ sơ, Kiểm kê & Vốn",
    description: "Hồ sơ nông trại, phương pháp định giá tài sản, khấu hao TSCĐ và quản lý vốn lưu động.",
    pages: "Trang 67 – 80"
  },
  {
    id: 5,
    code: "Chương 5",
    title: "Phân tích hoạt động sản xuất kinh doanh nông trại",
    shortTitle: "Phân tích hoạt động SXKD",
    description: "Ma trận SWOT, phương pháp so sánh, thay thế liên hoàn, xu hướng, điểm hòa vốn, ROA/ROE và hiệu quả.",
    pages: "Trang 81 – 110"
  }
];

// Dữ liệu câu hỏi gốc được trích xuất nguyên văn từ File 1 (109 câu) và File 3 (59 câu).
// Các câu hỏi trùng hoàn toàn nội dung và phương án được gộp thành 1 bản ghi duy nhất,
// đồng thời lưu đầy đủ thông tin nguồn gốc trong `sources`.

const RAW_STATS = {
  file1Count: 109,
  file3Count: 59,
  totalRaw: 168
};

const QUESTIONS = [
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

// Dữ liệu kiểm chứng đáp án tách biệt hoàn toàn với câu hỏi gốc.
// Trạng thái: "Đã xác minh" | "Đã điều chỉnh" | "Chưa xác minh" | "Mâu thuẫn tài liệu"

const VERIFICATIONS = {
  Q001: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q002: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q003: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q004: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q005: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q006: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q007: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q008: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q009: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q010: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q011: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q012: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q013: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q014: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q015: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q016: { original_answer: "D", verified_answer: "D", verification_status: "Đã xác minh" },
  Q017: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q018: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q019: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q020: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q021: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q022: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q023: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q024: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q025: { original_answer: "A, B (tại File 1 P5 C13) / C (tại File 1 P2 C9)", verified_answer: "C", verification_status: "Đã điều chỉnh" },
  Q026: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q027: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q028: { original_answer: "D", verified_answer: "D", verification_status: "Đã xác minh" },
  Q029: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q030: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q031: { original_answer: "D", verified_answer: "D", verification_status: "Đã xác minh" },
  Q032: { original_answer: "D", verified_answer: "D", verification_status: "Đã xác minh" },
  Q033: { original_answer: "D (P2 C17, File 3 C21) / D ở File 1 P4 C21 là Kỹ năng tư duy", verified_answer: "D", verification_status: "Đã điều chỉnh" },
  Q034: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q035: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q036: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q037: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q038: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q039: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q040: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q041: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q042: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q043: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q044: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q045: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q046: { original_answer: "D", verified_answer: "D", verification_status: "Đã xác minh" },
  Q047: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q048: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q049: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q050: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q051: { original_answer: "D", verified_answer: "D", verification_status: "Đã xác minh" },
  Q052: { original_answer: "D", verified_answer: "D", verification_status: "Đã xác minh" },
  Q053: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q054: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q055: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q056: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q057: { original_answer: "A", verified_answer: "D", verification_status: "Đã điều chỉnh" },
  Q058: { original_answer: "D", verified_answer: "A", verification_status: "Đã điều chỉnh" },
  Q059: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q060: { original_answer: "D", verified_answer: "D", verification_status: "Đã xác minh" },
  Q061: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q062: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q063: { original_answer: "D", verified_answer: "D", verification_status: "Đã xác minh" },
  Q064: { original_answer: "B", verified_answer: null, verification_status: "Chưa xác minh" },
  Q065: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q066: { original_answer: "D", verified_answer: "D", verification_status: "Đã xác minh" },
  Q067: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q068: { original_answer: "D", verified_answer: null, verification_status: "Chưa xác minh" },
  Q069: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q070: { original_answer: "B", verified_answer: "B", verification_status: "Đã xác minh" },
  Q071: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q072: { original_answer: "A", verified_answer: null, verification_status: "Chưa xác minh" },
  Q073: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q074: { original_answer: "D", verified_answer: "D", verification_status: "Đã xác minh" },
  Q075: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q076: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q077: { original_answer: "A", verified_answer: "A", verification_status: "Đã xác minh" },
  Q078: { original_answer: "C", verified_answer: null, verification_status: "Chưa xác minh" },
  Q079: { original_answer: "C", verified_answer: "C", verification_status: "Đã xác minh" },
  Q080: { original_answer: "B", verified_answer: "A", verification_status: "Đã điều chỉnh" }
};

// Dữ liệu lời giải chi tiết tách biệt, đối chiếu trực tiếp từ Giáo trình Quản trị Nông trại (Mai Hoàng Giang, 2020).

const EXPLANATIONS = {
  Q001: {
    explanation: "Số dư đảm phí là chỉ tiêu biểu hiện phần chênh lệch giữa doanh thu và biến phí sản xuất kinh doanh, dùng để bù đắp định phí và phần còn lại là lợi nhuận trước thuế.",
    related_knowledge: "Số dư đảm phí đơn vị = g - a; Tổng số dư đảm phí = (g - a)x.",
    reference: "Chương 5, Mục 5.2.2, Trang 90",
    note: "Đề gốc ghi 'biên phí' (lỗi chính tả của 'biến phí')."
  },
  Q002: {
    explanation: "Tại điểm hòa vốn, tổng doanh thu vừa đủ bù đắp tổng chi phí (LN = 0), tương đương số dư đảm phí bằng đúng định phí sản xuất kinh doanh.",
    related_knowledge: "Sản lượng hòa vốn x_hv = B / (g - a); Doanh thu hòa vốn = x_hv * g.",
    reference: "Chương 5, Mục 5.2.2 (Phân tích điểm hòa vốn), Trang 92"
  },
  Q003: {
    explanation: "ROA (Tỉ suất doanh lợi tài sản) đo lường khả năng sinh lợi (hiệu quả) được tạo ra từ toàn bộ tài sản của nông trại.",
    related_knowledge: "ROA = Doanh lợi tài sản / Giá trị bình quân tài sản.",
    reference: "Chương 5, Mục 5.3.2, Trang 94–95"
  },
  Q004: {
    explanation: "Một trong 5 phương hướng nâng cao hiệu quả SXKD nông trại là đầu vào và đầu ra đều thay đổi nhưng tốc độ tăng đầu ra lớn hơn tốc độ tăng đầu vào.",
    related_knowledge: "Áp dụng đầu tư hoặc công nghệ mới làm tăng đầu vào nhưng đầu ra tăng nhanh hơn giúp hiệu quả tăng.",
    reference: "Chương 5, Mục 5.5.3, Trang 107"
  },
  Q005: {
    explanation: "Ma trận SWOT là công cụ tổng hợp như một bàn cờ giúp trang trại thấy được đầy đủ thế và lực (S, W), cơ hội và nguy cơ (O, T) để lựa chọn chiến lược thích hợp.",
    related_knowledge: "Nhược điểm của SWOT là không chỉ ra phương án tốt nhất tuyệt đối và khó đánh giá hoàn toàn khách quan.",
    reference: "Chương 5, Mục 5.1.1 (Ưu, nhược điểm của ma trận SWOT), Trang 85"
  },
  Q006: {
    explanation: "Phương pháp bình quân di động dùng để điều chỉnh dãy số thời gian có biến động tăng giảm thất thường nhằm vạch ra xu thế phát triển cơ bản của hiện tượng.",
    related_knowledge: "Thuộc nhóm phương pháp phân tích xu hướng (cùng phương pháp mở rộng khoảng thời gian và hồi quy).",
    reference: "Chương 5, Mục 5.1.2, Trang 89"
  },
  Q007: {
    explanation: "Phương hướng 'Tăng đầu ra, giảm đầu vào' là sự phối hợp cả hai phương pháp nâng cao hiệu quả, đòi hỏi kỹ năng quản trị cao của chủ nông trại.",
    related_knowledge: "Kết hợp áp dụng quy trình công nghệ canh tác hợp lý và tiết kiệm hợp lý đầu vào.",
    reference: "Chương 5, Mục 5.5.3, Trang 107"
  },
  Q008: {
    explanation: "Kinh tế nông trại là hình thức tổ chức kinh tế cơ sở của sản xuất nông nghiệp dựa trên hiệp tác và phân công lao động xã hội, sử dụng tư liệu sản xuất phù hợp với kinh tế thị trường và được Nhà nước bảo hộ.",
    related_knowledge: "Khác với kinh tế tiểu nông tự cấp tự túc.",
    reference: "Chương 1, Mục 1.2.1, Trang 6"
  },
  Q009: {
    explanation: "Theo Nghị quyết 03/2000/NQ-CP, nông trại sử dụng lao động gia đình VÀ thuê lao động bên ngoài (không hạn chế số lượng), không phải chỉ sử dụng lao động gia đình.",
    related_knowledge: "3 đặc trưng theo NQ 03/2000/NQ-CP: sản xuất hàng hóa quy mô lớn; tập trung hóa & chuyên môn hóa cao; chủ nông trại có kiến thức, trực tiếp điều hành, sử dụng lao động gia đình và thuê ngoài.",
    reference: "Chương 1, Mục 1.2.2, Trang 7"
  },
  Q010: {
    explanation: "Theo Thông tư 27/2011/TT-BNNPTNT, cơ sở trồng trọt, nuôi trồng thủy sản, sản xuất tổng hợp ở Đông Nam Bộ và ĐBSCL cần diện tích tối thiểu 3,1 ha (các tỉnh còn lại là 2,1 ha).",
    related_knowledge: "Giá trị sản lượng hàng hóa đạt 700 triệu đồng/năm.",
    reference: "Chương 1, Mục 1.2.2, Trang 8"
  },
  Q011: {
    explanation: "Tính đến ngày 1/7/1999, cả nước có 90.167 nông trại, tăng gấp 6,8 lần so với năm 1992 và gấp 17,3 lần so với năm 1989.",
    related_knowledge: "Năm 1989 có 5.125 nông trại; năm 1992 có 13.246 nông trại; năm 2015 có khoảng 29.500 trang trại.",
    reference: "Chương 1, Mục 1.1.2, Trang 2"
  },
  Q012: {
    explanation: "Theo Thông tư 27/2011/TT-BNNPTNT, trang trại chuyên ngành (trồng trọt, chăn nuôi, lâm nghiệp, nuôi trồng thủy sản) có tỷ trọng giá trị sản lượng hàng hóa của ngành chiếm trên 50%.",
    related_knowledge: "Nếu không có ngành nào chiếm trên 50% thì gọi là trang trại tổng hợp.",
    reference: "Chương 1, Mục 1.3, Trang 10"
  },
  Q013: {
    explanation: "Kinh tế nông trại trên thế giới hình thành và phát triển trong điều kiện nền kinh tế thị trường từ khi phương thức sản xuất tư bản thay thế phong kiến.",
    related_knowledge: "Sản phẩm làm ra chủ yếu để bán ra thị trường.",
    reference: "Chương 1, Mục 1.1.1, Trang 1"
  },
  Q014: {
    explanation: "Khác với nền kinh tế tiểu nông tự cấp tự túc, kinh tế nông trại là nền kinh tế sản xuất hàng hóa, chủ nông trại bán ra thị trường hầu hết sản phẩm làm ra.",
    related_knowledge: "Đặc biệt mô hình nông trại gia đình ngày càng phổ biến và hiệu quả.",
    reference: "Chương 1, Mục 1.1.1, Trang 1"
  },
  Q015: {
    explanation: "Nghị quyết 03/2000/NQ-CP nêu rõ chủ nông trại có kiến thức và kinh nghiệm trực tiếp điều hành sản xuất, biết áp dụng tiến bộ khoa học kỹ thuật và tiếp nhận công nghệ mới.",
    related_knowledge: "Mục đích là sản xuất hàng hóa quy mô lớn, tập trung hóa và chuyên môn hóa cao.",
    reference: "Chương 1, Mục 1.2.2, Trang 7"
  },
  Q016: {
    explanation: "Thị trường và sự biến động của thị trường trong và ngoài nước được nhận định là khó khăn trở ngại hàng đầu, có tính quyết định sống còn đối với kinh tế nông trại Việt Nam.",
    related_knowledge: "Khó khăn thứ hai là chính sách tín dụng, thuế, KHCN; thứ ba là năng lực quản lý của chủ nông trại.",
    reference: "Chương 1, Mục 1.4.2, Trang 11"
  },
  Q017: {
    explanation: "Malaysia thành công với ngành dầu cọ nhờ định hướng ưu tiên chiến lược sản xuất nông nghiệp của chính phủ và các chính sách khuyến khích (nghiên cứu, miễn thuế, vay vốn ưu đãi).",
    related_knowledge: "Sự phân công hợp lý giữa Nhà nước - Doanh nghiệp - Người lao động.",
    reference: "Chương 1, Mục 1.4.2, Trang 12–13"
  },
  Q018: {
    explanation: "Chuyên môn hóa, tập trung hóa sản xuất hàng hóa và dịch vụ theo nhu cầu thị trường, quy mô lớn, lợi nhuận cao là đặc trưng đầu tiên của kinh tế nông trại.",
    related_knowledge: "4 đặc trưng chủ yếu của kinh tế nông trại.",
    reference: "Chương 1, Mục 1.2.2, Trang 6"
  },
  Q019: {
    explanation: "Tính linh hoạt của mục tiêu nghĩa là mục tiêu đề ra phải đủ linh hoạt để điều chỉnh cho phù hợp với những cơ hội và nguy cơ của môi trường.",
    related_knowledge: "Khi điều chỉnh mục tiêu cần có thay đổi tương ứng trong chiến lược và kế hoạch hành động.",
    reference: "Chương 2, Mục 2.1.1, Trang 15"
  },
  Q020: {
    explanation: "Ra quyết định trong điều kiện có rủi ro là khi người ra quyết định chưa biết rõ kết quả cuối cùng của mỗi phương án, nhưng biết được xác suất xảy ra của mỗi phương án.",
    related_knowledge: "Khác với điều kiện chắc chắn (biết rõ kết quả) và không chắc chắn (không biết kết quả lẫn xác suất).",
    reference: "Chương 2, Mục 2.3.1, Trang 27"
  },
  Q021: {
    explanation: "Rủi ro sản xuất và kỹ thuật trong nông nghiệp xuất phát từ việc cây trồng, vật nuôi phụ thuộc các tiến trình sinh học chịu tác động của thời tiết, dịch bệnh, côn trùng, cỏ dại, thức ăn và độ phì đất.",
    related_knowledge: "3 lĩnh vực rủi ro: Sản xuất & kỹ thuật, Thị trường & giá cả, Tài chính.",
    reference: "Chương 2, Mục 2.3.1, Trang 27"
  },
  Q022: {
    explanation: "Nguyên tắc Maximin lựa chọn phương án có kết quả tốt nhất trong những trường hợp xấu nhất có thể xảy ra.",
    related_knowledge: "Thích hợp cho người rất sợ rủi ro, né tránh rủi ro.",
    reference: "Chương 2, Mục 2.2, Trang 25"
  },
  Q023: {
    explanation: "Giá trị kỳ vọng (EMV) được tính bằng tổng tích của giá trị đem lại ở tình huống i (vi) với xác suất xảy ra tình huống i (Pi): EMV = Σvi.Pi.",
    related_knowledge: "Chọn phương án có EMV tối ưu (thích hợp cho người dung hòa rủi ro).",
    reference: "Chương 2, Mục 2.2, Trang 24"
  },
  Q024: {
    explanation: "Khi không đủ vốn mua các đầu vào cho nhiều sản phẩm, cách phân phối tối ưu là đảm bảo doanh thu biên tương đương cho các sản phẩm đầu vào khác nhau.",
    related_knowledge: "Phân phối lần lượt cho đầu vào có doanh thu biên lớn nhất, nhì, ba... cho đến khi hết nguồn lực.",
    reference: "Chương 3, Mục 3.3.3, Trang 56"
  },
  Q025: {
    explanation: "Quyết định loại 2 (Quan trọng nhưng không khẩn cấp) đòi hỏi phải làm tốt công tác hoạch định để tránh biến chúng thành loại 1 (Quan trọng và khẩn cấp).",
    related_knowledge: "Ví dụ: phòng ngừa dịch bệnh, giữ gìn sức khỏe, quan hệ khách hàng.",
    reference: "Chương 2, Mục 2.1.3, Trang 21",
    note: "Ở File 1 Phần 5 Câu 13, đề gốc tô vàng cả A và B; đối chiếu giáo trình trang 21 chỉ có A đúng."
  },
  Q026: {
    explanation: "6 tiêu chuẩn của mục tiêu tốt gồm: Tính cụ thể, Tính linh hoạt, Tính định lượng, Tính khả thi, Tính thống nhất, Tính hợp lý. Không có 'Tính cứng nhắc'.",
    related_knowledge: "Mục tiêu phải có tính linh hoạt để thích ứng môi trường.",
    reference: "Chương 2, Mục 2.1.1, Trang 15–16"
  },
  Q027: {
    explanation: "Ba câu hỏi cơ bản mà nhà quản trị nông trại phải giải quyết khi ra quyết định là: Sản xuất cái gì? Sản xuất như thế nào? Sản xuất bao nhiêu?",
    related_knowledge: "Liên quan đến kết hợp sản phẩm, phối hợp đầu vào và mức độ sử dụng đầu vào.",
    reference: "Chương 2, Mục 2.1.1, Trang 14"
  },
  Q028: {
    explanation: "Các mục tiêu phải có 'Tính thống nhất' (phù hợp, không cản trở lẫn nhau), chứ không phải 'độc lập hoàn toàn'.",
    related_knowledge: "Nếu các mục tiêu mâu thuẫn (vd tăng doanh số vs giảm công nợ), cần ưu tiên và dung hòa.",
    reference: "Chương 2, Mục 2.1.1, Trang 16"
  },
  Q029: {
    explanation: "Theo tiêu chí khả năng hủy bỏ, những quyết định có thể thay đổi nhanh chóng và dễ dàng (như khẩu phần ăn, giờ vắt sữa) thuộc loại có khả năng hủy bỏ dễ dàng.",
    related_knowledge: "Ngược lại, xây chuồng trại hay hệ thống tưới tiêu là quyết định khó hủy bỏ / tốn kém.",
    reference: "Chương 2, Mục 2.1.3, Trang 21"
  },
  Q030: {
    explanation: "Nguyên tắc Maximin chọn kết quả tốt nhất trong tình huống xấu nhất nên áp dụng cho những người rất sợ rủi ro, né tránh rủi ro.",
    related_knowledge: "Maximax dành cho người không sợ rủi ro; EMV dành cho người dung hòa rủi ro.",
    reference: "Chương 2, Mục 2.2, Trang 25"
  },
  Q031: {
    explanation: "Biến động lãi suất cho vay thuộc nhóm 'Rủi ro về tài chính', không phải rủi ro trong lĩnh vực sản xuất và kỹ thuật.",
    related_knowledge: "Rủi ro sản xuất gồm thời tiết, dịch bệnh, côn trùng, cỏ dại, thức ăn, độ phì đất, công nghệ mới.",
    reference: "Chương 2, Mục 2.3.1, Trang 27–28"
  },
  Q032: {
    explanation: "Mua bảo hiểm giúp chủ nông trại hạn chế rủi ro do giá cả hoặc dịch bệnh, nhưng phải tốn thêm chi phí và làm giảm lợi nhuận.",
    related_knowledge: "Các giải pháp khác: dự trữ tài chính, ổn định giá cả, đa dạng hóa sản phẩm, linh hoạt kinh doanh.",
    reference: "Chương 2, Mục 2.3.2, Trang 38"
  },
  Q033: {
    explanation: "Theo Bảng 2.6, kỹ năng chuyên môn kỹ thuật của chủ nông trại đòi hỏi mức độ Cao, trong khi nhà quản trị doanh nghiệp cấp cao chỉ cần từ Thấp đến Trung bình. Đây là điểm khác biệt cơ bản.",
    related_knowledge: "Cả hai đều cần kỹ năng tư duy và chuyên môn kinh tế quản lý ở mức Cao.",
    reference: "Chương 2, Mục 2.3.1 (Bảng 2.6), Trang 36",
    note: "File 1 Phần 4 Câu 21 tô nhầm D (Kỹ năng tư duy); đã điều chỉnh về 'Kỹ năng chuyên môn kỹ thuật' theo đúng Bảng 2.6."
  },
  Q034: {
    explanation: "Bước đầu tiên trong quy trình ra quyết định là 'Nhận dạng và xác định rõ vấn đề' (What, Why, Where, When, Who, How).",
    related_knowledge: "6 bước: Xác định vấn đề -> Liệt kê tiêu chuẩn -> Thu thập thông tin -> Nhận dạng giải pháp -> Triển khai -> Đánh giá.",
    reference: "Chương 2, Mục 2.1.2, Trang 17–18"
  },
  Q035: {
    explanation: "Quy luật năng suất biên giảm dần phát biểu: khi sử dụng ngày càng tăng 1 yếu tố đầu vào biến đổi trong khi các yếu tố khác giữ nguyên thì năng suất biên (MP) của yếu tố đó ngày càng giảm xuống.",
    related_knowledge: "MP = ΔQ / Δx.",
    reference: "Chương 3, Mục 3.1.2, Trang 42"
  },
  Q036: {
    explanation: "Chi phí cơ hội là phần giá trị của thu nhập (hay lợi nhuận) bị bỏ lỡ (lớn nhất) khi thực hiện phương án này mà không thực hiện phương án khác.",
    related_knowledge: "Là chi phí không biểu hiện bằng tiền mặt và không ghi chép vào sổ sách kế toán.",
    reference: "Chương 3, Mục 3.2.1, Trang 44"
  },
  Q037: {
    explanation: "Xét về tổng số thì biến phí thay đổi tỷ lệ thuận với mức độ hoạt động (y = ax); xét trên 1 đơn vị hoạt động thì biến phí là hằng số.",
    related_knowledge: "Ví dụ: chi phí nguyên vật liệu trực tiếp, nhân công trực tiếp.",
    reference: "Chương 3, Mục 3.2.2, Trang 46"
  },
  Q038: {
    explanation: "Theo phương pháp biên tế, tại điểm Tỷ lệ thay thế (Δx2/Δx1) = Tỷ lệ giá đầu vào (Px1/Px2), ta có chi phí đầu vào tối thiểu.",
    related_knowledge: "Tương đương Δx1.Px1 = Δx2.Px2.",
    reference: "Chương 3, Mục 3.4.1, Trang 58"
  },
  Q039: {
    explanation: "Theo phương pháp biên tế cho 2 sản phẩm cạnh tranh, tại điểm Tỷ lệ thay thế (ΔQ2/ΔQ1) = Tỷ lệ giá đầu ra (PQ1/PQ2), ta đạt doanh thu cao nhất.",
    related_knowledge: "Tương đương ΔQ1.PQ1 = ΔQ2.PQ2.",
    reference: "Chương 3, Mục 3.4.2, Trang 62"
  },
  Q040: {
    explanation: "Trong ngắn hạn, khi sản lượng vượt qua điểm ACmin, tốc độ tăng sản lượng nhỏ hơn tốc độ tăng tổng biến phí (do quy luật năng suất biên giảm dần) khiến AVC tăng nhanh hơn, làm AC tăng trở lại.",
    related_knowledge: "Đường chi phí trung bình AC trong ngắn hạn thường có dạng hình chữ U.",
    reference: "Chương 3, Mục 3.5.1, Trang 64"
  },
  Q041: {
    explanation: "Trong dài hạn, khi tăng tất cả đầu vào với tỷ lệ α và đầu ra tăng với tỷ lệ Δ, nếu Δ > α thì nên tăng quy mô vì quy mô sản xuất lớn hơn sẽ có hiệu quả hơn.",
    related_knowledge: "Nếu Δ < α: không nên tăng quy mô (tính phi kinh tế theo quy mô).",
    reference: "Chương 3, Mục 3.5.2, Trang 64"
  },
  Q042: {
    explanation: "Năng suất biên (MP) là phần thay đổi trong sản lượng đầu ra khi thay đổi 1 đơn vị yếu tố đầu vào (MP = ΔQ / Δx).",
    related_knowledge: "Năng suất trung bình AP = Q / x.",
    reference: "Chương 3, Mục 3.1.1, Trang 41"
  },
  Q043: {
    explanation: "Theo quy luật năng suất biên giảm dần, MP giảm xuống khi sử dụng ngày càng tăng 1 yếu tố đầu vào biến đổi trong khi các yếu tố khác giữ nguyên.",
    related_knowledge: "Là quy luật cơ bản chi phối hàm sản xuất ngắn hạn.",
    reference: "Chương 3, Mục 3.1.2, Trang 42"
  },
  Q044: {
    explanation: "Theo Phương pháp 2 xác định đầu vào tối ưu để tối đa hóa lợi nhuận (NR max), nông trại chọn mức đầu vào tối ưu khi Doanh thu biên (MR) = Chi phí biên (MC).",
    related_knowledge: "Điều kiện: MR ≥ MC hay ΔQ.PQ ≥ Δx.Px.",
    reference: "Chương 3, Mục 3.3.1, Trang 53"
  },
  Q045: {
    explanation: "Khi không đủ vốn, chủ nông trại phân phối lần lượt cho các đầu vào có doanh thu biên lớn nhất, nhì, ba... cho đến khi nguồn đầu vào giới hạn được sử dụng hết.",
    related_knowledge: "Đảm bảo nguyên tắc cân bằng biên.",
    reference: "Chương 3, Mục 3.3.3, Trang 56"
  },
  Q046: {
    explanation: "Kinh tế nông trại (đặc biệt nông trại gia đình) vẫn có triển vọng vì là hình thức tổ chức sản xuất phù hợp với đặc điểm sản xuất nông nghiệp có đối tượng là sinh vật.",
    related_knowledge: "Ngoài ra còn vì sản xuất hàng hóa cho xã hội và khả năng thích nghi cao với thị trường.",
    reference: "Chương 1, Mục 1.4.2, Trang 12"
  },
  Q047: {
    explanation: "Chuyển từ trồng cà phê sang trồng hồ tiêu (hai sản phẩm cạnh tranh) để tối đa hóa lợi nhuận minh họa cho nguyên lý thay thế với các yếu tố đầu ra.",
    related_knowledge: "Xác định tổ hợp đầu ra tối ưu cho sản phẩm cạnh tranh.",
    reference: "Chương 3, Mục 3.4.2, Trang 61"
  },
  Q048: {
    explanation: "Chức năng trọng yếu của tài sản lưu động là tạo cho trang trại khả năng thanh khoản cần thiết (không phải khả năng chịu đựng rủi ro dài hạn).",
    related_knowledge: "Tài sản lưu động chuyển đổi nhanh thành tiền, dễ thay đổi, phụ thuộc mùa vụ và chu kỳ.",
    reference: "Chương 4, Mục 4.3.2, Trang 80"
  },
  Q049: {
    explanation: "Tài sản/vốn lưu động chịu sự lệ thuộc nhiều vào những dao động mang tính mùa vụ và chu kỳ trong kinh doanh, không phải luôn được giữ cố định.",
    related_knowledge: "Đặc điểm tài sản lưu động trong nông trại.",
    reference: "Chương 4, Mục 4.3.2, Trang 80"
  },
  Q050: {
    explanation: "Trong phương pháp so sánh, tiêu chuẩn của chỉ tiêu gốc thường là: các chỉ tiêu kế hoạch, tình hình thực hiện các năm trước, chỉ tiêu bình quân ngành, chỉ tiêu nông trại tiêu biểu cùng ngành.",
    related_knowledge: "Cần đảm bảo tính đồng nhất về thời gian, không gian, đơn vị đo lường khi so sánh.",
    reference: "Chương 5, Mục 5.1.2, Trang 85"
  },
  Q051: {
    explanation: "Theo quy định hiện hành, quyền sử dụng đất lâu dài thuộc phạm vi TSCĐ không phải tính khấu hao.",
    related_knowledge: "Các trường hợp khác không khấu hao: TSCĐ đã khấu hao hết vẫn dùng, TSCĐ phúc lợi, TSCĐ phục vụ toàn xã hội.",
    reference: "Chương 4, Mục 4.2.3, Trang 76"
  },
  Q052: {
    explanation: "Phương pháp thị giá sử dụng giá thị trường hiện hành để định giá tài sản, trừ đi cước vận chuyển, hoa hồng bán hàng và chi phí khác để tìm giá ròng.",
    related_knowledge: "Thường áp dụng cho tài sản có thể hoặc sẽ bán trong thời gian ngắn.",
    reference: "Chương 4, Mục 4.1.2, Trang 68"
  },
  Q053: {
    explanation: "Phương pháp thay thế liên hoàn xác định ảnh hưởng của các nhân tố có quan hệ tích, thương, tích thương hỗn hợp đến một chỉ tiêu bằng cách thay thế từng nhân tố một.",
    related_knowledge: "Trong quan hệ tích, phải viết nhân tố số lượng trước, nhân tố chất lượng sau.",
    reference: "Chương 5, Mục 5.1.2, Trang 86–87"
  },
  Q054: {
    explanation: "Khả năng thanh toán hiện hành = Tài sản lưu động / Nợ ngắn hạn, biểu thị quan hệ giữa tài sản lưu động hiện hành với các khoản phải trả hiện hành.",
    related_knowledge: "Vốn luân chuyển = Tài sản lưu động - Nợ ngắn hạn.",
    reference: "Chương 5, Mục 5.3.3, Trang 100"
  },
  Q055: {
    explanation: "Phương pháp thị giá sử dụng giá trị thị trường hiện hành, đặc biệt áp dụng cho các tài sản có thể hoặc sẽ được bán trong một thời gian ngắn.",
    related_knowledge: "Một trong 6 phương pháp định giá tài sản nông trại.",
    reference: "Chương 4, Mục 4.1.2, Trang 68"
  },
  Q056: {
    explanation: "Hồ sơ nông trại là các số liệu cung cấp các thông tin về tài chính và kỹ thuật của quá trình sản xuất kinh doanh của nông trại.",
    related_knowledge: "Làm cơ sở phân tích hoạt động SXKD và hoạch định tương lai.",
    reference: "Chương 4, Mục 4.1.1, Trang 67"
  },
  Q057: {
    explanation: "Theo Mục 3.3.1 (Phương pháp 2), trong thị trường cạnh tranh hoàn hảo với giá cả chắc chắn, mức đầu vào tối ưu để tối đa hóa lợi nhuận (NR max) được xác định tại điểm Doanh thu biên (MR) = Chi phí biên (MC).",
    related_knowledge: "Không phải tại điểm AP đạt tối đa.",
    reference: "Chương 3, Mục 3.3.1, Trang 52–53",
    note: "Đáp án gốc ở File 1 P4 C27 và File 3 C27 tô nhầm A (AP đạt tối đa); đã điều chỉnh về D (MR = MC) theo đúng giáo trình."
  },
  Q058: {
    explanation: "Giáo trình nêu rõ: 'Giai đoạn 1: Từ khi X=0 đến điểm đảm bảo MP>AP đây là vùng người sản xuất đạt hiệu quả cao nhất của việc tăng thêm yếu tố đầu vào vì AP và MP đều gia tăng...'",
    related_knowledge: "Giai đoạn 2 là vùng hiệu quả đầu vào vẫn tăng vì MP > 0 nhưng MP giảm dần.",
    reference: "Chương 3, Mục 3.1.2, Trang 43",
    note: "Đáp án gốc ở File 1 P4 C30 và File 3 C30 tô nhầm D (Giai đoạn 2); đã điều chỉnh về A (Giai đoạn 1) theo đúng giáo trình."
  },
  Q059: {
    explanation: "Khấu hao là việc tính và phân bổ một cách có hệ thống nguyên giá tài sản vào chi phí sản phẩm qua các thời kì kinh doanh.",
    related_knowledge: "Giúp thu hồi đủ vốn đầu tư, tính đúng giá thành và tái sản xuất TSCĐ.",
    reference: "Chương 4, Mục 4.2.1, Trang 70"
  },
  Q060: {
    explanation: "Theo phương pháp số dư giảm dần có điều chỉnh, vào những năm cuối khi mức khấu hao số dư giảm dần ≤ mức khấu hao bình quân, mức khấu hao được tính bằng giá trị còn lại của TSCĐ chia cho số năm sử dụng còn lại.",
    related_knowledge: "Khắc phục nhược điểm chưa thu hồi hết vốn của phương pháp số dư giảm dần.",
    reference: "Chương 4, Mục 4.2.2, Trang 73"
  },
  Q061: {
    explanation: "Quan hệ thay thế giữa các đầu vào có nghĩa là tăng đầu vào này làm giảm mức sử dụng đầu vào kia (để tạo ra cùng mức sản lượng).",
    related_knowledge: "Ngược với quan hệ bổ trợ (sử dụng đầu vào này kéo theo sử dụng thêm đầu vào kia).",
    reference: "Chương 3, Mục 3.4.1, Trang 58"
  },
  Q062: {
    explanation: "Ra quyết định trong điều kiện không chắc chắn là khi người ra quyết định chưa biết rõ kết quả cuối cùng và cũng không biết xác suất xảy ra của các yếu tố khác nhau.",
    related_knowledge: "Thường gặp khi đầu tư dự án mới hoặc quyết định thiếu thông tin.",
    reference: "Chương 2, Mục 2.3.1, Trang 35"
  },
  Q063: {
    explanation: "Hồ sơ nông trại là các số liệu cung cấp các thông tin về tài chính và kỹ thuật của quá trình sản xuất kinh doanh của nông trại.",
    related_knowledge: "Gồm hồ sơ cơ bản (cân đối kế toán, báo cáo thu nhập, tồn kho, ngân lưu...) và hồ sơ khác.",
    reference: "Chương 4, Mục 4.1.1, Trang 67"
  },
  Q064: {
    explanation: "Giáo trình chính thức (2020) chỉ đề cập Thông tư 27/2011/TT-BNNPTNT (tối thiểu 3,1 ha / 2,1 ha) và Nghị quyết 03/2000/NQ-CP, không có nội dung Thông tư 02/2020/TT-BNNPTNT.",
    related_knowledge: "Không đủ căn cứ trong giáo trình để xác minh.",
    reference: "Không có trong Giáo trình (Giáo trình chỉ nêu TT 27/2011 tại Trang 8)",
    note: "Câu hỏi chưa xác minh; không tính vào điểm thi thử chính thức."
  },
  Q065: {
    explanation: "Chi phí cơ hội là chi phí không biểu hiện bằng tiền mặt và không ghi chép vào sổ sách kế toán.",
    related_knowledge: "Chi phí kinh tế = Chi phí kế toán + Chi phí cơ hội.",
    reference: "Chương 3, Mục 3.2.1, Trang 44"
  },
  Q066: {
    explanation: "Do môi trường bên ngoài nằm ngoài khả năng kiểm soát và thay đổi của nông trại nên nông trại chỉ có thể lợi dụng cơ hội và chuẩn bị phương án dự phòng giảm thiểu rủi ro.",
    related_knowledge: "Gồm môi trường vĩ mô và môi trường vi mô.",
    reference: "Chương 5, Mục 5.1.1, Trang 81–82"
  },
  Q067: {
    explanation: "Vốn lưu động luân chuyển giá trị ngay trong 1 lần vào giá trị hàng hóa và hoàn thành 1 vòng tuần hoàn sau 1 chu kỳ sản xuất.",
    related_knowledge: "Khác với vốn cố định luân chuyển dần từng phần qua nhiều chu kỳ.",
    reference: "Chương 4, Mục 4.3.1, Trang 79"
  },
  Q068: {
    explanation: "Giáo trình chính thức không đề cập Thông tư năm 2020 của Bộ NNPTNT (chỉ nêu NQ 03/2000/NQ-CP và TT 27/2011/TT-BNNPTNT).",
    related_knowledge: "Theo NQ 03/2000/NQ-CP trong giáo trình (trang 7), nông trại sử dụng lao động gia đình và thuê lao động bên ngoài.",
    reference: "Không có Thông tư 2020 trong Giáo trình",
    note: "Câu hỏi chưa xác minh từ giáo trình gốc; không tính vào điểm thi thử chính thức."
  },
  Q069: {
    explanation: "Ưu điểm của phương pháp khấu hao theo sản lượng là không tính khấu hao khi không hoạt động, khấu hao gắn liền với kết quả hoạt động nhất định.",
    related_knowledge: "Nhược điểm: dễ bị hao mòn vô hình nếu tài sản ít hoặc không hoạt động.",
    reference: "Chương 4, Mục 4.2.2, Trang 76"
  },
  Q070: {
    explanation: "Hao mòn vô hình là một phạm trù kinh tế chỉ rõ trạng thái TSCĐ lạc hậu và bị mất giá về tiến bộ khoa học kỹ thuật.",
    related_knowledge: "Hao mòn hữu hình là do tác động lý hóa làm giảm năng lực phục vụ và hư hỏng.",
    reference: "Chương 4, Mục 4.2.1, Trang 70"
  },
  Q071: {
    explanation: "Hiệu quả kỹ thuật thể hiện mối quan hệ hiện vật giữa đầu vào và đầu ra (1 đơn vị đầu vào tạo ra bao nhiêu đơn vị đầu ra).",
    related_knowledge: "Hiệu quả kinh tế có tính thêm yếu tố giá của đầu vào và đầu ra.",
    reference: "Chương 5, Mục 5.5.1, Trang 102"
  },
  Q072: {
    explanation: "Giáo trình chính thức không đề cập Thông tư 02/2020/TT-BNNPTNT (chỉ nêu TT 27/2011/TT-BNNPTNT).",
    related_knowledge: "Không đủ căn cứ trong giáo trình để xác minh.",
    reference: "Không có trong Giáo trình",
    note: "Câu hỏi chưa xác minh; không tính vào điểm thi thử chính thức."
  },
  Q073: {
    explanation: "Ma trận SWOT là công cụ rất hữu hiệu để hình thành nhiều phương án chiến lược (SO, WO, ST, WT) trên cơ sở kết hợp các yếu tố quan trọng bên trong và ngoài nông trại.",
    related_knowledge: "Thực hiện qua 8 bước.",
    reference: "Chương 5, Mục 5.1.1, Trang 83"
  },
  Q074: {
    explanation: "Giáo trình mục 1.4.1 (Vai trò kinh tế nông trại) nêu: 'Kinh tế nông trại đã và đang đánh thức dậy nhiều vùng đất hoang hóa đồi núi trọc, sử dụng một phần sức lao động dư thừa tại chỗ để sản xuất ra nông sản hàng hóa...'",
    related_knowledge: "Thuộc mục Vai trò kinh tế nông trại.",
    reference: "Chương 1, Mục 1.4.1, Trang 11"
  },
  Q075: {
    explanation: "Kiểm kê tài sản là việc cân đong đo đếm số lượng, xác nhận và đánh giá chất lượng, giá trị của tài sản, nguồn vốn hiện có tại thời điểm kiểm kê để kiểm tra đối chiếu với số liệu trong sổ kế toán.",
    related_knowledge: "Thể hiện trên 2 mặt: số lượng và giá trị.",
    reference: "Chương 4, Mục 4.1.2, Trang 68"
  },
  Q076: {
    explanation: "Nông nghiệp 4.0 có sự phát triển diễn ra đồng thời với phát triển của thế giới về công nghiệp 4.0.",
    related_knowledge: "Thuật ngữ Nông nghiệp 4.0 được phân tích và sử dụng đầu tiên tại Đức năm 2011.",
    reference: "Chương 5, Mục 5.5.3, Trang 109"
  },
  Q077: {
    explanation: "Nếu phân loại nông trại theo hình thức tổ chức quản lý, ta có 3 loại hình: Nông trại gia đình, Nông trại liên doanh, Nông trại hợp doanh theo cổ phần.",
    related_knowledge: "Nông trại gia đình là loại hình phổ biến nhất.",
    reference: "Chương 1, Mục 1.3, Trang 9"
  },
  Q078: {
    explanation: "Giáo trình chính thức không đề cập Thông tư 02/2020/TT-BNNPTNT (TT 27/2011/TT-BNNPTNT quy định cơ sở chăn nuôi đạt từ 1.000 triệu đồng/năm trở lên).",
    related_knowledge: "Không đủ căn cứ trong giáo trình để xác minh.",
    reference: "Không có trong Giáo trình (TT 27/2011 tại Trang 8)",
    note: "Câu hỏi chưa xác minh; không tính vào điểm thi thử chính thức."
  },
  Q079: {
    explanation: "Theo Bảng 4.8 (Khấu hao tính thuế theo quy định của Bộ Tài chính Việt Nam), 'Máy kéo, máy dùng cho nông lâm nghiệp, bơm nước' có thời gian sử dụng tối thiểu 6 năm và tối đa 8 năm.",
    related_knowledge: "Các loại súc vật: 4–15 năm; Vườn cây lâu năm: 6–40 năm; Kho, bè, cầu, sân phơi: 5–20 năm.",
    reference: "Chương 4, Mục 4.2.4 (Bảng 4.8), Trang 78"
  },
  Q080: {
    explanation: "Theo giáo trình mục 4.2.2, phương pháp tuyến tính cố định (đường thẳng) có công thức: Mức khấu hao năm = nguyên giá TSCĐ * Tỷ lệ Khấu hao (với Tỷ lệ KH = 1 / T_sd).",
    related_knowledge: "Không trừ giá trị thanh lý trong công thức của giáo trình.",
    reference: "Chương 4, Mục 4.2.2, Trang 71",
    note: "Đáp án gốc ở File 3 Câu 23 tô nhầm B; đã điều chỉnh về A theo đúng công thức trong giáo trình."
  }
};

const STORAGE_KEY = "qttt_study_state_v1";

const DEFAULT_STATE = {
  theme: "light", // "light" | "dark"
  focusMode: false,
  progress: {}, // { [questionId]: { selected, isCorrect, attempts, wrongCount, mastered, updatedAt } }
  bookmarks: [], // [questionId]
  examHistory: [], // [{ id, date, total, scoredTotal, correct, wrong, blank, score10, durationSec, chapterFilter }]
  recentActivity: [], // [{ type, label, timestamp }]
  activeExam: null // { questionIds, optionMaps, answers, flagged, currentIndex, remainingSec, totalSec, chapterFilter, startedAt }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      progress: parsed.progress || {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      recentActivity: Array.isArray(parsed.recentActivity) ? parsed.recentActivity : []
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

const state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("Không thể lưu trạng thái vào localStorage:", err);
  }
}

function recordAnswer(questionId, selectedKey, verifiedAnswer, verificationStatus) {
  const prev = state.progress[questionId] || {
    selected: null,
    isCorrect: null,
    attempts: 0,
    wrongCount: 0,
    mastered: false,
    updatedAt: null
  };

  const isScorable = verificationStatus !== "Chưa xác minh" && verifiedAnswer !== null;
  const isCorrect = isScorable ? selectedKey === verifiedAnswer : null;

  state.progress[questionId] = {
    selected: selectedKey,
    isCorrect,
    attempts: prev.attempts + 1,
    wrongCount: isCorrect === false ? prev.wrongCount + 1 : prev.wrongCount,
    mastered: isCorrect === true ? true : prev.mastered,
    updatedAt: new Date().toISOString()
  };

  saveState();
  return state.progress[questionId];
}

function toggleBookmark(questionId) {
  const idx = state.bookmarks.indexOf(questionId);
  if (idx >= 0) {
    state.bookmarks.splice(idx, 1);
  } else {
    state.bookmarks.push(questionId);
  }
  saveState();
  return state.bookmarks.includes(questionId);
}

function toggleMastered(questionId) {
  if (!state.progress[questionId]) return;
  state.progress[questionId].mastered = !state.progress[questionId].mastered;
  saveState();
}

function addActivity(type, label) {
  state.recentActivity.unshift({
    type,
    label,
    timestamp: new Date().toISOString()
  });
  state.recentActivity = state.recentActivity.slice(0, 12);
  saveState();
}

function saveExamResult(result) {
  state.examHistory.unshift(result);
  state.examHistory = state.examHistory.slice(0, 20);
  state.activeExam = null;
  addActivity("exam", `Thi thử: ${result.score10.toFixed(1)}/10 (${result.correct}/${result.scoredTotal} câu)`);
  saveState();
}





function getEnrichedQuestions() {
  return QUESTIONS.map((q) => {
    const v = VERIFICATIONS[q.id] || {
      original_answer: null,
      verified_answer: null,
      verification_status: "Chưa xác minh"
    };
    const e = EXPLANATIONS[q.id] || {
      explanation: "Chưa có giải thích chi tiết.",
      related_knowledge: "",
      reference: "",
      note: ""
    };
    return {
      ...q,
      ...v,
      ...e
    };
  });
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeHtml(str) {
  if (str == null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

function getStatusBadge(status) {
  if (status === "Đã xác minh") {
    return `<span class="badge badge-verified">✓ Đã xác minh</span>`;
  }
  if (status === "Đã điều chỉnh") {
    return `<span class="badge badge-adjusted">↻ Đã điều chỉnh</span>`;
  }
  return `<span class="badge badge-unverified">⚠ Chưa xác minh</span>`;
}

const Icons = {
  home: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>`,
  book: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  zap: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  clock: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>`,
  alert: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
  bookmark: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
  search: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"/><path d="M21 21l-4.35-4.35"/></svg>`,
  chart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>`,
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/><path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z"/></svg>`,
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  focus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>`,
  menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18M3 6h18M3 18h18"/></svg>`,
  chevronDown: `<svg class="popover-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`,
  check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>`
};




/**
 * Custom Apple-style Popover Dropdown (replaces native <select>).
 */
function createPopover({ id, options, value, onChange, labelPrefix = "" }) {
  const selected = options.find((o) => String(o.value) === String(value)) || options[0];
  const wrap = document.createElement("div");
  wrap.className = "popover-wrap";
  wrap.id = id;

  wrap.innerHTML = `
    <button type="button" class="popover-trigger apple-btn-press" aria-haspopup="listbox" aria-expanded="false">
      <span>${escapeHtml(labelPrefix)}${escapeHtml(selected ? selected.label : "")}</span>
      ${Icons.chevronDown}
    </button>
    <div class="popover-menu" role="listbox" hidden>
      ${options
        .map(
          (opt) => `
        <button type="button" class="popover-item ${String(opt.value) === String(value) ? "active" : ""}" data-value="${escapeHtml(opt.value)}" role="option">
          <span>${escapeHtml(opt.label)}</span>
          ${String(opt.value) === String(value) ? Icons.check : ""}
        </button>
      `
        )
        .join("")}
    </div>
  `;

  const trigger = wrap.querySelector(".popover-trigger");
  const menu = wrap.querySelector(".popover-menu");

  const close = () => {
    wrap.classList.remove("open");
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
  };

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = !menu.hidden;
    if (isOpen) {
      close();
    } else {
      wrap.classList.add("open");
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
    }
  });

  menu.querySelectorAll(".popover-item").forEach((item) => {
    item.addEventListener("click", () => {
      const val = item.dataset.value;
      close();
      onChange(val);
    });
  });

  const onPointerDown = (e) => {
    if (!wrap.contains(e.target)) close();
  };
  document.addEventListener("pointerdown", onPointerDown);

  return wrap;
}




/**
 * Renders a single interactive question card.
 */
function renderQuestionCard(q, {
  indexLabel = "",
  showExplanation = true,
  selectedKey = null,
  isSubmitted = false,
  onSelect = null
} = {}) {
  const isBookmarked = state.bookmarks.includes(q.id);
  const isUnverified = q.verification_status === "Chưa xác minh" || q.verified_answer === null;
  const shouldReveal = isSubmitted || (selectedKey !== null && showExplanation);

  const card = document.createElement("div");
  card.className = "question-card";

  card.innerHTML = `
    <div class="question-meta">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        ${indexLabel ? `<span class="badge badge-neutral">${escapeHtml(indexLabel)}</span>` : ""}
        <span class="badge badge-neutral">Chương ${q.chapter} • ${escapeHtml(q.topic)}</span>
        ${getStatusBadge(q.verification_status)}
      </div>
      <button type="button" class="btn-secondary apple-btn-press bookmark-btn" title="Đánh dấu câu hỏi">
        <span>${isBookmarked ? "★ Đã đánh dấu" : "☆ Đánh dấu"}</span>
      </button>
    </div>

    ${isUnverified ? `
      <div style="margin-bottom:12px;padding:10px 12px;border-radius:10px;background:var(--warning-soft);color:var(--warning);font-size:12.5px;">
        <strong>Lưu ý:</strong> Câu hỏi này chưa đủ căn cứ xác minh trong Giáo trình gốc (2020) và sẽ không được tính vào điểm thi thử chính thức.
      </div>
    ` : ""}

    <p class="question-text">${escapeHtml(q.question)}</p>

    <div class="options-list">
      ${Object.entries(q.options)
        .map(([key, text]) => {
          let cls = "option-btn apple-btn-press";
          if (selectedKey === key) cls += " selected";
          if (shouldReveal && !isUnverified) {
            if (key === q.verified_answer) cls += " correct";
            else if (selectedKey === key && key !== q.verified_answer) cls += " wrong";
          }
          return `
            <button type="button" class="${cls}" data-key="${key}">
              <span class="option-key">${key}</span>
              <span>${escapeHtml(text)}</span>
            </button>
          `;
        })
        .join("")}
    </div>

    ${shouldReveal && showExplanation ? `
      <div class="explanation-box">
        <p><strong>Đáp án đúng:</strong> ${isUnverified ? "Chưa xác minh (Đáp án nguồn: " + escapeHtml(q.original_answer || "N/A") + ")" : `${q.verified_answer}. ${escapeHtml(q.options[q.verified_answer])}`}</p>
        <p><strong>Giải thích:</strong> ${escapeHtml(q.explanation)}</p>
        ${q.related_knowledge ? `<p><strong>Kiến thức liên quan:</strong> ${escapeHtml(q.related_knowledge)}</p>` : ""}
        ${q.reference ? `<p><strong>Tham chiếu giáo trình:</strong> ${escapeHtml(q.reference)}</p>` : ""}
        ${q.note ? `<p><strong>Lưu ý:</strong> ${escapeHtml(q.note)}</p>` : ""}
        <p style="font-size:11.5px;color:var(--text-tertiary);margin-top:6px;">Nguồn: ${escapeHtml(q.sources.join(" • "))}</p>
      </div>
    ` : ""}
  `;

  card.querySelector(".bookmark-btn").addEventListener("click", () => {
    const nowBookmarked = toggleBookmark(q.id);
    card.querySelector(".bookmark-btn span").textContent = nowBookmarked ? "★ Đã đánh dấu" : "☆ Đánh dấu";
  });

  card.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.key;
      if (onSelect) {
        onSelect(key);
      } else {
        recordAnswer(q.id, key, q.verified_answer, q.verification_status);
        addActivity("study", `Trả lời ${q.id} (Chương ${q.chapter})`);
      }
    });
  });

  return card;
}





function renderDashboard(container, questions, navigate) {
  const total = questions.length;
  const attemptedIds = Object.keys(state.progress);
  const attempted = attemptedIds.length;
  const correct = attemptedIds.filter((id) => state.progress[id].isCorrect === true).length;
  const wrong = attemptedIds.filter((id) => state.progress[id].isCorrect === false).length;
  const bookmarked = state.bookmarks.length;
  const pct = total > 0 ? Math.round((attempted / total) * 100) : 0;

  container.innerHTML = `
    <div class="hero-card">
      <div style="max-width:620px;">
        <h2 style="margin:0 0 6px;font-size:20px;letter-spacing:-0.02em;">${escapeHtml(SUBJECT_INFO.title)}</h2>
        <p style="margin:0;font-size:13.5px;color:var(--text-secondary);">${escapeHtml(SUBJECT_INFO.subtitle)}</p>
        <div style="margin-top:12px;display:flex;align-items:center;gap:10px;">
          <div class="progress-track" style="max-width:260px;">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          <span style="font-size:12.5px;font-weight:600;color:var(--text-secondary);">${pct}% hoàn thành (${attempted}/${total})</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn-primary apple-btn-press" id="dash-start-chapter">Học theo chương</button>
        <button type="button" class="btn-secondary apple-btn-press" id="dash-start-exam">Thi thử ngay</button>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <p class="stat-label">Tổng số câu hỏi</p>
        <p class="stat-value">${total}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Đã làm</p>
        <p class="stat-value">${attempted}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Trả lời đúng</p>
        <p class="stat-value" style="color:var(--success);">${correct}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Trả lời sai</p>
        <p class="stat-value" style="color:var(--danger);">${wrong}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Đã đánh dấu</p>
        <p class="stat-value" style="color:var(--accent);">${bookmarked}</p>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3 style="margin:0;font-size:15px;">Tiến độ theo chương</h3>
          <button type="button" class="btn-ghost" id="dash-view-chapters">Xem tất cả</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${CHAPTERS.map((ch) => {
            const chQs = questions.filter((q) => q.chapter === ch.id);
            const chDone = chQs.filter((q) => state.progress[q.id]).length;
            const chPct = chQs.length ? Math.round((chDone / chQs.length) * 100) : 0;
            return `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px;">
                  <span style="font-weight:600;">${escapeHtml(ch.code)}: ${escapeHtml(ch.shortTitle)}</span>
                  <span style="color:var(--text-secondary);">${chDone}/${chQs.length}</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${chPct}%"></div></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h3 style="margin:0;font-size:15px;">Lần thi thử & Hoạt động gần đây</h3>
          <button type="button" class="btn-ghost" id="dash-view-stats">Thống kê</button>
        </div>
        ${state.examHistory.length === 0 && state.recentActivity.length === 0
          ? `<p style="font-size:13px;color:var(--text-secondary);margin:8px 0;">Chưa có hoạt động học tập nào. Hãy bắt đầu học theo chương hoặc làm bài thi thử.</p>`
          : `
            <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;">
              ${state.examHistory.slice(0, 3).map((ex) => `
                <div style="display:flex;justify-content:space-between;padding:8px 10px;border-radius:10px;background:var(--bg-surface-secondary);">
                  <span>Thi thử (${ex.correct}/${ex.scoredTotal} câu đúng)</span>
                  <strong>${ex.score10.toFixed(1)}/10</strong>
                </div>
              `).join("")}
              ${state.recentActivity.slice(0, 4).map((act) => `
                <div style="display:flex;justify-content:space-between;color:var(--text-secondary);font-size:12.5px;">
                  <span>• ${escapeHtml(act.label)}</span>
                  <span>${new Date(act.timestamp).toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}</span>
                </div>
              `).join("")}
            </div>
          `}
      </div>
    </div>
  `;

  container.querySelector("#dash-start-chapter").addEventListener("click", () => navigate("chapters"));
  container.querySelector("#dash-start-exam").addEventListener("click", () => navigate("exam"));
  container.querySelector("#dash-view-chapters").addEventListener("click", () => navigate("chapters"));
  container.querySelector("#dash-view-stats").addEventListener("click", () => navigate("stats"));
}






let selectedChapterId = 1;
let currentIndex = 0;

function renderChapterStudy(container, questions) {
  const chQuestions = questions.filter((q) => q.chapter === selectedChapterId);
  if (currentIndex >= chQuestions.length) currentIndex = 0;
  const currentQ = chQuestions[currentIndex];
  const chInfo = CHAPTERS.find((c) => c.id === selectedChapterId);
  const doneCount = chQuestions.filter((q) => state.progress[q.id]).length;
  const pct = chQuestions.length ? Math.round((doneCount / chQuestions.length) * 100) : 0;

  container.innerHTML = `
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
      ${CHAPTERS.map((ch) => {
        const count = questions.filter((q) => q.chapter === ch.id).length;
        const active = ch.id === selectedChapterId;
        return `
          <button type="button" class="${active ? "btn-primary" : "btn-secondary"} apple-btn-press ch-tab-btn" data-ch="${ch.id}">
            ${escapeHtml(ch.code)} (${count})
          </button>
        `;
      }).join("")}
    </div>

    <div class="card" style="margin-bottom:14px;padding:12px 16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:8px;">
        <div>
          <strong style="font-size:14.5px;">${escapeHtml(chInfo.code)}: ${escapeHtml(chInfo.title)}</strong>
          <p class="line-clamp-2" style="margin:2px 0 0;font-size:12.5px;color:var(--text-secondary);">${escapeHtml(chInfo.description)} (${escapeHtml(chInfo.pages)})</p>
        </div>
        <span style="font-size:12.5px;font-weight:600;color:var(--text-secondary);">Tiến độ: ${doneCount}/${chQuestions.length} (${pct}%)</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>

    <div id="chapter-question-slot"></div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:10px;">
      <button type="button" class="btn-secondary apple-btn-press" id="ch-prev" ${currentIndex === 0 ? "disabled" : ""}>← Câu trước</button>
      <span style="font-size:13px;color:var(--text-secondary);">Câu ${currentIndex + 1} / ${chQuestions.length}</span>
      <button type="button" class="btn-primary apple-btn-press" id="ch-next" ${currentIndex >= chQuestions.length - 1 ? "disabled" : ""}>Câu tiếp theo →</button>
    </div>
  `;

  container.querySelectorAll(".ch-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedChapterId = Number(btn.dataset.ch);
      currentIndex = 0;
      renderChapterStudy(container, questions);
    });
  });

  if (currentQ) {
    const prog = state.progress[currentQ.id];
    const slot = container.querySelector("#chapter-question-slot");
    const qCard = renderQuestionCard(currentQ, {
      indexLabel: `Câu ${currentIndex + 1}/${chQuestions.length}`,
      showExplanation: true,
      selectedKey: prog ? prog.selected : null,
      isSubmitted: Boolean(prog),
      onSelect: (key) => {
        recordAnswer(currentQ.id, key, currentQ.verified_answer, currentQ.verification_status);
        addActivity("chapter", `Học ${chInfo.code} - ${currentQ.id}`);
        renderChapterStudy(container, questions);
      }
    });
    slot.appendChild(qCard);
  }

  container.querySelector("#ch-prev").addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      renderChapterStudy(container, questions);
    }
  });

  container.querySelector("#ch-next").addEventListener("click", () => {
    if (currentIndex < chQuestions.length - 1) {
      currentIndex++;
      renderChapterStudy(container, questions);
    }
  });
}







let session = null; // { questions, index, answers, showExplanation, finished }
let config = {
  chapters: [1, 2, 3, 4, 5],
  count: "20",
  order: "random",
  filter: "all",
  showExplanation: true
};

function renderPractice(container, allQuestions) {
  if (!session) {
    renderSetup(container, allQuestions);
    return;
  }
  if (session.finished) {
    renderSummary(container, allQuestions);
    return;
  }
  renderSession(container, allQuestions);
}

function renderSetup(container, allQuestions) {
  container.innerHTML = `
    <div class="card" style="max-width:720px;margin:0 auto;">
      <h2 style="margin:0 0 6px;font-size:18px;">Luyện tập tự do</h2>
      <p style="margin:0 0 16px;font-size:13px;color:var(--text-secondary);">Tùy chỉnh phạm vi chương, số lượng câu hỏi và chế độ hiển thị lời giải.</p>

      <div style="margin-bottom:14px;">
        <label style="display:block;font-size:13px;font-weight:600;margin-bottom:8px;">Chọn chương:</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${CHAPTERS.map((ch) => {
            const checked = config.chapters.includes(ch.id);
            return `
              <button type="button" class="${checked ? "btn-primary" : "btn-secondary"} apple-btn-press pr-ch-btn" data-ch="${ch.id}">
                ${escapeHtml(ch.code)}
              </button>
            `;
          }).join("")}
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:14px;">
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Số lượng câu:</label>
          <div id="pr-count-slot"></div>
        </div>
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Thứ tự câu hỏi:</label>
          <div id="pr-order-slot"></div>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:16px;">
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Bộ lọc câu hỏi:</label>
          <div id="pr-filter-slot"></div>
        </div>
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Hiển thị giải thích:</label>
          <button type="button" class="btn-secondary apple-btn-press" id="pr-toggle-exp">
            ${config.showExplanation ? "✓ Hiện giải thích sau mỗi câu" : "Ẩn giải thích khi làm"}
          </button>
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn-primary apple-btn-press" id="pr-start">Bắt đầu luyện tập</button>
      </div>
    </div>
  `;

  container.querySelectorAll(".pr-ch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ch = Number(btn.dataset.ch);
      if (config.chapters.includes(ch)) {
        if (config.chapters.length > 1) config.chapters = config.chapters.filter((c) => c !== ch);
      } else {
        config.chapters.push(ch);
      }
      renderSetup(container, allQuestions);
    });
  });

  container.querySelector("#pr-count-slot").appendChild(
    createPopover({
      id: "pr-count-pop",
      value: config.count,
      options: [
        { value: "10", label: "10 câu" },
        { value: "20", label: "20 câu" },
        { value: "40", label: "40 câu" },
        { value: "all", label: "Tất cả câu phù hợp" }
      ],
      onChange: (v) => {
        config.count = v;
        renderSetup(container, allQuestions);
      }
    })
  );

  container.querySelector("#pr-order-slot").appendChild(
    createPopover({
      id: "pr-order-pop",
      value: config.order,
      options: [
        { value: "random", label: "Ngẫu nhiên" },
        { value: "sequential", label: "Theo thứ tự" }
      ],
      onChange: (v) => {
        config.order = v;
        renderSetup(container, allQuestions);
      }
    })
  );

  container.querySelector("#pr-filter-slot").appendChild(
    createPopover({
      id: "pr-filter-pop",
      value: config.filter,
      options: [
        { value: "all", label: "Tất cả câu hỏi" },
        { value: "unattempted", label: "Chưa từng trả lời" },
        { value: "wrong", label: "Câu đã trả lời sai" },
        { value: "bookmarked", label: "Câu đã đánh dấu" }
      ],
      onChange: (v) => {
        config.filter = v;
        renderSetup(container, allQuestions);
      }
    })
  );

  container.querySelector("#pr-toggle-exp").addEventListener("click", () => {
    config.showExplanation = !config.showExplanation;
    renderSetup(container, allQuestions);
  });

  container.querySelector("#pr-start").addEventListener("click", () => {
    let pool = allQuestions.filter((q) => config.chapters.includes(q.chapter));
    if (config.filter === "unattempted") pool = pool.filter((q) => !state.progress[q.id]);
    if (config.filter === "wrong") pool = pool.filter((q) => state.progress[q.id]?.isCorrect === false);
    if (config.filter === "bookmarked") pool = pool.filter((q) => state.bookmarks.includes(q.id));

    if (pool.length === 0) {
      alert("Không có câu hỏi nào phù hợp với bộ lọc hiện tại.");
      return;
    }

    if (config.order === "random") pool = shuffleArray(pool);
    if (config.count !== "all") pool = pool.slice(0, Number(config.count));

    session = {
      questions: pool,
      index: 0,
      answers: {},
      showExplanation: config.showExplanation,
      finished: false
    };
    addActivity("practice", `Bắt đầu luyện tập (${pool.length} câu)`);
    renderPractice(container, allQuestions);
  });
}

function renderSession(container, allQuestions) {
  const q = session.questions[session.index];
  const selected = session.answers[q.id] || null;

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:10px;flex-wrap:wrap;">
      <span style="font-size:13.5px;font-weight:600;">Luyện tập • Câu ${session.index + 1}/${session.questions.length}</span>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn-secondary apple-btn-press" id="pr-finish">Kết thúc</button>
      </div>
    </div>
    <div id="pr-q-slot"></div>
    <div style="display:flex;justify-content:space-between;margin-top:14px;">
      <button type="button" class="btn-secondary apple-btn-press" id="pr-prev" ${session.index === 0 ? "disabled" : ""}>← Câu trước</button>
      <button type="button" class="btn-primary apple-btn-press" id="pr-next">
        ${session.index >= session.questions.length - 1 ? "Xem kết quả" : "Câu tiếp theo →"}
      </button>
    </div>
  `;

  container.querySelector("#pr-q-slot").appendChild(
    renderQuestionCard(q, {
      indexLabel: `Câu ${session.index + 1}/${session.questions.length}`,
      showExplanation: session.showExplanation,
      selectedKey: selected,
      isSubmitted: selected !== null && session.showExplanation,
      onSelect: (key) => {
        session.answers[q.id] = key;
        recordAnswer(q.id, key, q.verified_answer, q.verification_status);
        renderSession(container, allQuestions);
      }
    })
  );

  container.querySelector("#pr-prev").addEventListener("click", () => {
    if (session.index > 0) {
      session.index--;
      renderSession(container, allQuestions);
    }
  });

  container.querySelector("#pr-next").addEventListener("click", () => {
    if (session.index < session.questions.length - 1) {
      session.index++;
      renderSession(container, allQuestions);
    } else {
      session.finished = true;
      renderPractice(container, allQuestions);
    }
  });

  container.querySelector("#pr-finish").addEventListener("click", () => {
    session.finished = true;
    renderPractice(container, allQuestions);
  });
}

function renderSummary(container, allQuestions) {
  const qs = session.questions;
  const scorable = qs.filter((q) => q.verification_status !== "Chưa xác minh" && q.verified_answer);
  const correct = scorable.filter((q) => session.answers[q.id] === q.verified_answer).length;
  const wrongList = scorable.filter((q) => session.answers[q.id] && session.answers[q.id] !== q.verified_answer);

  container.innerHTML = `
    <div class="card" style="max-width:760px;margin:0 auto;">
      <h2 style="margin:0 0 6px;font-size:19px;">Kết quả luyện tập</h2>
      <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-secondary);">
        Đúng <strong>${correct}/${scorable.length}</strong> câu đã xác minh
        ${scorable.length < qs.length ? `(loại trừ ${qs.length - scorable.length} câu chưa xác minh khỏi mẫu số)` : ""}.
      </p>
      <div style="display:flex;gap:8px;margin-bottom:16px;">
        <button type="button" class="btn-primary apple-btn-press" id="pr-new">Luyện tập mới</button>
      </div>
      ${wrongList.length > 0 ? `
        <h3 style="font-size:15px;margin:12px 0 8px;">Các câu cần ôn lại (${wrongList.length})</h3>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${wrongList.map((q) => `
            <div style="padding:12px;border-radius:12px;background:var(--bg-surface-secondary);font-size:13px;">
              <p style="margin:0 0 4px;font-weight:600;">${escapeHtml(q.question)}</p>
              <p style="margin:0;color:var(--danger);">Bạn chọn: ${session.answers[q.id]} • Đáp án đúng: <strong style="color:var(--success);">${q.verified_answer}</strong></p>
              <p style="margin:4px 0 0;color:var(--text-secondary);">${escapeHtml(q.explanation)}</p>
            </div>
          `).join("")}
        </div>
      ` : `<p style="color:var(--success);font-size:13.5px;font-weight:600;">Tuyệt vời! Bạn không sai câu nào trong phiên luyện tập này.</p>`}
    </div>
  `;

  container.querySelector("#pr-new").addEventListener("click", () => {
    session = null;
    renderPractice(container, allQuestions);
  });
}






let timerId = null;
let examConfig = {
  chapter: "all",
  count: "30",
  minutes: "30"
};
let lastResult = null;

function stopExamTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
}

function renderMockExam(container, allQuestions) {
  if (lastResult) {
    renderExamResult(container, allQuestions);
    return;
  }
  if (state.activeExam) {
    renderActiveExam(container, allQuestions);
    return;
  }
  renderExamSetup(container, allQuestions);
}

function renderExamSetup(container, allQuestions) {
  stopExamTimer();
  container.innerHTML = `
    <div class="card" style="max-width:680px;margin:0 auto;">
      <h2 style="margin:0 0 6px;font-size:18px;">Thi thử trắc nghiệm</h2>
      <p style="margin:0 0 16px;font-size:13px;color:var(--text-secondary);">
        Giao diện thi thử nghiêm túc với đồng hồ đếm ngược, tự động nộp bài khi hết giờ. Chỉ tính điểm trên các câu đã được xác minh đáp án.
      </p>

      <div class="grid-3" style="margin-bottom:16px;">
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Phạm vi:</label>
          <div id="ex-ch-slot"></div>
        </div>
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Số lượng câu:</label>
          <div id="ex-cnt-slot"></div>
        </div>
        <div>
          <label style="display:block;font-size:13px;font-weight:600;margin-bottom:6px;">Thời gian:</label>
          <div id="ex-time-slot"></div>
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn-primary apple-btn-press" id="ex-start">Bắt đầu làm bài</button>
      </div>
    </div>
  `;

  container.querySelector("#ex-ch-slot").appendChild(
    createPopover({
      id: "ex-ch-pop",
      value: examConfig.chapter,
      options: [
        { value: "all", label: "Toàn bộ ngân hàng" },
        ...CHAPTERS.map((c) => ({ value: String(c.id), label: `${c.code}` }))
      ],
      onChange: (v) => {
        examConfig.chapter = v;
        renderExamSetup(container, allQuestions);
      }
    })
  );

  container.querySelector("#ex-cnt-slot").appendChild(
    createPopover({
      id: "ex-cnt-pop",
      value: examConfig.count,
      options: [
        { value: "15", label: "15 câu" },
        { value: "30", label: "30 câu" },
        { value: "50", label: "50 câu" },
        { value: "all", label: "Tất cả" }
      ],
      onChange: (v) => {
        examConfig.count = v;
        renderExamSetup(container, allQuestions);
      }
    })
  );

  container.querySelector("#ex-time-slot").appendChild(
    createPopover({
      id: "ex-time-pop",
      value: examConfig.minutes,
      options: [
        { value: "10", label: "10 phút" },
        { value: "20", label: "20 phút" },
        { value: "30", label: "30 phút" },
        { value: "45", label: "45 phút" }
      ],
      onChange: (v) => {
        examConfig.minutes = v;
        renderExamSetup(container, allQuestions);
      }
    })
  );

  container.querySelector("#ex-start").addEventListener("click", () => {
    let pool = examConfig.chapter === "all"
      ? [...allQuestions]
      : allQuestions.filter((q) => q.chapter === Number(examConfig.chapter));
    pool = shuffleArray(pool);
    if (examConfig.count !== "all") pool = pool.slice(0, Number(examConfig.count));

    const totalSec = Number(examConfig.minutes) * 60;
    state.activeExam = {
      questionIds: pool.map((q) => q.id),
      answers: {},
      flagged: [],
      currentIndex: 0,
      remainingSec: totalSec,
      totalSec,
      chapterFilter: examConfig.chapter,
      startedAt: new Date().toISOString()
    };
    saveState();
    renderActiveExam(container, allQuestions);
  });
}

function submitExam(container, allQuestions) {
  stopExamTimer();
  const ex = state.activeExam;
  if (!ex) return;

  const qs = ex.questionIds.map((id) => allQuestions.find((q) => q.id === id)).filter(Boolean);
  const scorable = qs.filter((q) => q.verification_status !== "Chưa xác minh" && q.verified_answer);

  let correct = 0;
  let wrong = 0;
  let blank = 0;

  qs.forEach((q) => {
    const ans = ex.answers[q.id];
    if (!ans) {
      blank++;
      return;
    }
    recordAnswer(q.id, ans, q.verified_answer, q.verification_status);
    if (q.verification_status !== "Chưa xác minh" && q.verified_answer) {
      if (ans === q.verified_answer) correct++;
      else wrong++;
    }
  });

  const scoredTotal = scorable.length;
  const score10 = scoredTotal > 0 ? (correct / scoredTotal) * 10 : 0;
  const durationSec = ex.totalSec - ex.remainingSec;

  const result = {
    id: "EX_" + Date.now(),
    date: new Date().toISOString(),
    total: qs.length,
    scoredTotal,
    correct,
    wrong,
    blank,
    score10,
    durationSec,
    chapterFilter: ex.chapterFilter,
    questions: qs,
    answers: { ...ex.answers }
  };

  saveExamResult({
    id: result.id,
    date: result.date,
    total: result.total,
    scoredTotal: result.scoredTotal,
    correct: result.correct,
    wrong: result.wrong,
    blank: result.blank,
    score10: result.score10,
    durationSec: result.durationSec,
    chapterFilter: result.chapterFilter
  });

  lastResult = result;
  renderExamResult(container, allQuestions);
}

function renderActiveExam(container, allQuestions) {
  const ex = state.activeExam;
  const qs = ex.questionIds.map((id) => allQuestions.find((q) => q.id === id)).filter(Boolean);
  const q = qs[ex.currentIndex];
  const selected = ex.answers[q.id] || null;
  const isFlagged = ex.flagged.includes(q.id);

  stopExamTimer();
  timerId = setInterval(() => {
    if (!state.activeExam) {
      stopExamTimer();
      return;
    }
    state.activeExam.remainingSec--;
    const clockEl = container.querySelector("#ex-clock");
    if (clockEl) clockEl.textContent = formatTime(state.activeExam.remainingSec);
    if (state.activeExam.remainingSec % 5 === 0) saveState();
    if (state.activeExam.remainingSec <= 0) {
      submitExam(container, allQuestions);
    }
  }, 1000);

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:10px;flex-wrap:wrap;">
      <div style="display:flex;align-items:center;gap:10px;">
        <span class="badge badge-neutral" style="font-size:13px;padding:5px 10px;">⏱ <strong id="ex-clock">${formatTime(ex.remainingSec)}</strong></span>
        <span style="font-size:13.5px;font-weight:600;">Câu ${ex.currentIndex + 1}/${qs.length}</span>
      </div>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn-secondary apple-btn-press" id="ex-flag">${isFlagged ? "★ Bỏ đánh dấu" : "☆ Đánh dấu"}</button>
        <button type="button" class="btn-primary apple-btn-press" id="ex-submit">Nộp bài</button>
      </div>
    </div>

    <div class="exam-layout">
      <div>
        <div class="question-card">
          <div class="question-meta">
            <span class="badge badge-neutral">Chương ${q.chapter} • ${escapeHtml(q.topic)}</span>
            ${getStatusBadge(q.verification_status)}
          </div>
          <p class="question-text">${escapeHtml(q.question)}</p>
          <div class="options-list">
            ${Object.entries(q.options).map(([key, text]) => `
              <button type="button" class="option-btn apple-btn-press ${selected === key ? "selected" : ""}" data-key="${key}">
                <span class="option-key">${key}</span>
                <span>${escapeHtml(text)}</span>
              </button>
            `).join("")}
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;margin-top:14px;">
          <button type="button" class="btn-secondary apple-btn-press" id="ex-prev" ${ex.currentIndex === 0 ? "disabled" : ""}>← Câu trước</button>
          <button type="button" class="btn-secondary apple-btn-press" id="ex-next" ${ex.currentIndex >= qs.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
        </div>
      </div>

      <div class="card">
        <h4 style="margin:0 0 10px;font-size:13.5px;">Bảng câu hỏi</h4>
        <div class="palette-grid">
          ${qs.map((item, idx) => {
            const cls = [
              "palette-btn",
              idx === ex.currentIndex ? "current" : "",
              ex.answers[item.id] ? "answered" : "",
              ex.flagged.includes(item.id) ? "flagged" : ""
            ].filter(Boolean).join(" ");
            return `<button type="button" class="${cls}" data-idx="${idx}">${idx + 1}</button>`;
          }).join("")}
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      ex.answers[q.id] = btn.dataset.key;
      saveState();
      renderActiveExam(container, allQuestions);
    });
  });

  container.querySelector("#ex-flag").addEventListener("click", () => {
    const i = ex.flagged.indexOf(q.id);
    if (i >= 0) ex.flagged.splice(i, 1);
    else ex.flagged.push(q.id);
    saveState();
    renderActiveExam(container, allQuestions);
  });

  container.querySelector("#ex-prev").addEventListener("click", () => {
    if (ex.currentIndex > 0) {
      ex.currentIndex--;
      saveState();
      renderActiveExam(container, allQuestions);
    }
  });

  container.querySelector("#ex-next").addEventListener("click", () => {
    if (ex.currentIndex < qs.length - 1) {
      ex.currentIndex++;
      saveState();
      renderActiveExam(container, allQuestions);
    }
  });

  container.querySelectorAll(".palette-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      ex.currentIndex = Number(btn.dataset.idx);
      saveState();
      renderActiveExam(container, allQuestions);
    });
  });

  container.querySelector("#ex-submit").addEventListener("click", () => {
    const answeredCount = Object.keys(ex.answers).length;
    if (confirm(`Bạn đã làm ${answeredCount}/${qs.length} câu. Xác nhận nộp bài?`)) {
      submitExam(container, allQuestions);
    }
  });
}

function renderExamResult(container, allQuestions) {
  const r = lastResult;
  const pct = r.scoredTotal > 0 ? Math.round((r.correct / r.scoredTotal) * 100) : 0;

  container.innerHTML = `
    <div class="card" style="margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h2 style="margin:0 0 4px;font-size:20px;">Kết quả bài thi: ${r.score10.toFixed(1)} / 10 điểm</h2>
          <p style="margin:0;font-size:13px;color:var(--text-secondary);">
            Đúng ${r.correct}/${r.scoredTotal} câu tính điểm (${pct}%) • Sai: ${r.wrong} • Bỏ trống: ${r.blank} • Thời gian: ${formatTime(r.durationSec)}
          </p>
        </div>
        <button type="button" class="btn-primary apple-btn-press" id="ex-new">Làm đề thi mới</button>
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:10px;">
      ${r.questions.map((q, idx) => {
        const userAns = r.answers[q.id];
        const isUnverified = q.verification_status === "Chưa xác minh" || !q.verified_answer;
        const isCorrect = !isUnverified && userAns === q.verified_answer;
        return `
          <div class="card" style="padding:14px 16px;">
            <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
              <strong>Câu ${idx + 1} (Chương ${q.chapter})</strong>
              ${isUnverified ? `<span class="badge badge-unverified">Không tính điểm</span>` : isCorrect ? `<span class="badge badge-verified">Đúng</span>` : `<span class="badge badge-neutral" style="color:var(--danger);">Sai</span>`}
            </div>
            <p style="margin:0 0 6px;font-size:14px;font-weight:600;">${escapeHtml(q.question)}</p>
            <p style="margin:0 0 4px;font-size:13px;">
              Bạn chọn: <strong>${userAns || "Bỏ trống"}</strong> •
              Đáp án đúng: <strong style="color:var(--success);">${isUnverified ? "Chưa xác minh" : q.verified_answer}</strong>
            </p>
            <p style="margin:0;font-size:12.5px;color:var(--text-secondary);">${escapeHtml(q.explanation)} (${escapeHtml(q.reference)})</p>
          </div>
        `;
      }).join("")}
    </div>
  `;

  container.querySelector("#ex-new").addEventListener("click", () => {
    lastResult = null;
    renderMockExam(container, allQuestions);
  });
}







let waChapterFilter = "all";
let retryQueue = null;
let retryIndex = 0;

function renderWrongAnswers(container, allQuestions) {
  if (retryQueue) {
    const q = retryQueue[retryIndex];
    const prog = state.progress[q.id];
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <strong>Ôn tập câu sai • Câu ${retryIndex + 1}/${retryQueue.length}</strong>
        <button type="button" class="btn-secondary apple-btn-press" id="wa-exit-retry">Quay lại danh sách</button>
      </div>
      <div id="wa-retry-slot"></div>
      <div style="display:flex;justify-content:space-between;margin-top:14px;">
        <button type="button" class="btn-secondary apple-btn-press" id="wa-prev" ${retryIndex === 0 ? "disabled" : ""}>← Câu trước</button>
        <button type="button" class="btn-primary apple-btn-press" id="wa-next" ${retryIndex >= retryQueue.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
      </div>
    `;
    container.querySelector("#wa-retry-slot").appendChild(
      renderQuestionCard(q, {
        indexLabel: `Sai ${prog?.wrongCount || 1} lần`,
        showExplanation: true,
        selectedKey: null,
        isSubmitted: false,
        onSelect: (key) => {
          recordAnswer(q.id, key, q.verified_answer, q.verification_status);
          const cardSlot = container.querySelector("#wa-retry-slot");
          cardSlot.innerHTML = "";
          cardSlot.appendChild(
            renderQuestionCard(q, {
              indexLabel: `Sai ${state.progress[q.id]?.wrongCount || 1} lần`,
              showExplanation: true,
              selectedKey: key,
              isSubmitted: true
            })
          );
        }
      })
    );
    container.querySelector("#wa-exit-retry").addEventListener("click", () => {
      retryQueue = null;
      renderWrongAnswers(container, allQuestions);
    });
    container.querySelector("#wa-prev").addEventListener("click", () => {
      if (retryIndex > 0) {
        retryIndex--;
        renderWrongAnswers(container, allQuestions);
      }
    });
    container.querySelector("#wa-next").addEventListener("click", () => {
      if (retryIndex < retryQueue.length - 1) {
        retryIndex++;
        renderWrongAnswers(container, allQuestions);
      }
    });
    return;
  }

  let wrongList = allQuestions.filter((q) => {
    const p = state.progress[q.id];
    return p && p.wrongCount > 0;
  });
  if (waChapterFilter !== "all") {
    wrongList = wrongList.filter((q) => q.chapter === Number(waChapterFilter));
  }

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:10px;flex-wrap:wrap;">
      <div id="wa-filter-slot"></div>
      <button type="button" class="btn-primary apple-btn-press" id="wa-retry-all" ${wrongList.length === 0 ? "disabled" : ""}>
        Làm lại ${wrongList.length} câu sai
      </button>
    </div>

    ${wrongList.length === 0
      ? `<div class="card"><p style="margin:0;font-size:13.5px;color:var(--text-secondary);">Chưa có câu trả lời sai nào trong phạm vi đã chọn.</p></div>`
      : `<div style="display:flex;flex-direction:column;gap:10px;">
          ${wrongList.map((q) => {
            const p = state.progress[q.id];
            return `
              <div class="card" style="padding:14px 16px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
                  <div style="display:flex;gap:6px;align-items:center;">
                    <span class="badge badge-neutral">Chương ${q.chapter}</span>
                    <span class="badge badge-neutral" style="color:var(--danger);">Sai ${p.wrongCount} lần</span>
                    ${p.mastered ? `<span class="badge badge-verified">✓ Đã nắm vững</span>` : ""}
                  </div>
                  <button type="button" class="btn-secondary apple-btn-press wa-master-btn" data-id="${q.id}">
                    ${p.mastered ? "Bỏ đánh dấu nắm vững" : "Đánh dấu đã nắm vững"}
                  </button>
                </div>
                <p style="margin:0 0 6px;font-size:14px;font-weight:600;">${escapeHtml(q.question)}</p>
                <p style="margin:0;font-size:13px;color:var(--text-secondary);">Đáp án đúng: <strong style="color:var(--success);">${q.verified_answer || "Chưa xác minh"}</strong> — ${escapeHtml(q.explanation)}</p>
              </div>
            `;
          }).join("")}
        </div>`
    }
  `;

  container.querySelector("#wa-filter-slot").appendChild(
    createPopover({
      id: "wa-ch-pop",
      value: waChapterFilter,
      options: [
        { value: "all", label: "Tất cả các chương" },
        ...CHAPTERS.map((c) => ({ value: String(c.id), label: c.code }))
      ],
      onChange: (v) => {
        waChapterFilter = v;
        renderWrongAnswers(container, allQuestions);
      }
    })
  );

  container.querySelector("#wa-retry-all").addEventListener("click", () => {
    if (wrongList.length > 0) {
      retryQueue = wrongList;
      retryIndex = 0;
      renderWrongAnswers(container, allQuestions);
    }
  });

  container.querySelectorAll(".wa-master-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleMastered(btn.dataset.id);
      renderWrongAnswers(container, allQuestions);
    });
  });
}






let bmChapterFilter = "all";

function renderBookmarks(container, allQuestions) {
  let list = allQuestions.filter((q) => state.bookmarks.includes(q.id));
  if (bmChapterFilter !== "all") {
    list = list.filter((q) => q.chapter === Number(bmChapterFilter));
  }

  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:10px;flex-wrap:wrap;">
      <div id="bm-filter-slot"></div>
      <span style="font-size:13px;color:var(--text-secondary);">Tổng cộng: <strong>${list.length}</strong> câu đã đánh dấu</span>
    </div>

    ${list.length === 0
      ? `<div class="card"><p style="margin:0;font-size:13.5px;color:var(--text-secondary);">Chưa có câu hỏi nào được đánh dấu.</p></div>`
      : `<div style="display:flex;flex-direction:column;gap:10px;">
          ${list.map((q) => `
            <div class="card" style="padding:14px 16px;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
                <div style="display:flex;gap:6px;align-items:center;">
                  <span class="badge badge-neutral">Chương ${q.chapter} • ${escapeHtml(q.topic)}</span>
                  ${getStatusBadge(q.verification_status)}
                </div>
                <button type="button" class="btn-secondary apple-btn-press bm-remove-btn" data-id="${q.id}">Xóa đánh dấu</button>
              </div>
              <p style="margin:0 0 6px;font-size:14px;font-weight:600;">${escapeHtml(q.question)}</p>
              <p style="margin:0;font-size:13px;color:var(--text-secondary);">
                Đáp án: <strong style="color:var(--success);">${q.verified_answer ? `${q.verified_answer}. ${escapeHtml(q.options[q.verified_answer])}` : "Chưa xác minh"}</strong>
              </p>
            </div>
          `).join("")}
        </div>`
    }
  `;

  container.querySelector("#bm-filter-slot").appendChild(
    createPopover({
      id: "bm-ch-pop",
      value: bmChapterFilter,
      options: [
        { value: "all", label: "Tất cả các chương" },
        ...CHAPTERS.map((c) => ({ value: String(c.id), label: c.code }))
      ],
      onChange: (v) => {
        bmChapterFilter = v;
        renderBookmarks(container, allQuestions);
      }
    })
  );

  container.querySelectorAll(".bm-remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleBookmark(btn.dataset.id);
      renderBookmarks(container, allQuestions);
    });
  });
}






let query = "";
let srChapterFilter = "all";
let statusFilter = "all";

function renderSearch(container, allQuestions) {
  const qLower = query.trim().toLowerCase();
  const filtered = allQuestions.filter((q) => {
    if (srChapterFilter !== "all" && q.chapter !== Number(srChapterFilter)) return false;
    if (statusFilter === "verified" && q.verification_status !== "Đã xác minh") return false;
    if (statusFilter === "adjusted" && q.verification_status !== "Đã điều chỉnh") return false;
    if (statusFilter === "unverified" && q.verification_status !== "Chưa xác minh") return false;
    if (statusFilter === "learned" && !state.progress[q.id]) return false;
    if (statusFilter === "unlearned" && state.progress[q.id]) return false;
    if (qLower) {
      const hay = `${q.question} ${q.topic} ${Object.values(q.options).join(" ")} ${q.explanation}`.toLowerCase();
      if (!hay.includes(qLower)) return false;
    }
    return true;
  });

  container.innerHTML = `
    <div class="card" style="margin-bottom:14px;">
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
        <input type="search" id="sr-input" class="input-field" style="flex:1;min-width:220px;" placeholder="Tìm kiếm nội dung câu hỏi, từ khóa, chủ đề..." value="${escapeHtml(query)}" />
        <div id="sr-ch-slot"></div>
        <div id="sr-st-slot"></div>
      </div>
      <p style="margin:8px 0 0;font-size:12.5px;color:var(--text-secondary);">Tìm thấy <strong>${filtered.length}</strong> / ${allQuestions.length} câu hỏi</p>
    </div>

    <div style="display:flex;flex-direction:column;gap:10px;">
      ${filtered.map((q) => `
        <div class="card" style="padding:14px 16px;">
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">
            <span class="badge badge-neutral">${escapeHtml(q.id)} • Chương ${q.chapter} • ${escapeHtml(q.topic)}</span>
            ${getStatusBadge(q.verification_status)}
          </div>
          <p style="margin:0 0 6px;font-size:14px;font-weight:600;">${escapeHtml(q.question)}</p>
          <p style="margin:0 0 4px;font-size:13px;">
            Đáp án: <strong style="color:var(--success);">${q.verified_answer ? `${q.verified_answer}. ${escapeHtml(q.options[q.verified_answer])}` : "Chưa xác minh"}</strong>
          </p>
          <p style="margin:0;font-size:12.5px;color:var(--text-secondary);">${escapeHtml(q.explanation)} (${escapeHtml(q.reference)})</p>
        </div>
      `).join("")}
    </div>
  `;

  const input = container.querySelector("#sr-input");
  input.addEventListener("input", (e) => {
    query = e.target.value;
    renderSearch(container, allQuestions);
    const nextInput = container.querySelector("#sr-input");
    nextInput.focus();
    nextInput.setSelectionRange(query.length, query.length);
  });

  container.querySelector("#sr-ch-slot").appendChild(
    createPopover({
      id: "sr-ch-pop",
      value: srChapterFilter,
      options: [
        { value: "all", label: "Tất cả chương" },
        ...CHAPTERS.map((c) => ({ value: String(c.id), label: c.code }))
      ],
      onChange: (v) => {
        srChapterFilter = v;
        renderSearch(container, allQuestions);
      }
    })
  );

  container.querySelector("#sr-st-slot").appendChild(
    createPopover({
      id: "sr-st-pop",
      value: statusFilter,
      options: [
        { value: "all", label: "Mọi trạng thái" },
        { value: "verified", label: "Đã xác minh" },
        { value: "adjusted", label: "Đã điều chỉnh" },
        { value: "unverified", label: "Chưa xác minh" },
        { value: "learned", label: "Đã học" },
        { value: "unlearned", label: "Chưa học" }
      ],
      onChange: (v) => {
        statusFilter = v;
        renderSearch(container, allQuestions);
      }
    })
  );
}





function renderStats(container, allQuestions) {
  const attemptedIds = Object.keys(state.progress);
  const totalAttempted = attemptedIds.length;
  const correct = attemptedIds.filter((id) => state.progress[id].isCorrect === true).length;
  const wrong = attemptedIds.filter((id) => state.progress[id].isCorrect === false).length;
  const accuracy = totalAttempted > 0 ? Math.round((correct / totalAttempted) * 100) : 0;

  container.innerHTML = `
    <div class="stats-grid" style="margin-top:0;">
      <div class="stat-card">
        <p class="stat-label">Tổng câu đã làm</p>
        <p class="stat-value">${totalAttempted} / ${allQuestions.length}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Tỷ lệ trả lời đúng</p>
        <p class="stat-value" style="color:var(--success);">${accuracy}%</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Số câu sai</p>
        <p class="stat-value" style="color:var(--danger);">${wrong}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Số lần thi thử</p>
        <p class="stat-value">${state.examHistory.length}</p>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 style="margin:0 0 12px;font-size:15px;">Kết quả theo từng chương</h3>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${CHAPTERS.map((ch) => {
            const qs = allQuestions.filter((q) => q.chapter === ch.id);
            const done = qs.filter((q) => state.progress[q.id]);
            const ok = done.filter((q) => state.progress[q.id].isCorrect === true).length;
            const rate = done.length ? Math.round((ok / done.length) * 100) : 0;
            return `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;">
                  <strong>${escapeHtml(ch.code)}: ${escapeHtml(ch.shortTitle)}</strong>
                  <span>${ok}/${done.length} đúng (${rate}%)</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${rate}%"></div></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 12px;font-size:15px;">Lịch sử các lần thi thử</h3>
        ${state.examHistory.length === 0
          ? `<p style="font-size:13px;color:var(--text-secondary);margin:0;">Chưa có lịch sử thi thử.</p>`
          : `<div style="display:flex;flex-direction:column;gap:8px;">
              ${state.examHistory.map((ex) => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:10px;background:var(--bg-surface-secondary);font-size:13px;">
                  <div>
                    <strong>${ex.score10.toFixed(1)}/10 điểm</strong>
                    <div style="font-size:11.5px;color:var(--text-secondary);">Đúng ${ex.correct}/${ex.scoredTotal} • ${formatTime(ex.durationSec)}</div>
                  </div>
                  <span style="font-size:11.5px;color:var(--text-secondary);">${new Date(ex.date).toLocaleDateString("vi-VN")}</span>
                </div>
              `).join("")}
            </div>`
        }
      </div>
    </div>
  `;
}













const ALL_QUESTIONS = getEnrichedQuestions();

const NAV_ITEMS = [
  { id: "dashboard", label: "Tổng quan", icon: Icons.home },
  { id: "chapters", label: "Học theo chương", icon: Icons.book },
  { id: "practice", label: "Luyện tập", icon: Icons.zap },
  { id: "exam", label: "Thi thử", icon: Icons.clock },
  { id: "wrong", label: "Câu sai", icon: Icons.alert },
  { id: "bookmarks", label: "Đã đánh dấu", icon: Icons.bookmark },
  { id: "search", label: "Tìm kiếm", icon: Icons.search },
  { id: "stats", label: "Thống kê", icon: Icons.chart }
];

let currentRoute = "dashboard";
let mobileMenuOpen = false;

function applyThemeAndFocus() {
  document.documentElement.classList.toggle("dark", state.theme === "dark");
  const shell = document.getElementById("app");
  shell.classList.toggle("focus-mode", state.focusMode);
  document.getElementById("focus-restore-btn").hidden = !state.focusMode;
}

function renderSidebar() {
  const sidebar = document.getElementById("sidebar");
  const wrongCount = Object.values(state.progress).filter((p) => p.wrongCount > 0).length;
  const bmCount = state.bookmarks.length;

  sidebar.classList.toggle("open", mobileMenuOpen);
  document.getElementById("sidebar-backdrop").hidden = !mobileMenuOpen;

  sidebar.innerHTML = `
    <div class="brand">
      <h1 class="brand-title">Quản Trị Trang Trại</h1>
      <p class="brand-sub">Giáo trình ĐH Nông Lâm (2020)</p>
    </div>
    <nav class="nav-list">
      ${NAV_ITEMS.map((item) => {
        let badge = "";
        if (item.id === "wrong" && wrongCount > 0) badge = `<span class="nav-badge">${wrongCount}</span>`;
        if (item.id === "bookmarks" && bmCount > 0) badge = `<span class="nav-badge">${bmCount}</span>`;
        return `
          <button type="button" class="nav-item ${currentRoute === item.id ? "active" : ""}" data-route="${item.id}">
            ${item.icon}
            <span>${item.label}</span>
            ${badge}
          </button>
        `;
      }).join("")}
    </nav>
  `;

  sidebar.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      mobileMenuOpen = false;
      navigate(btn.dataset.route);
    });
  });
}

function renderHeader() {
  const header = document.getElementById("app-header");
  const activeNav = NAV_ITEMS.find((n) => n.id === currentRoute) || NAV_ITEMS[0];

  header.innerHTML = `
    <div class="header-left">
      <button type="button" class="btn-secondary mobile-menu-btn apple-btn-press" id="mobile-menu-toggle" aria-label="Mở menu">
        ${Icons.menu}
      </button>
      <h2 class="header-title">${activeNav.label}</h2>
    </div>
    <div class="header-actions">
      <button type="button" class="btn-secondary apple-btn-press" id="focus-toggle-btn" title="Chế độ tập trung (ẩn thanh điều hướng)">
        ${Icons.focus}
        <span>Tập trung</span>
      </button>
      <button type="button" class="btn-secondary apple-btn-press" id="theme-toggle-btn" title="Đổi giao diện Sáng / Tối">
        ${state.theme === "dark" ? Icons.sun : Icons.moon}
        <span>${state.theme === "dark" ? "Sáng" : "Tối"}</span>
      </button>
    </div>
  `;

  header.querySelector("#mobile-menu-toggle").addEventListener("click", () => {
    mobileMenuOpen = !mobileMenuOpen;
    renderSidebar();
  });

  header.querySelector("#focus-toggle-btn").addEventListener("click", () => {
    state.focusMode = !state.focusMode;
    saveState();
    applyThemeAndFocus();
  });

  header.querySelector("#theme-toggle-btn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyThemeAndFocus();
    renderHeader();
  });
}

function navigate(route) {
  if (currentRoute === "exam" && route !== "exam") {
    stopExamTimer();
  }
  currentRoute = route;
  renderSidebar();
  renderHeader();

  const main = document.getElementById("main-content");
  main.innerHTML = "";

  switch (route) {
    case "dashboard":
      renderDashboard(main, ALL_QUESTIONS, navigate);
      break;
    case "chapters":
      renderChapterStudy(main, ALL_QUESTIONS);
      break;
    case "practice":
      renderPractice(main, ALL_QUESTIONS);
      break;
    case "exam":
      renderMockExam(main, ALL_QUESTIONS);
      break;
    case "wrong":
      renderWrongAnswers(main, ALL_QUESTIONS);
      break;
    case "bookmarks":
      renderBookmarks(main, ALL_QUESTIONS);
      break;
    case "search":
      renderSearch(main, ALL_QUESTIONS);
      break;
    case "stats":
      renderStats(main, ALL_QUESTIONS);
      break;
    default:
      renderDashboard(main, ALL_QUESTIONS, navigate);
  }
}

document.getElementById("sidebar-backdrop").addEventListener("click", () => {
  mobileMenuOpen = false;
  renderSidebar();
});

document.getElementById("focus-restore-btn").addEventListener("click", () => {
  state.focusMode = false;
  saveState();
  applyThemeAndFocus();
});

applyThemeAndFocus();
navigate("dashboard");

})();