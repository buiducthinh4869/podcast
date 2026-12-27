// Danh sách tập. Thêm tập mới: chép file mp3 vào audio/, rồi thêm một mục vào cuối danh sách này.
// chuong: [giây bắt đầu, tên phần]. bytes: dung lượng file mp3.
const TAP = [
{
  id: '01', hinh: 'cay', ten: 'Trồng cây cho người chưa ra đời', file: 'audio/01-trong-cay.mp3?v=2', giay: 1361, bytes: 16332499,
  cauhoi: 'Nếu tất cả rồi thành cát bụi, vì sao ta vẫn hy sinh cho người mình sẽ không bao giờ gặp?',
  tomtat: [
    'Tập này đi từ câu nói hay bị hiểu lầm của Keynes, rằng về dài hạn tất cả chúng ta đều chết, đến bài toán tiết kiệm mà Frank Ramsey viết năm 25 tuổi. Cả hai cùng hỏi một điều: ta nợ gì những thế hệ sau?',
    'Câu trả lời xoay quanh tỷ lệ chiết khấu. Với thiệt hại một triệu đồng sau 100 năm, mức 4% nói hôm nay chỉ nên bỏ ra khoảng 20 nghìn để ngăn, còn mức 1,4% nói khoảng 250 nghìn. Đó là một phần lớn của bất đồng giữa Stern và Nordhaus về khí hậu.',
    'Phần sau nói về sự không chắc chắn (Weitzman), về việc người đời sau cho cuộc sống hôm nay một ý nghĩa (Scheffler), và về lời hứa ngầm giữa các thế hệ (Samuelson, Diamond).'],
  ynho: ['Giảm giá tương lai vì thiếu kiên nhẫn khác với giảm giá vì con cháu sẽ giàu hơn.', 'Khi không chắc về tỷ lệ chiết khấu, tương lai rất xa nên được tính với mức gần thấp nhất.', 'Tiết kiệm quá nhiều cũng có thể làm mọi thế hệ thiệt đi.'],
  chuong: [[0,'Mở đầu'],[61,'Câu nói bị hiểu lầm'],[220,'Chàng trai hai mươi lăm tuổi'],[458,'Con số nhỏ có sức nặng lớn'],[603,'Hai người đàn ông và một hành tinh'],[807,'Khi ta không biết'],[913,'Thứ người đời sau cho ta'],[1037,'Lời hứa giữa các thế hệ'],[1196,'Dòng sông và cái cây']]
},
{
  id: '02', hinh: 'nha', ten: 'Vì sao có nước giàu, nước nghèo', file: 'audio/02-nuoc-giau-nuoc-ngheo.mp3?v=2', giay: 1748, bytes: 20976861,
  cauhoi: 'Điều gì khiến một xã hội khá lên, không phải trong một năm, mà trong cả trăm năm?',
  tomtat: [
    'Bắt đầu từ xưởng đinh ghim của Adam Smith và chiếc bẫy Malthus, tập này đi tìm nguồn gốc của tăng trưởng dài hạn. Solow cho thấy riêng máy móc không đủ. Romer chỉ ra rằng ý tưởng không vơi đi khi được chia sẻ. Mokyr, Aghion và Howitt giải thích vì sao tăng trưởng có thể không dừng lại, và ai phải trả giá cho cái mới.',
    'Nửa sau hỏi vì sao có nơi bị bỏ lại. Acemoglu, Johnson và Robinson trả lời bằng thể chế, còn Albouy và những người khác nghi ngờ bằng chứng ấy.',
    'Rồi câu chuyện trở về Việt Nam: đường ranh cũ giữa Đại Việt và Khmer, khoán hộ và Đổi mới, trước khi kết bằng câu hỏi liệu ý tưởng có đang cạn dần.'],
  ynho: ['Chênh một phần trăm tăng trưởng mỗi năm, sau 100 năm, là khoảng cách rất lớn.', 'Bằng chứng ủng hộ vai trò của thể chế, nhưng không cho phép nói thể chế là tất cả.', 'Ở Việt Nam, thói quen làm việc chung của làng xã còn để lại dấu vết sau nhiều thế kỷ.'],
  chuong: [[0,'Mở đầu'],[88,'Xưởng đinh ghim'],[245,'Chiếc bẫy cũ'],[361,'Phép màu của những con số nhỏ'],[454,'Điều còn sót lại của Solow'],[616,'Thứ không vơi đi khi được chia sẻ'],[771,'Biết rằng, và biết vì sao'],[919,'Cơn gió phá hủy'],[1015,'Hàng rào ở Nogales'],[1156,'Nghi ngờ một câu chuyện đẹp'],[1243,'Một đường ranh giới ở Việt Nam'],[1340,'Khoán hộ và Đổi mới'],[1454,'Ý tưởng có cạn không?'],[1566,'Điều nằm bên dưới sự giàu có']]
},
{
  id: '03', hinh: 'xu', ten: 'Làm sao ta biết điều gì gây ra điều gì', file: 'audio/03-dieu-gi-gay-ra-dieu-gi.mp3?v=2', giay: 1740, bytes: 20884083,
  cauhoi: 'Ta chỉ sống được một cuộc đời. Vậy làm sao biết điều gì đã thật sự thay đổi nó?',
  tomtat: [
    'Đây là câu chuyện về cuộc cách mạng độ tin cậy trong kinh tế học. Vấn đề gốc là ta không bao giờ thấy được cuộc đời không được sống, nên mọi phép so sánh đều có thể đánh lừa ta. John Snow và Fisher đã tìm ra lối đi từ rất sớm, còn Leamer và LaLonde cho thấy ngành kinh tế từng lạc đường ra sao.',
    'Lối thoát là đi tìm những đồng xu mà cuộc đời đã tung sẵn: lá thăm nhập ngũ của Angrist, lương tối thiểu của Card và Krueger, điểm chuẩn đại học. Banerjee, Duflo và Kremer thì tự tung đồng xu bằng thí nghiệm thực địa.',
    'Phần cuối dành cho phản biện: công cụ yếu, tranh luận về Mariel, và lời nhắc của Deaton và Heckman rằng biết điều gì hiệu quả chưa phải là biết vì sao.'],
  ynho: ['Ba câu hỏi nên mang theo: so với cái gì, ai đã chọn, và điều gì sẽ khiến mình đổi ý.', 'Mỗi con số ước lượng đều có một địa chỉ: nó chỉ đúng cho một nhóm người nhất định.', 'Cùng một bộ số liệu, các nhóm phân tích thành thật vẫn có thể ra kết luận khác nhau.'],
  chuong: [[0,'Mở đầu'],[70,'Cuộc đời không được sống'],[202,'Cái máy bơm và dòng sông'],[326,'Bà pha trà và đồng xu'],[446,'Căn hầm của các nhà kinh tế lượng'],[597,'Đi tìm đồng xu'],[759,'Hai bên một dòng sông'],[901,'Một phần mười điểm'],[996,'Khi các nhà kinh tế tự tung đồng xu'],[1122,'Cách mạng cũng cần được nghi ngờ'],[1276,'Biết hiệu quả, chưa phải biết vì sao'],[1413,'Những ngôi trường ở Indonesia'],[1571,'Sự khiêm nhường có phương pháp']]
},
{
  id: '04', hinh: 'toan', ten: 'Vì sao kinh tế học cần đến toán học', file: 'audio/04-toan-hoc.mp3?v=2', giay: 1675, bytes: 20098527,
  cauhoi: 'Toán học cho kinh tế học nhìn thấy điều gì, và khiến nó không nhìn thấy điều gì?',
  tomtat: [
    'Tập này là một phiên tòa không có thẩm phán. Hai bên lần lượt đưa lý lẽ, còn bạn ngồi ghế bồi thẩm. Nhân chứng mở màn là Alfred Marshall, người giỏi toán, nhưng khuyên học trò làm toán xong thì dịch ra lời, rồi đốt phần toán đi.',
    'Bên bênh vực cho rằng toán buộc ta khai ra giả định, và đưa ta đến những nơi trực giác không ngờ tới: định lý bất khả thi của Arrow, bàn cờ của Schelling, bài toán ghép đôi của Gale và Shapley về sau giúp ghép thận cho người bệnh.',
    'Bên nghi ngờ nhắc đến mê cung ký hiệu mà Keynes phê phán, vẻ ngoài toán học theo cách gọi của Romer, sự giả vờ hiểu biết theo Hayek, những đồng cỏ chung của Ostrom, và công thức từng làm Phố Wall yên tâm trước năm 2008. Kết luận được để lại cho người nghe.'],
  ynho: ['Lời nói có thể đổi nghĩa giữa chừng mà ta không hay. Ký hiệu thì khó hơn.', 'Một định lý đúng về một thế giới không có thật vẫn là định lý đúng, nhưng chính sách được áp dụng cho thế giới này.', 'Chặt chẽ và ký hiệu không phải là một.'],
  chuong: [[0,'Mở đầu'],[56,'Người đốt những trang toán'],[155,'Khi lời nói đi vòng tròn'],[275,'Điều mà trực giác không ngờ tới'],[442,'Những đồng xu trên bàn cờ'],[541,'Khi định lý cứu người'],[670,'Tấm màn bằng ký hiệu'],[808,'Những gì không chịu nằm vào phương trình'],[965,'Vẻ đẹp và sự thật'],[1107,'Tấm bản đồ châu Phi'],[1226,'Bản đồ to bằng cả đế chế'],[1374,'Con số ba phần trăm'],[1471,'Lời cuối của hai bên'],[1568,'Ghế bồi thẩm']]
},
{
  id: '05', hinh: 'tau', ten: 'Dân chủ từ đâu đến, và có làm nước giàu lên không?', file: 'audio/05-dan-chu.mp3?v=2', giay: 1651, bytes: 19808588,
  cauhoi: 'Hai nghìn năm tranh cãi, hàng trăm nghiên cứu. Bằng chứng thật sự nói gì, và mạnh đến đâu?',
  tomtat: [
    'Tập này đi như một nhà nghiên cứu: bằng chứng nói gì, mạnh đến đâu, và ai phản đối. Mở đầu là con tàu của Plato, rồi đến câu hỏi vì sao có nơi người cầm quyền phải hỏi ý dân. Stasavage nhìn vào những nhà nước còn yếu, Acemoglu và Robinson nhìn vào nỗi sợ cách mạng, Lizzeri và Persico nhìn vào nhu cầu có cống thoát nước.',
    'Về kinh tế, một bên ước lượng rằng chuyển sang dân chủ nâng thu nhập đầu người khoảng 20% sau chừng 25 năm. Bên kia, từ Barro đến nhóm của Vuletin, không thấy tác động ấy, và nhắc đến những nền kinh tế châu Á tăng trưởng nhanh khi quyền lực tập trung.',
    'Phần sau nói về vai trò của từng người lãnh đạo, ánh đèn đêm nhìn từ vệ tinh, tranh luận về nạn đói quanh Amartya Sen, và hai cuộc tổng hợp hàng trăm nghiên cứu. Trong tập này, dân chủ được dùng theo nghĩa hẹp mà các nhà nghiên cứu hay đo: bầu cử có cạnh tranh.'],
  ynho: ['Giàu và dân chủ hay đi cùng nhau, nhưng đi cùng nhau chưa phải là nguyên nhân.', 'Kinh tế ở nơi quyền lực tập trung phụ thuộc nhiều hơn vào từng người lãnh đạo, theo cả hai hướng.', 'Hãy dùng cùng một thước đo cho hệ thống mình thích và hệ thống mình không thích.'],
  chuong: [[0,'Mở đầu'],[81,'Con tàu của Plato'],[182,'Khi nhà vua còn yếu'],[314,'Lời hứa không ai tin'],[471,'Giàu lên rồi mới dân chủ?'],[588,'Bên cho rằng dân chủ giúp tăng trưởng'],[764,'Bên nghi ngờ'],[923,'Người cầm lái giỏi và người cầm lái tồi'],[1038,'Ánh đèn nhìn từ vũ trụ'],[1140,'Nạn đói và tờ báo'],[1279,'Hai nghìn phép tính'],[1385,'Con nước đang rút'],[1500,'Đôi giày và người đi giày']]
},
{
  id: '06', hinh: 'sach', ten: 'Vì sao người không theo Marx vẫn đọc Marx', file: 'audio/06-doc-marx.mp3?v=2', giay: 1545, bytes: 18538706,
  cauhoi: 'Một người có thể sai trong câu trả lời, mà vẫn đúng trong câu hỏi hay không?',
  tomtat: [
    'Raymond Aron dành cả đời phê phán chủ nghĩa Marx, và cũng dành cả đời đọc Marx. Vì sao? Tập này bắt đầu ở phòng đọc Bảo tàng Anh, đi qua nước Anh thời công nghiệp hóa, rồi kể lý thuyết giá trị thặng dư bằng chuyện một người thợ mộc.',
    'Bên phê phán nói trước. Lý thuyết giá trị lao động không còn được kinh tế học chính thống sử dụng, nhiều dự đoán không thành, và lịch sử thế kỷ hai mươi để lại những câu hỏi nặng nề về trách nhiệm cũng như về kế hoạch hóa tập trung.',
    'Bên còn đọc đáp lại bằng quan hệ quyền lực nơi làm việc theo cách nhìn của Bowles, phần thu nhập của người lao động đang giảm ở nhiều nước, ảnh hưởng đến Schumpeter, và cảm giác tha hóa. Tập này cũng nói về nghiên cứu cho rằng danh tiếng của Marx nhờ Cách mạng Nga, và những người phản bác nghiên cứu ấy.'],
  ynho: ['Đọc một tác giả không có nghĩa là tin theo tác giả ấy.', 'Người chủ mua thời gian của người thợ, chứ không mua được sự chăm chỉ. Điều này nay đã có trong các mô hình kinh tế.', 'Một lý thuyết mà không gì bác bỏ được thì không mạnh hơn, chỉ là không kiểm tra được.'],
  chuong: [[0,'Mở đầu'],[72,'Người đàn ông ở phòng đọc'],[159,'Những gì ông nhìn thấy'],[261,'Chiếc ghế gỗ'],[371,'Chai rượu trong hầm'],[515,'Những lời tiên đoán'],[631,'Cái bóng của thế kỷ hai mươi'],[791,'Người ta mua thời gian, chứ không mua công sức'],[937,'Máy móc và những người khổng lồ'],[1098,'Ai đang đọc Marx?'],[1226,'Những thứ không đo bằng tiền'],[1331,'Vì sao phải đọc người mình không đồng ý'],[1434,'Phòng đọc lúc sắp đóng cửa']]
},
{
  id: '07', hinh: 'gio', ten: 'Vì sao ta giàu hơn mà vẫn bận?', file: 'audio/07-ban-ron.mp3', giay: 1787, bytes: 21441775,
  cauhoi: 'Nếu ngày mai có thêm một giờ, bạn sẽ dùng nó cho ai?',
  tomtat: [
    'Năm 1930, Keynes đoán rằng một trăm năm sau, con cháu chỉ cần làm khoảng 15 giờ mỗi tuần. Về mức sống, ông đoán khá đúng. Về giờ làm thì chưa. Tập này mở lại lời tiên đoán ấy, và ghé nhà máy Kellogg, nơi ngày làm sáu giờ từng có thật.',
    'Nhiều phía lần lượt lên tiếng. Becker và Rayo cho rằng ta tự chọn có thêm thay vì nghỉ thêm. Người khác nói về cuộc đua với hàng xóm. Benjamin Friedman nhìn vào cách chia chiếc bánh. Câu chuyện làng Marienthal thì hỏi công việc cho ta những gì ngoài tiền.',
    'Rồi đến những người đếm lại thời gian: Ramey và Francis, Aguiar và Hurst, và một phép tính cho thấy Keynes có thể không sai nhiều như ta tưởng. Tập này cũng so sánh Mỹ với châu Âu, nhìn sang các nước nghèo và Việt Nam, rồi trở về với hũ mứt của ngày mai.'],
  ynho: ['Lương tăng khiến ta đủ tiền để nghỉ, nhưng cũng làm mỗi giờ nghỉ trở nên đắt hơn.', 'Nghỉ ngơi đáng giá hơn khi người khác cùng nghỉ, nên một người khó tự dừng lại một mình.', 'Trước khi hỏi con số là bao nhiêu, hãy hỏi con số ấy đang đếm cái gì.'],
  chuong: [[0,'Mở đầu'],[66,'Bức thư gửi một trăm năm sau'],[201,'Nửa đoán đúng'],[330,'Nhà máy có ngày làm sáu giờ'],[483,'Bên cho rằng ta tự chọn'],[622,'Cuộc đua với người bên cạnh'],[785,'Chiếc bánh không chia đều'],[938,'Khi công việc là một phần của ta'],[1094,'Những giờ không ai trả lương'],[1257,'Hai bờ đại dương'],[1394,'Nhìn từ nơi chưa giàu'],[1507,'Hũ mứt của ngày mai'],[1633,'Buổi chiều năm 2030']]
},
{
  id: '08', hinh: 'lang', ten: 'Nếu loài người ít dần đi thì sao?', file: 'audio/08-it-dan-di.mp3', giay: 1709, bytes: 20512658,
  cauhoi: 'Nếu thế giới chỉ còn một nửa số người, nhưng ai cũng sống tốt, bạn thấy nhẹ nhõm hay thấy thiếu?',
  tomtat: [
    'Ở làng Nagoro, Nhật Bản, búp bê đông gấp mười lần người. Tập này bắt đầu từ ngôi làng ấy, quay lại nỗi sợ trái đất quá đông của Malthus và Ehrlich, rồi hỏi vì sao nỗi lo hôm nay lại đi theo hướng ngược lại.',
    'Bên lo lắng có Charles Jones với viễn cảnh Hành tinh trống: ít người hơn thì ít ý tưởng hơn. Bên không lo nhắc đến những Einstein bị đánh mất, máy móc, và các bằng chứng trái chiều về dân số già. Spears và Geruso thì cho rằng ít người đi không cứu được khí hậu kịp lúc.',
    'Tập này cũng nói về tiền trợ cấp ở Hàn Quốc, bài học nặng nề khi nhà nước ép người dân sinh nhiều hay sinh ít, và Việt Nam từ quy định hai con đến Luật Dân số 2025. Phần sâu nhất dành cho câu hỏi của Derek Parfit: một người chưa từng được sinh ra có mất gì không?'],
  ynho: ['Ý tưởng không vơi đi khi được chia sẻ, nhưng vẫn cần có người nghĩ ra.', 'Thế giới có bao nhiêu người và con số ấy thay đổi nhanh đến đâu là hai chuyện khác nhau.', 'Mức sinh thấp vừa là dấu vết của tự do, vừa có thể che đi nỗi buồn của những người muốn có con mà không thể.'],
  chuong: [[0,'Mở đầu'],[91,'Quả bom không nổ'],[221,'Con số 2,1'],[381,'Vì sao người ta sinh ít hơn?'],[542,'Hành tinh trống'],[699,'Bên không lo lắng'],[853,'Trái đất có nhẹ hơn không?'],[972,'Ai sẽ dắt ai qua đường?'],[1109,'Có mua được tiếng trẻ con không?'],[1246,'Mâm cơm của chúng ta'],[1391,'Người chưa từng được sinh ra'],[1568,'Tiếng trống ở sân trường']]
},
{
  id: 'n1', loat: 2, so: '1', hinh: 'ngheo', ten: 'Người nghèo có chọn sai không?', file: 'audio/n1-nguoi-ngheo.mp3', giay: 1691, bytes: 20296088,
  cauhoi: 'Banerjee và Duflo, Nobel 2019, đối diện Angus Deaton, Nobel 2015.',
  tomtat: [
    'Một người đàn ông ở Maroc không đủ ăn mà vẫn mua ti vi. Tập này đi từ câu chuyện ấy trong cuốn Poor Economics đến câu hỏi đã chia đôi những nhà nghiên cứu hàng đầu về cái nghèo: làm sao để biết điều gì thật sự giúp được người nghèo?',
    'Banerjee và Duflo đem bốc thăm ngẫu nhiên vào các ngôi làng: túi đậu lăng cho trẻ đi tiêm, màn chống muỗi phát không, tín dụng vi mô. Deaton đáp rằng đó là một công cụ có ích, nhưng không phải tiêu chuẩn vàng, và hỏi ai cho phép người giàu làm thí nghiệm trên người nghèo.',
    'Lant Pritchett nhắc đến tăng trưởng, Guido Imbens bênh vực thí nghiệm, Martin Ravallion kể trò ném phi tiêu. Cuối tập, các bên ngồi lại một bàn, và hóa ra Banerjee, Deaton và Duflo từng cùng đứng tên một nghiên cứu.'],
  ynho: ['Người khá giả không phải lúc nào cũng quyết định giỏi hơn. Họ thường chỉ phải quyết định ít hơn.', 'Biết điều gì có tác dụng là chưa đủ. Phải hiểu vì sao, thì mới biết nó có đi sang nơi khác được không.', 'Phần bất đồng về bằng chứng có thể thu hẹp nhờ dữ liệu. Phần bất đồng về giá trị thì không.'],
  chuong: [[0,'Mở đầu'],[65,'Chiếc ti vi trong ngôi làng xa'],[155,'Một đô la một ngày thì tiêu thế nào?'],[280,'Một cân đậu lăng'],[417,'Cách hỏi mới'],[584,'Người đàn ông giơ tay'],[684,'Một ca sinh nở, và những con gà'],[820,'Ai cho phép?'],[917,'Con voi trong phòng'],[1029,'Lời đáp'],[1160,'Thêm hai người bước vào'],[1290,'Một con bò, và một ngưỡng cửa'],[1413,'Nếu họ ngồi cùng một bàn'],[1553,'Tắt ti vi']]
},
{
  id: 'n2', loat: 2, so: '2', hinh: 'luat', ten: 'Luật chơi, hay con muỗi?', file: 'audio/n2-luat-choi.mp3', giay: 1654, bytes: 19852206,
  cauhoi: 'Acemoglu, Johnson và Robinson, Nobel 2024, giữa những lời phản bác cuốn Why Nations Fail.',
  tomtat: [
    'Vì sao có nước giàu, có nước nghèo? Ba nhà kinh tế nhận Nobel 2024 trả lời: vì luật chơi. Tập này bắt đầu ở ngọn núi bạc Potosí, nơi một chế độ lao dịch bãi bỏ từ năm 1812 vẫn để lại dấu vết trong chiều cao của trẻ em hôm nay.',
    'Rồi hàng xóm gõ cửa. David Albouy soi từng dòng số liệu và tìm thấy bốn vị giám mục. Jeffrey Sachs nhắc đến sốt rét, than đá và những nước không có biển. Bill Gates viết bài chê sách. Glaeser và cộng sự hỏi người di cư mang theo luật pháp hay những cuốn vở. Yuen Yuen Ang nói về Trung Quốc và cả nước Mỹ thế kỷ 19.',
    'Nhóm Acemoglu đáp trả từng người, nhiều khi rất gắt, và cũng có chỗ nhường. Cuối tập, tất cả ngồi lại một bàn: họ khác nhau về dữ liệu, về việc thích một chiếc chìa khóa hay cả chùm, và về điều ta có thể làm cho nước nghèo.'],
  ynho: ['Luật chơi của một xã hội có thể sống lâu hơn cả những người đặt ra nó.', 'Một lý thuyết có mười bảy nguyên nhân thì giống một danh sách. Một lý thuyết chỉ có một nguyên nhân thì dễ chẩn đoán nhầm.', 'Để người khác cãi được mình, bằng cách công khai dữ liệu, cũng là một dạng can đảm.'],
  chuong: [[0,'Mở đầu'],[75,'Ngọn núi bạc'],[169,'Hai chiếc hộp'],[259,'Những nấm mồ của người đi trước'],[357,'Bốn vị giám mục'],[520,'Đến đây, và không đi xa hơn'],[687,'Ông đã quên con muỗi'],[852,'Nhà tỷ phú viết bài điểm sách'],[976,'Họ mang theo cái gì trong hành lý?'],[1128,'Người khổng lồ không vừa chiếc hộp'],[1284,'Lá thư từ Peru'],[1379,'Nếu họ ngồi cùng một bàn'],[1509,'Đêm trước ngày nhận giải']]
},
{
  id: 'n3', loat: 2, so: '3', hinh: 'vuon', ten: 'Người làm vườn và vòng xoáy', file: 'audio/n3-vuon-vong-xoay.mp3', giay: 1647, bytes: 19764442,
  cauhoi: 'Hayek và Myrdal, gần như trái ngược nhau, mà chung một giải Nobel năm 1974.',
  tomtat: [
    'Hayek tin rằng xã hội quá phức tạp để ai có thể thiết kế, nên hãy chăm nó như chăm một khu vườn. Myrdal tin rằng cứ để yên thì cái nghèo sẽ sinh ra cái nghèo. Năm 1974, hai người được trao chung một giải, và cả hai đều không vui.',
    'Tập này mở lại những lá thư đầu thập niên 1930, khi Hayek từng mời Myrdal viết bài. Rồi mỗi người trình bày lý lẽ của mình: sự giả vờ hiểu biết, và nguyên lý tích lũy trong cuốn An American Dilemma. Ralph Ellison và Joseph Stiglitz lần lượt hỏi vào chỗ khó của mỗi bên.',
    'Tập cũng không bỏ qua hai trang mà người ta hay lật nhanh: đề xuất triệt sản của vợ chồng Myrdal, và chuyến đi Chile của Hayek. Cuối cùng là một điều bất ngờ: cả hai đều từng nói rằng giải Nobel kinh tế không nên tồn tại.'],
  ynho: ['Hayek nói nhà kinh tế không biết nhiều như họ tưởng. Myrdal nói nhà kinh tế không vô tư như họ tưởng.', 'Ai muốn để yên thì phải trả lời cho góc vườn khô mãi. Ai muốn can thiệp thì phải trả lời ai canh người cầm bình tưới.', 'Chỗ mù của mỗi người thường nằm sát bên chỗ họ nhìn rõ nhất.'],
  chuong: [[0,'Mở đầu'],[68,'Bức điện tín'],[202,'Lá thư bốn mươi năm trước'],[342,'Người làm vườn'],[479,'Vòng xoáy'],[599,'Hai lời phê bình'],[699,'Hai cuốn sách cùng một năm'],[833,'Hai vết bẩn trên áo'],[989,'Bài diễn từ thứ hai'],[1122,'Thời gian chấm điểm'],[1248,'Người làm vườn và vòng xoáy'],[1340,'Nếu họ ngồi cùng một bàn'],[1525,'Hai chiếc huy chương']]
},
{
  id: 'n4', loat: 2, so: '4', hinh: 'hang', ten: "Hàng người ấy biết điều gì?", file: 'audio/n4-hang-nguoi.mp3', giay: 1760, bytes: 21123334,
  cauhoi: "Fama, Shiller và Hansen, Nobel 2013: giá trên thị trường biết điều gì, hay chỉ đang nhìn chính nó?",
  tomtat: ["Hai quán phở cạnh nhau, một quán vắng, một quán có hàng người dài. Hàng người ấy biết điều gì, hay chỉ đang nhìn nhau? Năm 2013, Eugene Fama và Robert Shiller trả lời gần như trái ngược, mà chung một giải Nobel, cùng với Lars Peter Hansen, người hay bị bỏ quên.", "Fama kể về những công thức đoán giá luôn đúng trên số liệu cũ và luôn hỏng trên số liệu mới. Shiller vẽ giá cổ phiếu cạnh cổ tức, và thấy một dãy núi bên một con đường gần như thẳng. Hansen làm ra chiếc thước để đo cả hai câu chuyện.", "Rồi mỗi bên phải trả lời ba câu hỏi khó: khó đoán có nghĩa là đúng không, ai dám sửa một cái giá sai, và một lời cảnh báo sớm mấy năm thì đáng giá bao nhiêu. Cuối tập là lời phát biểu của Fama trong bữa tiệc ở Stockholm. Tập này không phải lời khuyên đầu tư."],
  ynho: ["Khó đoán là một chuyện. Đúng là một chuyện khác.", "Muốn bảo giá sai, phải biết giá đúng. Mà giá đúng thì lại đến từ một mô hình do ta nghĩ ra.", "Hàng người chỉ khôn khi trong đó có vài người thật sự đã nếm."],
  chuong: [[0, "Mở đầu"], [95, "Cuộc gọi buổi sớm"], [210, "Những công thức luôn luôn đúng"], [315, "Hàng người biết"], [489, "Đường thẳng và đường gấp khúc"], [629, "Hàng người nhìn nhau"], [782, "Người thứ ba"], [947, "Những câu hỏi cho Fama"], [1101, "Những câu hỏi cho Shiller"], [1270, "Thời gian chấm điểm"], [1452, "Nếu họ ngồi cùng một bàn"], [1642, "Quay lại con phố nhỏ"]]
},
{
  id: 'n5', loat: 2, so: '5', hinh: 'cho', ten: "Người thì nhầm, chợ thì khôn?", file: 'audio/n5-nguoi-va-cho.mp3', giay: 1759, bytes: 21107661,
  cauhoi: "Kahneman và Vernon Smith, Nobel 2002: từng người hay nhầm, vậy sao cả phiên chợ lại thường đi đúng chỗ?",
  tomtat: ["Bốn giờ sáng ở chợ đầu mối, ai cũng mua bán theo cảm tính, mà đến sáu giờ rau đã hết và giá đầu chợ gần bằng cuối chợ. Năm 2002, giải Nobel trao cho Daniel Kahneman, người chỉ ra những cái nhầm có quy luật, và Vernon Smith, người thấy phiên chợ khôn hơn từng người trong đó.", "Tập này đi từ câu đố cây gậy và quả bóng đến một đêm mất ngủ năm 1955, rồi đến căn phòng thí nghiệm nơi chính Smith làm ra bong bóng. Gerd Gigerenzer, John List và cuộc khủng hoảng lặp lại thí nghiệm hỏi Kahneman. Câu hỏi phòng thí nghiệm có giống cuộc đời không, và ai viết luật chợ, thì dành cho Smith.", "Cuối tập, hai ông ngồi cùng một bàn thật, trong cuộc phỏng vấn ngày 12 tháng 12 năm 2002. Người nổi tiếng vì chỉ ra chỗ dại của ta lại lên tiếng bênh ta. Người bênh thị trường lại tự kể những lúc thị trường dại."],
  ynho: ["Cái cảm giác chắc chắn, và cái đúng thật, là hai thứ khác nhau.", "Cái khôn của phiên chợ, một phần lớn, nằm ở luật chợ và ở việc ngày mai chợ lại họp.", "Câu hỏi không còn là con người có duy lý không, mà là ai, trong luật chơi nào, được thử lại bao nhiêu lần."],
  chuong: [[0, "Mở đầu"], [84, "Hai người đi lạc vào kinh tế học"], [198, "Người lính và cậu bé"], [351, "Cây gậy và quả bóng"], [537, "Một đêm mất ngủ"], [677, "Phiên chợ trong lớp học"], [836, "Căn phòng có bong bóng"], [972, "Những câu hỏi cho Kahneman"], [1162, "Những câu hỏi cho Smith"], [1328, "Thời gian chấm điểm"], [1454, "Nếu họ ngồi cùng một bàn"], [1645, "Chợ tan"]]
},
{
  id: 'n6', loat: 2, so: '6', hinh: 'don', ten: "Ai về đón con?", file: 'audio/n6-ai-ve-don-con.mp3', giay: 1666, bytes: 19992943,
  cauhoi: "Claudia Goldin, Nobel 2023: vì sao phụ nữ vẫn kiếm ít hơn, khi đã học nhiều hơn?",
  tomtat: ["Ba giờ chiều, nhà trẻ gọi đến: con sốt rồi. Bố đang họp, mẹ cũng đang họp. Ai đứng dậy? Claudia Goldin dành hơn bốn mươi năm lục những thùng giấy cũ để trả lời câu hỏi ấy, từ cột nghề nghiệp ghi chữ vợ đến cuộc cách mạng im lặng của những cô gái đầu thập niên 1970.", "Theo bà, phần chênh lệch còn lại chủ yếu đến từ những công việc tham lam, trả rất hậu cho người luôn có mặt. Henrik Kleven hỏi vì sao người lùi lại luôn là mẹ, và chỉ vào chiếc khuôn vô hình của chuẩn mực. Shelley Correll đặt lên bàn hai bộ hồ sơ giống hệt nhau, chỉ khác một dòng.", "Rồi ai cũng phải ngồi vào ghế nóng: nghiên cứu nổi tiếng về dàn nhạc và tấm màn, viên thuốc tránh thai, những người mẹ Đan Mạch sau mười năm, và hơn tám mươi nghìn đơn xin việc. Cuối cùng là cuộc thi không ai định tổ chức: cả thế giới đem việc về nhà."],
  ynho: ["Phát triển kinh tế không tự nhiên mở cửa cho phụ nữ. Có thời, nó đã đóng cửa lại.", "Công việc tham lam làm cho gia đình phải chọn một người. Chuẩn mực thì chỉ vào người mẹ.", "Khi hàng triệu người cùng rẽ về một phía, thì có lẽ con đường đã nghiêng."],
  chuong: [[0, "Mở đầu"], [75, "Nhà thám tử và con chó"], [176, "Nghề nghiệp: vợ"], [366, "Cuộc cách mạng im lặng"], [483, "Công việc tham lam"], [677, "Chiếc khuôn vô hình"], [820, "Hai bộ hồ sơ"], [941, "Những câu hỏi cho Goldin"], [1107, "Những câu hỏi cho phía bên kia"], [1248, "Thời gian chấm điểm"], [1378, "Nếu họ ngồi cùng một bàn"], [1558, "Ai về đón con?"]]
},
{
  id: 'n7', loat: 2, so: '7', hinh: 'luong', ten: "Thêm một đồng, bớt một người?", file: 'audio/n7-them-mot-dong.mp3', giay: 1685, bytes: 20226501,
  cauhoi: "Card, Angrist và Imbens, Nobel 2021: tăng lương tối thiểu thì giúp người nghèo, hay làm họ mất việc?",
  tomtat: ["Sau giờ đóng cửa, cô chủ quán phở ngồi cộng sổ. Tháng sau lương tối thiểu tăng. Chị rửa bát được thêm tiền, hay mất việc? Sách vở tưởng đã trả lời xong, cho đến khi David Card và Alan Krueger gọi điện hỏi hơn bốn trăm quán ăn ở hai bên một dòng sông.", "Họ không thấy việc làm giảm, và Card mất nhiều bạn bè. David Neumark và William Wascher mở sổ lương ra tính lại, kết quả đảo ngược. Trong lúc ấy, dưới một phòng giặt đồ, Joshua Angrist và Guido Imbens nghĩ về một câu hỏi khác: con số này đúng với ai?", "Ba mươi năm sau, Seattle và California cho cuộc tranh luận hai phép thử mới. Có nghiên cứu thấy việc làm không giảm, có nghiên cứu thấy giảm. Và có một người luôn khó nhìn thấy nhất: cậu bé định tuần tới đến xin việc."],
  ynho: ["Hai bên cãi nhau xem quy luật nào đúng. Rồi hóa ra, câu cần hỏi là đúng ở đâu.", "Việc làm có khi không mất đi trong một ngày. Nó chỉ lặng lẽ không sinh ra.", "Câu trả lời này, đúng với ai?"],
  chuong: [[0, "Mở đầu"], [84, "Cậu bé ở trang trại bò sữa"], [215, "Hai bên một dòng sông"], [366, "Những người bạn không gọi nữa"], [486, "Cuốn sổ lương"], [644, "Ai đặt ra tiền lương?"], [810, "Phòng giặt dưới tầng hầm"], [948, "Những câu hỏi cho Card"], [1077, "Những câu hỏi cho phía bên kia"], [1239, "Thời gian chấm điểm"], [1431, "Nếu họ ngồi cùng một bàn"], [1572, "Thêm một đồng, bớt một người?"]]
},
{
  id: 'n8', loat: 2, so: '8', hinh: 'nen', ten: "Trăm năm sau giá bao nhiêu?", file: 'audio/n8-tram-nam-sau.mp3', giay: 1673, bytes: 20080100,
  cauhoi: "Nordhaus và Romer, Nobel 2018: ta nên trả giá bao nhiêu hôm nay, cho khí hậu của một trăm năm sau?",
  tomtat: ["Hai vợ chồng trẻ sắp xây nhà ở vùng trũng. Bác thợ hỏi: đắp nền cao bao nhiêu? Thêm một gang thì bớt tiền cho con đi học. William Nordhaus đặt chính câu hỏi ấy cho cả trái đất, và con đường ông cho là đáng nhất từng ấm lên hơn ba độ.", "Martin Weitzman không sợ trận lụt trung bình, ông sợ trận lụt qua nóc nhà. Paul Romer thì hỏi vì sao ai cũng chắc rằng cứu khí hậu là đắt, và kể về đứa trẻ muốn dựng ngôi nhà trên cây. Rồi đến lượt Steve Keen, Adrien Bilal và Diego Känzig chất vấn những con số.", "Mấy năm sau giải thưởng, điện mặt trời rẻ nhanh hơn dự báo, còn nơi Nordhaus coi là hình mẫu lại bỏ thuế carbon. Và chính Nordhaus, ở tuổi ngoài tám mươi, đã tự tay sửa lại con số của mình. Ông qua đời ngày 30 tháng 10 năm 2026."],
  ynho: ["Người ta đã tính bằng củi.", "Con số đi ra ngoài, còn lời dặn thì ở lại trong trang giấy.", "Không biết con số đúng là bao nhiêu, nhưng nó không phải là số không."],
  chuong: [[0, "Mở đầu"], [84, "Cú điện thoại lúc bảy giờ sáng"], [174, "Người đặt giá cho bầu trời"], [317, "Ấm thêm bao nhiêu thì vừa?"], [461, "Trận lụt qua nóc nhà"], [650, "Nhà hàng xóm không chịu đắp đê"], [740, "Đứa trẻ và ngôi nhà trên cây"], [924, "Những câu hỏi cho Nordhaus"], [1111, "Những câu hỏi cho phía bên kia"], [1276, "Thời gian chấm điểm"], [1452, "Nếu họ ngồi cùng một bàn"], [1567, "Trăm năm sau giá bao nhiêu?"]]
},
{
  id: 'n9', loat: 2, so: '9', hinh: 'voi', ten: "Vặn thêm, hay để yên?", file: 'audio/n9-van-them-hay-de-yen.mp3', giay: 1625, bytes: 19503940,
  cauhoi: "Friedman, Nobel 1976, và Tobin, Nobel 1981: khi kinh tế ốm, nhà nước nên ra tay hay nên đứng yên?",
  tomtat: ["Vòi nước ở nhà trọ cũ: vặn nóng mãi vẫn lạnh, vặn hết cỡ thì bỏng. Với Milton Friedman, nhà nước chữa bệnh cho kinh tế cũng vụng như thế, nên tốt nhất là đặt vòi ở mức vừa phải rồi buông tay. James Tobin hỏi lại: thế người đang tím tái dưới vòi nước lạnh thì sao?", "Cả hai lớn lên trong cuộc Đại suy thoái, và kể lại nó bằng hai câu chuyện khác nhau: một căn bệnh cần thuốc, hay một vụ án mà thủ phạm là ngân hàng trung ương. Rồi con gà và mặt trời, thực đơn giả của lạm phát và thất nghiệp, liều thuốc đắng của Paul Volcker, và ngày nhận giải đầy tiếng phản đối ở Stockholm.", "Hai ông không kịp xem hai kỳ thi lớn nhất, năm 2008 và mùa dịch. Phe nào cũng cho học trò của mình điểm mười."],
  ynho: ["Để yên cũng là một quyết định, và cũng có người phải trả giá.", "Bệnh thì khỏi, theo cách của một người. Còn toa thuốc của người ấy thì bị xé.", "Một người sợ kẻ có quyền mà chắc chắn quá. Một người sợ kẻ có quyền mà thờ ơ quá."],
  chuong: [[0, "Mở đầu"], [85, "Hai đứa trẻ của cơn khủng hoảng"], [191, "Bác sĩ có thuốc"], [318, "Ai đã để ngân hàng chết?"], [467, "Đường ống dài"], [601, "Con gà và mặt trời"], [728, "Khi lời báo trước thành thật"], [877, "Liều thuốc đắng"], [976, "Những câu hỏi cho Friedman"], [1087, "Những câu hỏi cho Tobin"], [1211, "Thời gian chấm điểm"], [1387, "Nếu họ ngồi cùng một bàn"], [1527, "Vặn thêm, hay để yên?"]]
},
{
  id: '09', loat: 1, so: '09', hinh: 'hoc', ten: "Đi học để giỏi lên, hay để có tấm bằng?", file: 'audio/09-di-hoc-de-lam-gi.mp3', giay: 1646, bytes: 19748474,
  cauhoi: "Trường học dạy ta điều gì đó thật, hay chỉ giúp người ta biết ai vốn đã giỏi?",
  tomtat: ["Ông bụt cho bạn chọn: học bốn năm ở ngôi trường tốt nhất mà không ai cấp bằng, hay không học ngày nào mà sáng mai có bằng treo trên tường? Chỉ cần bạn phải nghĩ vài giây, là bạn đã bước vào một cuộc tranh luận dài hơn nửa thế kỷ.", "Một bên là Theodore Schultz và Gary Becker, coi việc học là vốn nằm trong con người. Bên kia là Michael Spence với ngọn đồi không có gì trên đỉnh, và Bryan Caplan, vị giáo sư viết sách chống lại chính nghề của mình. Ở giữa là sáu mươi mốt nghìn ngôi trường ở Indonesia, một trường đại học Colombia bớt đi mười hai môn, và những đứa trẻ đậu hay trượt chỉ vì một điểm.", "Rồi câu chuyện về gần hơn: tấm bằng đại học ở Việt Nam, bảy trăm người được tuyển, những thầy đồ trượt thi về làng dạy chữ, và chiếc máy biết làm bài hộ."],
  ynho: ["Cả rạp cùng đứng lên, thì ai cũng mỏi chân, mà không ai nhìn rõ hơn cả.", "Tấm bằng có khi không báo rằng ai giỏi. Nó báo rằng bố mẹ ai có tiền.", "Đừng hỏi trường học nói chung đáng giá bao nhiêu. Hãy hỏi giờ học này có làm ai khác đi không."],
  chuong: [[0, "Mở đầu"], [74, "Chiếc máy vô hình"], [178, "Cậu sinh viên và cái cổng"], [326, "Người thầy quay lưng lại"], [504, "Sáu mươi mốt nghìn ngôi trường"], [676, "Khi trường bớt đi mười hai môn"], [778, "Đậu và trượt, cách nhau một điểm"], [926, "Người chủ học cách đọc người"], [1066, "Câu hỏi không có đáp án"], [1184, "Cả rạp cùng đứng dậy"], [1304, "Tiếng trống ở sân đình"], [1446, "Nếu máy biết làm bài hộ"], [1533, "Tấm bằng trên tường"]]
},
{
  id: 'n10', loat: 2, so: '10', hinh: 'ruong', ten: "Ở lại ruộng, hay ra phố?", file: 'audio/n10-o-lai-ruong-hay-ra-pho.mp3', giay: 2301, bytes: 27608696,
  cauhoi: "Lewis và Schultz, Nobel 1979: làng quê đang thừa người, hay nông dân vốn đã rất giỏi, chỉ thiếu thứ để làm?",
  tomtat: ["Bốn giờ sáng, một người phụ nữ trẻ lên xe đi làm xa, và làng thiếu một đôi tay. Đến mùa gặt, thóc có ít đi không? Arthur Lewis nghiêng về câu trả lời là không. Theodore Schultz dành cả sự nghiệp để bênh vực câu trả lời là có.", "Từ hai cậu bé phải rời trường năm mười bốn tuổi, qua buổi đi bộ ở Băng Cốc, ngôi làng bên hồ ở Guatemala, trận dịch cúm 1918 ở Ấn Độ và mười lăm tháng dang dở ở Ghana. Rồi một thí nghiệm gần đây cho thấy hai ông có thể cùng đúng, tùy bạn hỏi vào tháng mấy.", "Và câu chuyện về tới Việt Nam: đất ấy, người ấy, chỉ luật chơi đổi, rồi những chuyến xe ra khu nhà máy và những thửa ruộng không còn ai làm."],
  ynho: ["Người nông dân nghèo, nhưng hiệu quả. Như đầu bếp giỏi mà trong bếp chỉ có một nắm gạo và một nhúm muối.", "Người ta học rất nhanh, khi cái giá của việc học sai là bữa cơm của con mình.", "Một người nói về lực kéo. Một người nói về đôi chân. Đi xa thì cần cả hai."],
  chuong: [[0, "Mở đầu"], [97, "Hai cậu bé phải nghỉ học"], [248, "Buổi đi bộ ở Bangkok"], [352, "Những người đứng chờ xách hộ hành lý"], [503, "Ngôi làng bên hồ"], [625, "Mùa dịch, và những thửa ruộng bỏ không"], [802, "Hai con đường đi từ một thửa ruộng"], [920, "Người thầy bị trò không nghe lời"], [1072, "Những câu hỏi cho Lewis"], [1193, "Những câu hỏi cho Schultz"], [1381, "Câu trả lời nằm ở tháng mấy"], [1513, "Chuyến xe mùa đói"], [1614, "Đi rồi, có thật là khá hơn không?"], [1713, "Đất ấy, người ấy"], [1859, "Thứ mà cả hai phép tính bỏ quên"], [1941, "Hai bài diễn từ"], [2031, "Nếu họ ngồi cùng một bàn"], [2179, "Ở lại ruộng, hay ra phố?"]]
},
{
  id: '10', loat: 1, so: '10', hinh: 'mam', ten: "Ai làm ra, ai lấy đi?", file: 'audio/10-ai-lam-ra-ai-lay-di.mp3', giay: 2063, bytes: 24751100,
  cauhoi: "Ai thật sự tạo ra của cải, ai chỉ khéo đứng đúng chỗ, và ai có quyền vạch đường ranh ở giữa?",
  tomtat: ["Bữa cơm tối có người mẹ, cô thợ may, anh môi giới và cô giáo. Người ghi sổ của quốc gia bước vào, ghi cho từng người, rồi gạch một đường ở chỗ người mẹ. Câu hỏi mượn từ cuốn The Value of Everything của Mariana Mazzucato, và mời cả những người không đồng ý với bà.", "Từ ông thầy thuốc của vua Pháp, danh sách ca sĩ nhà hát của Adam Smith, đến ngày đường ranh biến mất. Rồi ngân hàng trong GDP, người xây cầu và người dựng rào, chiếc điện thoại và nhà nước, thời ngăn sông cấm chợ, hai cuộc đình công ở New York và Ireland.", "Phần sâu nhất dành cho cô giáo lương thấp: việc của cô ít giá trị, hay ta chưa biết cách đo?"],
  ynho: ["Cái giá có nhiều tật. Nhưng ít nhất, nó không có định kiến với nghề hát.", "Nhìn vào số tiền kiếm được, bạn không phân biệt nổi người xây cầu và người dựng rào.", "Đường ranh giữa làm ra và lấy đi chạy xuyên qua giữa một con người."],
  chuong: [[0, "Mở đầu"], [114, "Ông thầy thuốc của nhà vua"], [206, "Người hầu, và ca sĩ nhà hát"], [340, "Ngày cái đường biến mất"], [454, "Cuốn sổ của quốc gia"], [603, "Người ở trong ngân hàng"], [759, "Người thu phí ở đầu cầu"], [873, "Phía bên kia lên tiếng"], [998, "Khi người ta vạch cái đường ấy thật"], [1124, "Nhà nước ngồi ở cột nào?"], [1280, "Hai cuộc đình công"], [1401, "Cô giáo, và cốc nước"], [1537, "Những món quà không có trong sổ"], [1680, "Căn nhà ở cuối ngõ"], [1791, "Câu chuyện mà người mạnh kể"], [1905, "Rửa bát"]]
},
{
  id: '11', loat: 1, so: '11', hinh: 'ao', ten: "Thứ hạng lúc trẻ nói được bao nhiêu về sau này?", file: 'audio/11-thu-hang-luc-tre.mp3', giay: 1721, bytes: 20652526,
  cauhoi: "Người từng đứng đầu hay tụt lại, hay chỉ là ta đang nhìn qua một cánh cửa hẹp?",
  tomtat: ["Một cậu học sinh trường quê, chưa bao giờ nhất huyện hay nhất tỉnh, vào đại học và ngồi cạnh những người từng là thủ khoa. Vài năm sau, thứ tự đã khác. Nghe như một bài học về chăm chỉ. Nhưng tập này xin bạn đừng tin vội.", "Qua nghiên cứu ở Anh, Mỹ và Việt Nam, ta hỏi một con điểm chứa những gì, vì sao đứng đầu một cái ao nhỏ có thể làm người ta giỏi lên, và trường chọn có thật sự thay đổi học trò không. Một người từng là thủ khoa, trong tưởng tượng, cũng được lên tiếng.", "Rồi câu chuyện tự lật lại: may mắn của một ngày thi, những người không lọt qua cánh cửa, và một mô phỏng cho thấy tám mươi bảy trong một trăm người đứng đầu có thể rời đỉnh mà chẳng ai lười đi."],
  ynho: ["Ta đếm công sức của mình từ bên trong, và đếm công sức của người khác từ bên ngoài.", "Thứ hạng nói được một điều có thật, bằng một giọng khá nhỏ.", "Khi chỉ nhìn những người đã lọt qua một cánh cửa, ta dễ tưởng cái do cánh cửa tạo ra là quy luật của đời."],
  chuong: [[0, "Mở đầu"], [90, "Một con điểm chứa những gì"], [266, "Cái ao và con cá"], [448, "Cánh cổng của trường chọn"], [590, "Giữa hồ"], [754, "Người từng là thủ khoa"], [868, "Quả bóng rơi về giữa"], [1017, "Chín mươi phần trăm là người khác"], [1170, "Cánh cửa và những người đứng trong phòng"], [1364, "Nhưng con điểm vẫn biết điều gì đó"], [1490, "Nhìn lại cậu ấy"], [1591, "Tờ giấy dán trên tường"]]
},
{
  id: 'n11', loat: 2, so: '11', hinh: 'ghep', ten: "Ai được ghép với ai?", file: 'audio/n11-ai-duoc-ghep.mp3?v=2', giay: 1793, bytes: 21521743,
  cauhoi: "Roth và Shapley, Nobel 2012: khi không thể dùng giá tiền, xếp ai vào đâu cho phải?",
  tomtat: ["Tháng tám năm 2015, sân các trường đại học chật kín cha mẹ và học trò rút rồi lại nộp hồ sơ, căng như chơi chứng khoán. Câu hỏi trong sân trường ấy, Lloyd Shapley đã nghĩ đến từ năm 1962, còn Alvin Roth thì đem nó ra đời thật.", "Từ bác sĩ nội trú, trường học ở New York, đến những chuỗi ghép thận nối người lạ với người lạ. Rồi Gary Becker giơ tay hỏi: vì sao không trả tiền cho người cho thận? Tập đi đến Chennai và Iran để nghe chuyện những người đã bán.", "Những người phê bình cũng có chỗ: ba bác sĩ trẻ kiện hệ thống ghép vì đồng lương, và các nhà nghiên cứu nhắc rằng cái máy chia chỗ rất khéo, nhưng không xây thêm trường."],
  ynho: ["Người ta khổ vì phải quyết quá sớm. Cho phép tạm giữ thêm một lúc, bớt được rất nhiều hối tiếc.", "Có người nói vì quý nên phải trả giá cho xứng. Có người nói vì quý nên không được có giá.", "Người ta không cần đồng ý với nhau về tất cả, mới cùng nhau cứu được một người."],
  chuong: [[0, "Mở đầu"], [105, "Người giải mã thời tiết"], [293, "Những lời mời đến quá sớm"], [445, "Ai được ngỏ lời trước"], [623, "Bốn phòng mổ, cùng một giờ"], [791, "Người hỏi về cái giá"], [907, "Những người đã bán"], [1055, "Điều người ta ghê sợ"], [1172, "Giá tiền trốn ở đâu"], [1311, "Cái máy không xây thêm trường"], [1431, "Trở lại sân trường tháng tám"], [1572, "Nếu họ ngồi cùng một bàn"], [1689, "Tờ danh sách"]]
},
{
  id: '12', loat: 1, so: '12', hinh: 'hien', ten: "Ta nợ cha mẹ điều gì?", file: 'audio/12-ta-no-cha-me-dieu-gi.mp3', giay: 1493, bytes: 17912770,
  cauhoi: "Cha mẹ chưa bao giờ đòi, sao ta vẫn thấy mình đang nợ? Và trả bằng gì thì đủ?",
  tomtat: ["Ba anh em và một người mẹ bảy mươi tuổi. Anh cả gửi tiền, cô út gọi mỗi tối, còn người chị giữa thì ở lại. Từ gia đình tưởng tượng ấy, tập này hỏi: ai đang trả nhiều nhất, và họ đang trả cho cái gì?", "Người bảo ta nợ cha mẹ suốt đời, người bảo ta không nợ gì cả, và người bảo ta chỉ nợ một thứ không ai đưa hộ được, đều được nói hết lý lẽ. Các nhà kinh tế thì hỏi khẽ một câu vô duyên: con về thăm có vì của để lại không, và bằng chứng đi xa được đến đâu.", "Tập cũng mở những cánh cửa khó: người chăm mẹ đến kiệt sức, những đứa con không muốn về, và một phép tính rất ngắn về số ngày còn được ngồi cạnh nhau."],
  ynho: ["Có những việc ai làm hộ cũng được, như sửa mái nhà. Có những việc chỉ người trong nhà mới làm được, như nghe một câu chuyện cũ rồi cười đúng chỗ.", "Mệt không phải là hết thương. Xin ai đó giúp một tay cũng không phải là hết thương.", "Mười lăm năm nữa bên mẹ, nếu mỗi năm chỉ về sáu ngày, là chín mươi ngày."],
  chuong: [[0, "Mở đầu"], [73, "Ba anh em, một người mẹ"], [149, "Cuốn sổ nợ"], [268, "Người trả lời là không gì cả"], [381, "Mái nhà dột"], [479, "Khi các nhà kinh tế nhìn vào"], [632, "Người con gái ở lại"], [761, "Điều chị không dám nói"], [860, "Nuôi con để cậy già"], [1007, "Những đứa con không muốn về"], [1096, "Luật pháp bước vào nhà"], [1175, "Một phép tính nhỏ"], [1252, "Nếu mẹ được trả lời"], [1363, "Ngọn đèn ngoài hiên"]]
},
{
  id: 'n12', loat: 2, so: '12', hinh: 'can', ten: "Tình thương có tính toán không?", file: 'audio/n12-tinh-thuong-tinh-toan.mp3', giay: 1455, bytes: 17461385,
  cauhoi: "Gary Becker, Nobel 1992: đem kinh tế học vào bếp nhà ta, thì hiểu tình thương hơn, hay làm nó nguội đi?",
  tomtat: ["Một cậu bé đọc giá cổ phiếu cho người cha gần như không còn nhìn thấy. Lớn lên, Gary Becker đem kinh tế học vào hôn nhân, con cái và chữ hiếu. Có người bảo ông đã gọi đúng tên những điều ta vẫn giấu. Có người bảo ông làm lạnh một ngôi nhà.", "Tập kể định lý đứa con hư, nỗi áy náy mà cha mẹ có thể gieo vào lòng con, rồi đến những người phản biện: chiếc ví của người mẹ ở nước Anh, người cầm hết quyền chia ở giữa nhà, và cánh cửa ly hôn.", "Phía Becker cũng được đáp lại đầy đủ: khi không ai tính, người chịu thiệt cũng vô hình. Cuối cùng là cuốn sổ mừng cưới trong ngăn tủ, và một bữa cơm tưởng tượng."],
  ynho: ["Tính toán có thể làm lạnh một ngôi nhà. Nhưng không chịu tính, cũng có thể là cách để một người gánh hết.", "Có những cánh cửa mà giá trị lớn nhất là không cần phải mở ra.", "Mừng cưới bằng đúng số người ta đã mừng là để không ai nợ ai. Phần thêm một chút là để nói rằng tôi không chỉ đang trả nợ."],
  chuong: [[0, "Mở đầu"], [89, "Một đôi mắt lạ"], [193, "Căn bếp là một cái xưởng"], [301, "Đứa con hư"], [440, "Nỗi áy náy"], [568, "Ai cầm ví"], [704, "Người đứng giữa nhà"], [837, "Cánh cửa để đi ra"], [951, "Lời bênh vực"], [1036, "Một ý nghĩ thừa"], [1131, "Cuốn sổ mừng cưới"], [1210, "Nếu họ ngồi cùng một bàn"], [1329, "Tờ báo đọc đến hết"]]
},
{
  id: '13', loat: 1, so: '13', hinh: 'soi', ten: "Cô bán phở và người vẽ đường cầu", file: 'audio/13-co-ban-pho.mp3', giay: 1568, bytes: 18810879,
  cauhoi: "Một người biết làm mà không giải thích được, một người biết giải thích mà chưa từng làm: ai mới là người hiểu?",
  tomtat: ["Bốn giờ sáng, trong một quán phở tưởng tượng, người cháu vừa học xong kinh tế bảo cô mình đang bán rẻ quá. Cô hỏi lại: thế con đã bán được bát nào chưa? Từ đó, tập này đi vào lời chê qua lại giữa người kinh doanh và người học kinh tế.", "Phía kinh tế học kể về những người thua cuộc không được mời lên kể, về quảng cáo mời vị khách đã đứng sẵn ở cửa. Phía kinh doanh kể về lời khuyên không giúp được những người thợ may, về một câu mẹo đoán khách giỏi hơn công thức. Ở giữa là một nhà kinh tế bỏ bàn giấy đi bán bánh.", "Rồi tập đi xuống bên dưới cuộc cãi nhau: ai trả tiền khi sai, cái biết không nói ra được, và hai nỗi xấu hổ ít ai kể. Người nghe tự chọn."],
  ynho: ["Trực giác có thể rất đúng ở nơi ngày nào cũng được sửa, và sai rất lâu ở nơi mà cái sai không lên tiếng.", "Biết giá của lòng tốt, thì vẫn có thể giữ lòng tốt ấy.", "Điều gì không nói ra được, thì sẽ ra đi cùng với người biết nó."],
  chuong: [[0, "Mở đầu"], [80, "Hai câu làm đau nhau"], [184, "Bức thư hỏi những ông chủ xưởng"], [285, "Người lái xe vượt xe tải"], [387, "Nhà kinh tế đi bán bánh"], [521, "Lời đáp của người bán bánh"], [644, "Những người không được mời lên kể"], [823, "Khi lời khuyên làm hại"], [983, "Quỹ tiền của những bộ óc giỏi nhất"], [1097, "Ai trả tiền khi sai"], [1211, "Hai nỗi xấu hổ"], [1304, "Cái biết không nói ra được"], [1403, "Một tuần làm thử"], [1495, "Quán tắt đèn"]]
},
{
  id: 'n13', loat: 2, so: '13', hinh: 'ma', ten: "Khi nào nên tin linh cảm?", file: 'audio/n13-linh-cam.mp3', giay: 1433, bytes: 17202450,
  cauhoi: "Herbert Simon, Nobel 1978: con người tìm cái tốt nhất hay chỉ dừng ở cái đủ tốt, và trực giác thật ra là gì?",
  tomtat: ["Bạn thuê căn phòng thứ ba, dù ngoài kia còn mấy nghìn căn. Đó là sai lầm hay khôn ngoan? Herbert Simon, người từng sống ở cả hai phía kinh tế học và kinh doanh, bảo rằng con người dừng lại ở mức đủ tốt.", "Milton Friedman đáp lại bằng tay chơi bi a, những chiếc lá và những quán ăn đã đóng cửa. Simon trả lời bằng hòn đá thả vào thùng mật. Rồi phía bên kia hỏi ông ba câu rất khó.", "Từ bàn cờ trong năm giây, tập này đi tìm xem linh cảm là ai. Kahneman và Klein đưa ra hai điều kiện để tin nó. Cuối cùng là lời tiên đoán mười năm hóa thành bốn mươi năm, và một bữa phở tưởng tượng."],
  ynho: ["Theo Simon, trực giác không phải phép màu, cũng không phải trò bịp. Nó là sự nhận ra.", "Cái cảm giác chắc chắn không cho ta biết là ta đúng.", "Đủ tốt. Nhưng đủ tốt cho ai?"],
  chuong: [[0, "Mở đầu"], [84, "Bàn ăn ở Milwaukee"], [158, "Sân chơi có mấy cái cây"], [247, "Đủ tốt"], [329, "Lý lẽ của Friedman"], [446, "Hòn đá rơi trong mật"], [545, "Lời đáp từ phía bên kia"], [671, "Bàn cờ trong năm giây"], [762, "Tiếng nói ấy là ai"], [857, "Hai người định cãi nhau"], [976, "Những người được dạy nghi ngờ"], [1069, "Đủ tốt, hay là lười"], [1172, "Mười năm hóa bốn mươi"], [1255, "Nếu họ ngồi cùng một bàn"], [1351, "Đủ cho một ngày"]]
}
];
