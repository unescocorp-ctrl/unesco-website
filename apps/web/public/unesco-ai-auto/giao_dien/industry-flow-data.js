/* Selectable, interactive process maps. Business proposals; no action is approved by this UI. */
(function () {
  'use strict';
  const n = (id, title, text, ai, stage, x, y, w = 220, h = 150) => ({id, title, text, ai, stage, x, y, w, h:h + 20});
  const e = (from, to, kind = 'flow', label = '', via = [], start = 'r', end = 'l', labelAt = null) => ({from, to, kind, label, via, start, end, labelAt});
  const common = {width:1540, height:940};
  window.UNESCO_INDUSTRY_FLOWS = {
    "unesco-property-ai": {
      ...common, theme:'emerald', title:"Quy trình UNESCO PROPERTY AI",
      promise:"Rõ tài sản · Đúng hợp đồng · Kiểm soát vận hành và công nợ",
      nodes:[
        n("assets","Bất động sản & tài sản","Danh mục · diện tích · tình trạng","Rà hồ sơ thiếu, nghi trùng",0,30,240,330,175),
        n("leads","Khách hàng & nhu cầu","Tư vấn · lịch hẹn · chăm sóc","Gợi ý tài sản theo nhu cầu",1,410,240,330,175),
        n("offer","Báo giá & giữ chỗ","Giá · ưu đãi · thời hạn","Nhắc xung đột, chờ duyệt",2,790,240,330,175),
        n("contract","Hợp đồng & bàn giao","Điều kiện · cọc · tài sản","Rà thông tin, nhắc mốc",3,1170,240,330,175),
        n("charges","Tiền thuê & dịch vụ","Kỳ · chỉ số · khoản phải thu","Rà bất thường, nghi trùng",4,1170,590,330,175),
        n("maintenance","Vận hành & bảo trì","Yêu cầu · công việc · nghiệm thu","Gợi ý ưu tiên, nhắc hạn",5,790,590,330,175),
        n("receipts","Thu tiền & đối soát","Tiền nhận · cọc · công nợ","Gợi ý ghép, rà chênh lệch",6,410,590,330,175),
        n("insights","Hiệu quả & gia hạn","Khai thác · chi phí · kết thúc","Tổng hợp, nhắc hạn hợp đồng",7,30,590,330,175)
      ],
      edges:[
        e("assets","leads",'flow','',[],"r","l"),
        e("leads","offer",'flow','',[],"r","l"),
        e("offer","contract",'flow','',[],"r","l"),
        e("contract","charges",'flow','',[],"b","t"),
        e("charges","maintenance",'flow','',[],"l","r"),
        e("maintenance","receipts",'flow','',[],"l","r"),
        e("receipts","insights",'flow','',[],"l","r"),
        e('insights','offer','data','Gia hạn / khai thác lại',[[195,875],[1520,875],[1520,475],[955,475]],'b','b',[850,900])
      ]
    },
    "unesco-hotel-restaurant-ai": {
      ...common, theme:'emerald', title:"Quy trình UNESCO HOTEL & RESTAURANT AI",
      promise:"Đặt chỗ · Đón khách · Phục vụ · Đối soát · Cải thiện",
      nodes:[
        n("catalog","Danh mục & chính sách","Phòng · bàn · thực đơn · giá","Rà bảng giá, gợi ý nhu cầu",0,30,240,330,175),
        n("booking","Đặt phòng, bàn & tiệc","Thời gian · sức chứa · cọc","Rà xung đột, gợi ý lựa chọn",1,410,240,330,175),
        n("arrival","Đón khách & phục vụ","Lễ tân · tiếp nhận · phân công","Tóm tắt yêu cầu, nhắc chuẩn bị",2,790,240,330,175),
        n("rooms","Buồng phòng & dịch vụ","Dọn · kiểm tra · bảo trì","Gợi ý thứ tự, nhắc quá hạn",3,1170,240,330,175),
        n("pos","Nhà hàng, bếp & bar","Gọi món · chế biến · phục vụ","Nhắc món chậm, gom yêu cầu",4,1170,590,330,175),
        n("stock","Mua hàng & kho","Định lượng · hạn dùng · kiểm kê","Gợi ý mua, rà hao hụt",5,790,590,330,175),
        n("checkout","Thu ngân & trả phòng","Phòng · món · dịch vụ · cọc","Rà thiếu, nghi trùng, lệch ca",6,410,590,330,175),
        n("management","Quản trị & chăm sóc","Doanh thu · chi phí · phản hồi","Tổng hợp, gợi ý cải thiện",7,30,590,330,175)
      ],
      edges:[
        e("catalog","booking",'flow','',[],"r","l"),
        e("booking","arrival",'flow','',[],"r","l"),
        e("arrival","rooms",'flow','',[],"r","l"),
        e("rooms","pos",'flow','',[],"b","t"),
        e("pos","stock",'flow','',[],"l","r"),
        e("stock","checkout",'flow','',[],"l","r"),
        e("checkout","management",'flow','',[],"l","r"),
        e('stock','pos','data','Cấp nguyên liệu / đối chiếu',[[955,530],[1335,530]],'t','t',[1150,510])
      ]
    },
    'dich-vu-bao-ve': {
      ...common, theme:'emerald', title:'Quy trình điều hành dịch vụ bảo vệ',
      promise:'Đúng người · Đúng chốt · Có bằng chứng · Rõ trách nhiệm',
      nodes:[
        n('contract','Hợp đồng & mục tiêu','Chốt · định biên · nhiệm vụ','Rà yêu cầu, nhắc đầu vào thiếu',0,30,240,330,175),
        n('people','Nhân sự & đào tạo','Năng lực · lịch sẵn sàng','Gợi ý bố trí theo điều kiện',1,410,240,330,175),
        n('roster','Xếp ca & thay thế','Lịch trực · nhận lịch · dự phòng','Nhắc ca thiếu người, trùng lịch',2,790,240,330,175),
        n('checkin','Xác minh nhận ca','Tài khoản · chốt · thời điểm','Tổng hợp bằng chứng nhận ca',3,1170,240,330,175),
        n('duty','Trực chốt & tuần tra','Nhiệm vụ · nhật ký · hiện trường','Nhắc việc, tổng hợp báo cáo',4,1170,590,330,175),
        n('incident','Cảnh báo & xác minh','Rời khu vực · mất tín hiệu · sự cố','Gom cảnh báo, gợi ý ưu tiên',5,790,590,330,175),
        n('handover','Bàn giao & công','Tài sản · việc tồn · công cần duyệt','Rà thiếu bằng chứng, chênh lệch',6,410,590,330,175),
        n('report','Nghiệm thu & hiệu quả','Dịch vụ · chi phí · công nợ','Soạn báo cáo để người kiểm tra',7,30,590,330,175)
      ],
      edges:[
        e('contract','people'), e('people','roster'), e('roster','checkin'),
        e('checkin','duty','flow','Nhận đúng ca',[],'b','t',[1410,520]),
        e('duty','incident','data','Theo dõi / cần kiểm tra',[],'l','r',[1145,570]),
        e('incident','handover','flow','Đã xác minh',[],'l','r',[765,570]),
        e('handover','report','flow','Công đã duyệt',[],'l','r',[385,570]),
        e('incident','roster','return','Cần người thay → điều phối duyệt',[[955,510]],'t','b',[890,495]),
        e('duty','handover','flow','Bàn giao định kỳ',[[1335,850],[575,850]],'b','b',[955,875])
      ]
    },
    'thuong-mai': {
      ...common, theme:'gold', title:'Quy trình thương mại – bán lẻ có AI',
      promise:'Mua đúng · Bán tốt · Kiểm soát lãi lỗ',
      nodes:[
        n('buy','Mua hàng & NCC','Nhu cầu · báo giá · đơn mua','Gợi ý mua, so sánh báo giá',0,20,280,260,150),
        n('receive','Nhập hàng & kiểm tra','Số lượng · chất lượng · chứng từ','Rà lệch hàng nhận và đơn mua',1,320,280,250,150),
        n('stock','Kho hàng','Nhập · xuất · tồn theo mã hàng','Cảnh báo thiếu, tồn lâu',2,620,280,250,150),
        n('price','Giá bán & khuyến mại','Giá vốn · biên lợi nhuận · ưu đãi','Gợi ý giá và ưu đãi để duyệt',3,930,55,280,145),
        n('sell','Bán hàng đa kênh','Bán sỉ · cửa hàng · online','Hỗ trợ tư vấn, xử lý đơn',4,920,280,270,150),
        n('customer','Khách hàng','Mua tại quầy · nhận giao hàng','Hỗ trợ tra cứu, chăm sóc',4,1290,280,230,150),
        n('delivery','Soạn hàng & giao nhận','Soạn · đóng gói · giao hàng','Nhắc việc, cảnh báo trễ',4,1100,520,310,150),
        n('return','Đổi trả & kiểm tra','Kiểm tra hàng · duyệt hướng xử lý','Rà lý do; hoàn tiền sau phê duyệt',5,620,540,300,160),
        n('pay','Thu tiền & đối soát','Tiền mặt · thẻ · ngân hàng · COD','Khoanh vùng giao dịch lệch',6,1020,770,420,145),
        n('account','Kế toán & lãi lỗ','Doanh thu · giá vốn · chi phí · công nợ','Phân tích lãi lỗ theo hàng, kênh',7,500,770,420,145)
      ],
      edges:[
        e('buy','receive'), e('receive','stock','flow','Đạt',[],'r','l',[595,343]),
        e('stock','sell'), e('sell','customer','flow','Mua trực tiếp',[],'r','l',[1240,253]),
        e('price','sell','data','Đã phê duyệt',[],'b','t',[1150,239]),
        e('sell','delivery','flow','Đơn cần giao',[[1055,480],[1255,480]],'b','t',[1230,470]),
        e('delivery','customer','flow','',[[1450,595],[1450,465],[1405,465]],'r','b'),
        e('customer','return','return','Hàng trả lại',[[1405,460],[1515,460],[1515,725],[945,725],[945,620]],'b','r',[1320,715]),
        e('return','stock','return','Đủ điều kiện nhập lại',[[770,490],[745,490]],'t','b',[790,480]),
        e('sell','pay','data','Đơn bán + dữ liệu thu tiền',[[965,470],[965,730],[1125,730]],'b:0.167','t:0.25',[1155,750]),
        e('buy','account','data','Chứng từ mua',[[150,842]],'b','l',[285,832]),
        e('pay','account','data','',[],'l','r')
      ]
    },
    'cung-ung-ban-le': {
      ...common, theme:'blue', title:'Quy trình cung ứng & bán lẻ có AI',
      promise:'Dự báo · Cảnh báo · Đề xuất cho toàn chuỗi',
      nodes:[
        n('forecast','Dự báo nhu cầu','Dữ liệu bán hàng · tồn kho','Dự báo theo hàng và kênh',0,570,55,340,145),
        n('vendor','Nhà cung cấp','Nguồn hàng · điều kiện cung ứng','Tổng hợp thông tin để đánh giá',1,20,280,220,150),
        n('buy','Mua hàng','Nhu cầu · báo giá · đơn mua','Gợi ý mua, so sánh báo giá',1,270,280,220,150),
        n('receive','Nhận hàng & kiểm tra','Số lượng · chất lượng · chứng từ','Đối chiếu đơn mua, hàng nhận',2,520,280,220,150),
        n('warehouse','Kho trung tâm','Nhập · xuất · tồn theo mã hàng','Cảnh báo thiếu, tồn lâu',3,770,280,220,150),
        n('outlet','Cửa hàng / kênh online','Cửa hàng · website · sàn','Gợi ý phân bổ, hỗ trợ bán',4,1020,280,220,150),
        n('customer','Khách hàng','Mua trực tiếp · nhận giao hàng','Hỗ trợ tra cứu đơn và chăm sóc',5,1270,280,250,150),
        n('delivery','Đơn hàng & giao nhận','Soạn · đóng gói · giao hàng','Nhắc xử lý, cảnh báo trễ',5,1080,520,300,150),
        n('return','Hàng trả lại & kiểm tra','Kiểm tra · phân loại · chờ xử lý','Rà nguyên nhân, gợi ý xử lý',6,760,545,270,155),
        n('payment','Thanh toán & đối soát','Tiền mặt · thẻ · ngân hàng','Khoanh vùng giao dịch lệch',7,1080,780,420,135),
        n('account','Kế toán & công nợ','Doanh thu · chi phí · phải thu / trả','Đối chiếu, giải thích biến động',7,520,790,440,125)
      ],
      edges:[
        e('forecast','buy','flow','Đề xuất sau đối chiếu tồn',[[740,235],[380,235]],'b','t',[565,250]),
        e('vendor','buy'), e('buy','receive'), e('receive','warehouse','flow','Đạt',[],'r','l',[755,342]),
        e('warehouse','outlet'), e('outlet','customer','flow','Mua trực tiếp',[],'r','l',[1250,253]),
        e('outlet','delivery','flow','Đơn cần giao',[[1130,480],[1230,480]],'b','t',[1280,473]),
        e('delivery','customer','flow','',[[1440,595],[1440,465],[1395,465]],'r','b'),
        e('customer','return','return','Hàng trả lại',[[1395,465],[1510,465],[1510,725],[1045,725],[1045,622]],'b','r',[1350,714]),
        e('return','warehouse','return','Đủ điều kiện nhập lại',[[895,485],[880,485]],'t','b',[900,474]),
        e('outlet','payment','data','Đơn bán + dữ liệu thu tiền',[[1042,465],[1042,745],[1185,745]],'b:0.1','t:0.25',[1230,765]),
        e('buy','account','data','Chứng từ mua',[[380,852]],'b','l',[452,747]),
        e('payment','account','data','',[[1020,847],[1020,852]],'l','r')
      ]
    },
    'xay-dung': {
      ...common, theme:'green', title:'Quy trình quản lý xây dựng có AI',
      promise:'Phân tích · Cảnh báo · Đề xuất theo công trình',
      nodes:[
        n('owner','Chủ đầu tư','Yêu cầu · hồ sơ dự án','Tổng hợp yêu cầu cần làm rõ',0,20,280,210,150),
        n('quote','Dự toán / dự thầu','Khối lượng · đơn giá','Rà hồ sơ, đơn giá',0,270,280),
        n('contract','Hợp đồng & kế hoạch','Phạm vi · tiến độ · ngân sách','Rà điều khoản, gợi ý lịch',1,520,280),
        n('people','Nhân lực & máy thi công','Tổ đội · ca máy · thầu phụ','Gợi ý bố trí nguồn lực',3,770,55,240,140),
        n('work','Thi công','Công trình · hạng mục','Cảnh báo chậm, vượt dự toán',4,770,280),
        n('quality','Giám sát & nghiệm thu','Chất lượng · khối lượng theo đợt','Rà hồ sơ, nhắc điểm kiểm tra',5,1020,280),
        n('handover','Bàn giao & bảo hành','Hoàn công · bảo hành','Rà hồ sơ, nhắc hạn',6,1270,280,250,150),
        n('buy','Mua hàng & NCC','Báo giá · đơn mua · hóa đơn','So sánh, nhắc giao hàng',2,520,550,240,150),
        n('materials','Vật tư công trình','Nhập · xuất · tồn theo dự án','Cảnh báo thiếu, hao hụt',2,790,550,240,150),
        n('payment','Hồ sơ thanh toán','Theo đợt · tạm ứng · công nợ','Đối chiếu, rà hồ sơ',6,1270,550,250,150),
        n('account','Kế toán · giá thành công trình','Vật tư · nhân công · máy · thầu phụ','Đối chiếu chi phí, lệch dự toán',7,770,790,480,125)
      ],
      edges:[
        e('owner','quote'), e('quote','contract'), e('contract','work'), e('work','quality'),
        e('quality','handover','flow','Đạt',[],'r','l',[1255,343]),
        e('people','work','flow','',[],'b','t'),
        e('quality','work','control','Giám sát xuyên suốt thi công',[[1130,235],[960,235]],'t','t:0.86',[1130,223]),
        e('contract','buy','flow','Bổ sung phần thiếu / sau đối chiếu tồn',[],'b','t',[495,496]),
        e('buy','materials'), e('materials','work','flow','Cấp vật tư',[[910,485],[880,485]],'t','b',[870,528]),
        e('quality','work','return','Chưa đạt → khắc phục',[[1130,480],[960,480]],'b','b:0.86',[1110,501]),
        e('quality','payment','flow','Khối lượng theo đợt',[[1174,625]],'b:0.7','l',[1300,514]),
        e('buy','account','data','Chứng từ mua',[[640,745],[820,745]],'b','t:0.104',[690,765]),
        e('materials','account','data','Vật tư sử dụng',[],'b','t:0.292',[1015,752]),
        e('payment','account','data','Hồ sơ thanh toán',[[1395,745],[1170,745]],'b','t:0.833',[1310,765]),
        e('quote','account','data','Dự toán',[[380,852]],'b','l',[515,839]),
        e('contract','account','data','Hợp đồng / kế hoạch',[[542,480],[500,480],[500,770],[730,770],[730,815]],'b:0.1','l:0.172',[440,532])
      ]
    },
    'san-xuat': {
      ...common, theme:'emerald', title:'Quy trình quản lý sản xuất có AI',
      promise:'Phân tích · Cảnh báo · Đề xuất theo công đoạn',
      nodes:[
        n('customer','Khách hàng','Yêu cầu / quy cách','Tổng hợp yêu cầu sản phẩm',0,20,280,210,150),
        n('order','Bán hàng & đơn hàng','Giá · chính sách · báo giá','Gợi ý báo giá',0,270,280),
        n('plan','Kế hoạch sản xuất','Định mức · vật tư · năng lực','Rà vật tư, gợi ý lịch',1,520,280),
        n('people','Nhân sự','Kỹ năng · ca làm','Gợi ý phân công',4,770,55,240,140),
        n('work','Sản xuất','Công đoạn · bán thành phẩm','Cảnh báo chậm, hao hụt',4,770,280),
        n('quality','Kiểm soát chất lượng','Đo kiểm · đạt / chưa đạt','Gợi ý điểm cần kiểm tra',5,1020,280),
        n('finished','Kho thành phẩm','Tồn kho · lô · vị trí','Rà điều kiện giao hàng',6,1270,280,250,150),
        n('buy','Mua hàng & NCC','Báo giá · đơn mua · hóa đơn','So sánh, đối chiếu',2,520,550,240,150),
        n('raw','Kho nguyên liệu','Nguyên liệu · vật liệu tận dụng · vật tư phụ','Cảnh báo thiếu, tồn lâu',3,790,550,240,150),
        n('delivery','Xuất kho / giao hàng','Phiếu xuất · giao nhận','Nhắc lịch và hồ sơ',6,1270,550,250,150),
        n('account','Hóa đơn · kế toán · giá thành','Chứng từ · chi phí · công nợ','Đối chiếu, giải thích chênh lệch',7,770,790,480,125)
      ],
      edges:[
        e('customer','order'), e('order','plan'), e('plan','work'), e('work','quality'),
        e('quality','finished','flow','Đạt',[],'r','l',[1255,343]),
        e('people','work','flow','',[],'b','t'),
        e('plan','buy','flow','Bổ sung phần thiếu / sau đối chiếu tồn',[],'b','t',[495,496]),
        e('buy','raw'), e('raw','work','flow','Cấp vật tư',[[910,485],[880,485]],'t','b',[870,528]),
        e('quality','work','return','Chưa đạt → xử lý lại',[[1130,480],[960,480]],'b','b:0.86',[1110,501]),
        e('finished','delivery','flow','',[],'b','t'),
        e('buy','account','data','Chứng từ mua',[[640,745],[820,745]],'b','t:0.104',[690,765]),
        e('raw','account','data','Dữ liệu vật tư / chi phí',[],'b','t:0.292',[1010,752]),
        e('delivery','account','data','Thông tin giao nhận',[[1395,745],[1170,745]],'b','t:0.833',[1300,765]),
        e('order','account','data','Đơn hàng / công nợ',[[380,852]],'b','l',[515,839])
      ]
    }
  };
})();
