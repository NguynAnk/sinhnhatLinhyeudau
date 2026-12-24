/**
 * ============================================================================
 * CẤU HÌNH TRANG QUÀ GIÁNG SINH & SINH NHẬT 21 TUỔI CỦA LINH
 * ----------------------------------------------------------------------------
 * Anh có thể chỉnh sửa trực tiếp thời gian, lời chúc, ảnh điểm nhấn, danh sách
 * ảnh, 4 lá thư và 4 thẻ đặc quyền tại file này mà không cần đụng vào code lõi.
 * ============================================================================
 */

window.GIFT_CONFIG = {
  // 1. Mốc mở khóa duy nhất chuẩn ISO 8601: 00:00 ngày 25/12/2026 giờ Đức (= 06:00 sáng 25/12 giờ Việt Nam)
  deTargetTime: "2026-12-25T00:00:00+01:00", // 00:00 25/12 giờ Đức = 06:00 sáng 25/12 giờ Việt Nam

  // 2. Thông tin hiển thị ở Header & Đồng hồ đôi
  header: {
    eyebrow: "25 · 12 · 2005 — 25 · 12 · 2026",
    title: "Giáng Sinh An Lành & Tuổi 21, Linh nhé",
    subtitle: "Một món quà nhỏ gửi từ TP. Hồ Chí Minh sang Reutlingen, để dù cách nhau nửa vòng trái đất, em vẫn thấy có người luôn ở ngay cạnh.",
    bridgeText: "Cách nhau 6 tiếng, nhưng cùng hướng về em",
    vnLocation: {
      city: "TP. Hồ Chí Minh",
      country: "Việt Nam · UTC+7",
      timeZone: "Asia/Ho_Chi_Minh"
    },
    deLocation: {
      city: "Reutlingen",
      country: "Đức · UTC+1",
      timeZone: "Europe/Berlin"
    },
    countdownCard: {
      label: "Đếm ngược đến 00:00 ngày 25/12 tại Reutlingen",
      subLabel: "tức 06:00 sáng ngày 25/12 tại TP. Hồ Chí Minh",
      unlockedBadge: "Đã sang 00:00 ngày 25/12 bên em — Chúc mừng sinh nhật tuổi 21, Linh!"
    }
  },

  // 3. Nội dung khi chưa tới mốc 00:00 giờ Đức (trước 06:00 sáng 25/12 VN)
  waitingNotice: {
    badge: "Đang chờ khoảnh khắc 00:00 tại Reutlingen",
    title: "Em chịu khó chờ đến đúng 00:00 bên em nhé",
    message:
      "Đúng 00:00 ngày 25/12 tại Reutlingen (tức 06:00 sáng bên anh), hành trình 7 món quà Giáng Sinh & Tuổi 21 sẽ tự động mở khóa ngay trên trang này mà không cần tải lại. Em cứ vui Giáng Sinh thật ấm áp bên nhà dì, rồi đến đúng giao thừa sang tuổi 21 mình cùng mở từng món quà một nha!"
  },

  // 4. Ảnh điểm nhấn (Chân dung rõ mặt, ấm áp nhất)
  featuredPhoto: {
    src: "assets/photos/linh-01.jpg",
    alt: "Linh rạng rỡ trong không khí Giáng Sinh với ánh đèn vàng ấm áp",
    caption: "Món quà Giáng Sinh dịu dàng nhất mà Chúa gửi đến ngày 25/12"
  },

  birthdayPortrait: {
    src: "assets/photos/linh-04.jpg",
    alt: "Chân dung Linh tươi tắn đón tuổi 21",
    caption: "Chào tuổi 21 thật bình an và rực rỡ nhé, cô gái của anh"
  },

  // 5. Nội dung mở màn Chặng 1 (mở lúc 00:00 25/12 Đức = 06:00 sáng 25/12 VN)
  stage1: {
    badge: "Màn 1.1 · 00:00 tại Reutlingen",
    title: "Đã sang 00:00 ngày 25/12 bên em rồi, Linh ơi!",
    greetingParagraphs: [
      "Đúng khoảnh khắc đồng hồ ở Reutlingen điểm sang 00:00 ngày 25/12 — còn ở TP. Hồ Chí Minh lúc này là 6 giờ sáng — Linh chính thức bước sang tuổi 21 trong đêm Giáng Sinh thật đẹp.",
      "Mong rằng buổi tối Đêm Giáng Sinh bên nhà dì và gia đình vừa rồi của em đã thật ấm cúng, ngập tràn tiếng cười. Sau cả một năm tự lập nơi xa, vừa học vừa đi làm trực ca vất vả, em xứng đáng được đón tuổi 21 thật dịu dàng và nhẹ lòng.",
      "Phía trước là hành trình 7 món quà nhỏ anh gom góp gửi riêng cho em — mở lần lượt từng màn từ kỷ niệm Chặng 1 cho đến chiếc bánh kem thổi nến và bất ngờ ở Chặng 2. Em cứ từ từ mở từng món một nhé!"
    ],
    albumTitle: "Góc nhỏ lưu giữ nụ cười của em",
    albumSubtitle:
      "Chưa có bức ảnh nào hai đứa đứng chung một khung hình ngoài đời, nhưng mỗi tấm ảnh em gửi và mỗi lần gọi video qua màn hình đều là những kỷ niệm anh nâng niu.",
    initialVisiblePhotos: 12
  },

  // 6. Media tùy chọn (nếu có assets/bg-music.mp3 sẽ ưu tiên phát MP3; mặc định dùng nhạc nền YouTube chính thức)
  media: {
    videoSrc: "assets/video-recap.mp4",
    videoTitle: "Thước phim kỷ niệm mùa đông",
    videoSubtitle: "Một đoạn phim nhỏ anh gom góp gửi riêng cho em trong đêm Giáng Sinh.",
    videoPlaceholderTitle: "Thước phim Giáng Sinh đang chờ ngày kể tiếp",
    videoPlaceholderText:
      "Dù lúc này chưa thể nắm tay em đi giữa trời đông Reutlingen, nhưng từng cuộc gọi video, từng nụ cười của em phía trên đã là thước phim ấm áp nhất năm nay với anh rồi.",
    musicSrc: "assets/bg-music.mp3",
    musicYoutubeId: "3KakOqfMKbk",
    musicTitle: "để dành cho em",
    musicArtist: "Dangrangto",
    musicLabel: "để dành cho em",
    birthdaySongSrc: "assets/audio/hat-mung-sinh-nhat.m4a",
    birthdaySongTitle: "Anh hát chúc mừng sinh nhật tuổi 21 của em",
    birthdaySongHint: "Bấm nghe lúc nến đang sáng hoặc nghe ngay sau khi thổi tắt nến nhé"
  },

  // 7. Toàn bộ 80 ảnh hợp lệ đã tối ưu trong assets/photos/
  // category: "snow" (Chiều tuyết 24/12) | "portrait" (Nét riêng của em) | "videocall" (Những lần gọi video)
  // aspect (tùy chọn): "wide" cho ảnh ngang để không cắt mất chi tiết hai bên
  // position (tùy chọn): "center" để căn giữa khung hình khi cần
  photos: [
    {
      src: "assets/photos/linh-01.jpg",
      caption: "Giữa ánh đèn vàng ấm áp, em đúng là món quà Giáng Sinh đẹp nhất.",
      alt: "Linh đội chiếc băng đô cây thông nhỏ dưới ánh đèn vàng Giáng Sinh",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-02.jpg",
      caption: "Hai bàn tay ở hai đầu nỗi nhớ, ghép lại vẫn tròn một trái tim.",
      alt: "Hai bàn tay của Linh và Nguyên Anh ghép thành hình trái tim qua màn hình gọi video",
      category: "videocall",
      aspect: "wide"
    },
    {
      src: "assets/photos/linh-60.jpg",
      caption: "Chiều 24/12 đi trượt tuyết bên Đức — trùm mũ áo phao nâu giữa rừng thông tuyết trắng mà xinh như tranh vẽ.",
      alt: "Linh trùm mũ áo phao nâu nghiêng đầu xinh xắn giữa nền núi tuyết và rừng thông",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-61.jpg",
      caption: "Chiếc khăn cổ anh tặng trước lúc em lên máy bay sang Đức, chiều 24/12 vẫn theo em lên tận núi tuyết trắng — nhìn thấy mà ấm lòng quá chừng.",
      alt: "Linh quàng chiếc khăn cổ caro đỏ Nguyên Anh tặng đứng giữa nền tuyết trắng và núi rừng mùa đông",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-62.jpg",
      caption: "Nụ cười rạng rỡ trên sườn tuyết chiều trước ngày sinh nhật — nhìn em vui thế này anh cũng thấy ấm lây.",
      alt: "Linh cười tươi rạng rỡ trên sườn núi phủ tuyết trắng trong áo phao nâu",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-63.jpg",
      caption: "Góc cận mặt giữa trời tuyết trắng xóa, ánh nhìn dịu dàng đến nao lòng.",
      alt: "Chân dung cận mặt Linh trùm mũ áo phao nâu giữa khung cảnh núi tuyết",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-03.jpg",
      caption: "Nụ cười rạng rỡ này đủ xua tan hết mệt mỏi của cả một ngày dài.",
      alt: "Linh cười thật tươi trong cuộc gọi video ấm áp",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-04.jpg",
      caption: "Nét dịu dàng và bình yên mà anh luôn nhớ mỗi khi nghĩ về em.",
      alt: "Chân dung Linh tươi tắn trong chiếc áo sơ mi kẻ sọc",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-05.jpg",
      caption: "Chiếc áo len đỏ rượu trầm ấm, hợp với mùa đông và hợp với em lắm.",
      alt: "Linh mặc áo len màu đỏ rượu trầm thanh lịch",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-06.jpg",
      caption: "Quấn thật kỹ chiếc khăn anh tặng trước ngày em bay sang Đức nhé — trời lạnh mấy cũng để nó thay anh giữ ấm cho em.",
      alt: "Linh quấn chiếc khăn cổ caro đỏ Nguyên Anh tặng trong cuộc gọi video mùa đông",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-07.jpg",
      caption: "Trời tối lạnh rồi mà nhìn em giữa ánh đèn vẫn thấy ấm lòng lạ thường.",
      alt: "Linh mặc áo ấm giữa buổi tối mùa đông có ánh đèn vàng phía sau",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-08.jpg",
      caption: "Chưa chụp chung được ngoài đời, nên mình cứ cười chung qua màn hình trước đã.",
      alt: "Linh và Nguyên Anh cùng cười tươi trong cuộc gọi video",
      category: "videocall",
      aspect: "wide"
    },
    {
      src: "assets/photos/linh-09.jpg",
      caption: "Một vạt nắng ấm ghé qua, làm sắc áo đỏ của em càng thêm rực rỡ.",
      alt: "Linh mặc áo khoác đỏ dưới ánh nắng dịu nhẹ",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-10.jpg",
      caption: "Cái nháy mắt ngại ngùng này nhìn bao nhiêu lần anh vẫn thấy dễ thương.",
      alt: "Linh nháy mắt và che nhẹ nụ cười thật dễ thương",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-11.jpg",
      caption: "Gửi em một trái tim nhỏ xuyên qua màn hình và xuyên qua 6 tiếng lệch múi giờ.",
      alt: "Bàn tay thả tim hướng về Linh trên màn hình gọi video",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-12.jpg",
      caption: "Áo len dày quấn thêm chiếc khăn kỷ niệm hôm chia xa — em giữ gìn cẩn thận thế này làm anh xúc động lắm.",
      alt: "Linh chụp gương trong áo len tối màu và chiếc khăn cổ đỏ Nguyên Anh tặng",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-13.jpg",
      caption: "Chỉ cần thấy em cười tươi thế này, thức khuya thêm chút nữa anh cũng vui.",
      alt: "Linh cười rạng rỡ trong cuộc gọi video buổi tối",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-14.jpg",
      caption: "Một chút tinh nghịch rất riêng của cô gái tuổi 21.",
      alt: "Linh nháy mắt tinh nghịch trong chiếc áo khoác thể thao",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-15.jpg",
      caption: "Bầu trời mùa đông trong xanh, còn em thì mặc áo phao trắng ấm ơi là ấm.",
      alt: "Linh mặc áo phao trắng dưới bầu trời xanh trong cuộc gọi video",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-16.jpg",
      caption: "Ánh mắt trong trẻo và nụ cười mỉm nhẹ — bình yên đến lạ.",
      alt: "Chân dung cận mặt Linh mỉm cười nhẹ trong áo hoodie xám",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-17.jpg",
      caption: "Đội thêm bạn ếch xanh nhỏ trên đầu, đáng yêu hết phần người khác rồi.",
      alt: "Linh đội chú ếch bông xanh nhỏ trên đầu khi gọi video",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-18.jpg",
      caption: "Đơn giản trong chiếc áo nỉ xám thôi mà vẫn toát lên nét dịu dàng khó tả.",
      alt: "Linh mặc áo hoodie xám với mái tóc dài mềm mại",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-19.jpg",
      caption: "Chữ V nhẹ nhàng trước gương — một khoảnh khắc đời thường thật trong lành.",
      alt: "Linh giơ tay chữ V chụp trước gương",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-20.jpg",
      caption: "Đi đâu em cũng mang theo chiếc khăn anh tặng cho đỡ lạnh — ở đầu dây bên này anh duyệt đồ mà thấy thương gì đâu.",
      alt: "Linh mặc đồ mùa đông quấn chiếc khăn đỏ Nguyên Anh tặng trong cuộc gọi video",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-21.jpg",
      caption: "Góc nghiêng dịu dàng, nhìn mãi vẫn thấy tim mình mềm lại.",
      alt: "Linh chống cằm nhẹ với mái tóc dài uốn sóng",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-22.jpg",
      caption: "Ba biểu cảm nối tiếp nhau, tấm nào cũng có ngôi sao nhỏ sáng giống em.",
      alt: "Khung ghép ba bức ảnh dễ thương của Linh có hình sao và trái tim nhỏ",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-23.jpg",
      caption: "Bắt lấy gương mặt nhỏ xíu này qua màn hình, ước gì có thể nựng má em thật.",
      alt: "Bàn tay trêu nhẹ gương mặt Linh qua màn hình gọi video",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-24.jpg",
      caption: "Mái tóc ngắn gọn gàng làm em trông vừa năng động vừa rất duyên.",
      alt: "Linh tóc ngắn chụp gương trong chiếc áo khoác trắng xanh",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-25.jpg",
      caption: "Chống cằm nhìn thẳng ống kính thế này là muốn anh nhớ em nhiều hơn đúng không?",
      alt: "Linh chống cằm nhìn dịu dàng trong áo khoác thể thao",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-26.jpg",
      caption: "Kéo cổ áo thật cao cho đỡ lạnh, chỉ để lộ đôi mắt tròn thương lắm.",
      alt: "Linh kéo cao cổ áo phao giữ ấm khi gọi video ngoài trời",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-27.jpg",
      caption: "Vẻ điềm tĩnh rất chín chắn của cô gái đang tự mình trưởng thành nơi xa.",
      alt: "Chân dung Linh mặc áo hoodie xám với ánh nhìn điềm tĩnh",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-28.jpg",
      caption: "Ánh sáng nhẹ, nét mặt thanh tú — một khoảnh khắc rất đáng để giữ lại.",
      alt: "Linh tóc ngắn chống cằm trong ánh sáng tự nhiên",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-29.jpg",
      caption: "Hai khung hình nắng chiếu dịu nhẹ, khung nào trông em cũng thật rạng ngời.",
      alt: "Ảnh ghép hai khung hình Linh dưới ánh nắng ấm",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-30.jpg",
      caption: "Nâng niu em từ xa — dù chỉ qua mặt kính màn hình thôi mà vẫn thấy gần lắm.",
      alt: "Bàn tay nâng nhẹ khung hình Linh trong cuộc gọi video",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-31.jpg",
      caption: "Ánh nhìn hiền khô, chỉ cần thấy là mọi lo âu ngoài kia tự nhiên lắng xuống.",
      alt: "Chân dung cận mặt Linh mặc áo sơ mi sọc dịu dàng",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-32.jpg",
      caption: "Ủ mình trong chiếc áo phao kem ấm áp, nhìn em bé nhỏ mà thương gì đâu.",
      alt: "Linh mặc áo phao màu kem ấm áp",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-33.jpg",
      caption: "Những tối hai đứa cuộn chăn nói đủ chuyện trên trời dưới biển cùng nhau.",
      alt: "Linh đắp chăn vàng ấm áp khi gọi video buổi tối",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-34.jpg",
      caption: "Đội mũ lưỡi trai trắng nhìn vừa cá tính vừa dễ thương không chịu nổi.",
      alt: "Linh đội mũ lưỡi trai trắng chụp trước gương",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-35.jpg",
      caption: "Trùm mũ áo khoác kín mít chống gió lạnh, biểu cảm cưng xỉu luôn.",
      alt: "Linh trùm mũ áo khoác ấm ngoài trời mùa đông",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-36.jpg",
      caption: "Cuộc gọi muộn thật êm — chẳng cần nói nhiều, nhìn nhau bình yên thế là đủ.",
      alt: "Linh mỉm cười nhẹ trong cuộc gọi video ánh đèn ấm",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-37.jpg",
      caption: "Một tấm ảnh trước gương thật tự nhiên, giản dị mà cuốn hút.",
      alt: "Linh mặc áo hoodie xám chụp trước gương",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-38.jpg",
      caption: "Nét mềm mại rất thư thái sau những giờ học và đi làm bận rộn.",
      alt: "Linh tựa má lên tay với biểu cảm thư thái",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-39.jpg",
      caption: "Ánh chiều vàng hắt nhẹ qua phòng, bình yên như một lời chúc ngủ ngon.",
      alt: "Linh trong cuộc gọi video với ánh nắng chiều ấm áp",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-40.jpg",
      caption: "Gọn gàng, năng động và luôn giữ nét chỉn chu của riêng em.",
      alt: "Linh chụp toàn thân trước gương với áo khoác xám và quần jean",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-41.jpg",
      caption: "Kiểu tóc ngắn này làm nổi bật đôi mắt sáng và nụ cười hiền của em.",
      alt: "Chân dung cận mặt Linh tóc ngắn trong áo phông xám",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-42.jpg",
      caption: "Kéo khóa áo lên tận mũi thế này chắc bên em hôm đó lạnh lắm nhỉ.",
      alt: "Linh kéo cao khóa áo phao giữ ấm khi gọi video",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-43.jpg",
      caption: "Mái tóc dài bồng bềnh và ánh nhìn ấm áp rất riêng của Linh.",
      alt: "Chân dung Linh tóc dài mặc áo phông xám",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-44.jpg",
      caption: "Nghiêng đầu chống cằm nhẹ nhàng — lưu lại để mỗi lúc nhớ em lại mở ra ngắm.",
      alt: "Linh nghiêng đầu chống cằm trong ánh đèn ấm",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-45.jpg",
      caption: "Những phút trò chuyện yên ả cuối ngày, nghe giọng em là anh yên tâm ngủ ngon.",
      alt: "Cuộc gọi video dịu dàng buổi tối của hai đứa",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-46.jpg",
      caption: "Áo phông trắng đơn giản, tóc buông tự nhiên — nét đẹp không cần cầu kỳ.",
      alt: "Linh mặc áo phông trắng với mái tóc dài tự nhiên",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-47.jpg",
      caption: "Tươi tắn và gọn gàng, lúc nào cũng mang lại cảm giác dễ chịu.",
      alt: "Linh tóc ngắn mặc áo khoác nỉ màu kem",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-48.jpg",
      caption: "Lấp ló sau góc chăn buồn ngủ mà vẫn cố trò chuyện với anh thêm một chút.",
      alt: "Linh lấp ló sau góc chăn ấm trong cuộc gọi video muộn",
      category: "videocall"
    },
    {
      src: "assets/photos/linh-49.jpg",
      caption: "Mới ngủ dậy còn chưa tỉnh ngủ mà vẫn đáng yêu quá nè.",
      alt: "Linh mới ngủ dậy còn chưa tỉnh ngủ thật đáng yêu",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-50.jpg",
      caption: "Đôi mắt trong veo luôn làm anh muốn bảo vệ và che chở thật nhiều.",
      alt: "Ảnh cận mặt Linh mặc áo kẻ sọc với đôi mắt sáng",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-51.jpg",
      caption: "Một buổi tối êm đềm dưới ánh đèn nhỏ — mong em luôn giữ được sự an yên này.",
      alt: "Linh tựa má lên tay dưới ánh đèn phòng dịu nhẹ",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-52.jpg",
      caption: "Nghiêng nhẹ một góc, vẫn là cô gái làm anh mỉm cười mỗi ngày.",
      alt: "Linh chụp cận mặt trong chiếc áo khoác thể thao",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-53.jpg",
      caption: "Khoảnh khắc tĩnh lặng cuối ngày, bình dị mà rất đỗi thân thương.",
      alt: "Chân dung Linh tóc dài buổi tối",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-54.jpg",
      caption: "Nét dễ thương tự nhiên, không cần tạo dáng cầu kỳ vẫn thật đẹp.",
      alt: "Linh nghiêng nhẹ đầu trong chiếc áo khoác nỉ sáng màu",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-55.jpg",
      caption: "Một góc tối yên bình, chúc em mọi đêm ở nơi xa đều ngủ thật sâu giấc.",
      alt: "Chân dung dịu dàng buổi tối của Linh",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-56.jpg",
      caption: "Đôi mắt dịu dàng nhìn về phía trước — cầu mong tuổi 21 đón em bằng thật nhiều ơn lành.",
      alt: "Ảnh cận mặt ấm áp của Linh",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-57.jpg",
      caption: "Dù ở góc chụp nào, em vẫn luôn là cô gái anh thương nhất.",
      alt: "Ảnh cận mặt đáng yêu của Linh",
      category: "portrait"
    },
    {
      src: "assets/photos/linh-58.jpg",
      caption: "Đêm em khóc khi nghe anh kể về những tổn thương cũ, thương anh, trách thay anh và mong đưa anh đi thật xa khỏi thế giới đáng ghét ấy. Anh sẽ chẳng bao giờ quên tấm lòng và giọt nước mắt của em.",
      alt: "Khoảnh khắc Linh rơi nước mắt vì thương và đồng cảm với quá khứ của Nguyên Anh trong cuộc gọi video",
      category: "videocall",
      position: "center"
    },
    {
      src: "assets/photos/linh-59.jpg",
      caption: "Khoảnh khắc mới tinh: cuốn lô tóc, chăm chú make up chuẩn bị đi chơi — góc nghiêng thôi mà cũng xinh ơi là xinh.",
      alt: "Linh cuốn lô tóc và chăm chú trang điểm chuẩn bị đi chơi trong cuộc gọi video",
      category: "videocall",
      position: "center"
    },
    {
      src: "assets/photos/linh-64.jpg",
      caption: "Nghiêng đầu tinh nghịch cùng chiếc khăn anh tặng giữa trời đông đầy tuyết — như thể anh cũng đang đi chơi cùng em vậy.",
      alt: "Linh nghiêng đầu tươi tắn với chiếc khăn cổ đỏ Nguyên Anh tặng trên nền núi tuyết",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-65.jpg",
      caption: "Hai tay giữ mũ áo phao vừa đáng yêu vừa tinh nghịch giữa rừng thông phủ tuyết.",
      alt: "Linh đưa hai tay giữ mũ áo phao nâu dễ thương giữa nền tuyết trắng",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-66.jpg",
      caption: "Một nụ cười khẽ dưới vòm mũ ấm áp — trời có lạnh mấy cũng chẳng ngăn được nét rạng ngời của em.",
      alt: "Linh mỉm cười nhẹ nhìn lên trong chiếc áo phao nâu có mũ giữa trời tuyết",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-67.jpg",
      caption: "Góc nghiêng bình yên giữa núi tuyết mùa đông, đẹp như một thước phim Giáng Sinh.",
      alt: "Góc nghiêng dịu dàng của Linh trong áo phao nâu trước rừng thông phủ tuyết",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-68.jpg",
      caption: "Giữa khoảng trời tuyết trắng mênh mông, thấy em vẫn quàng kỹ chiếc khăn anh gửi hôm chia xa mà thương em biết bao nhiêu.",
      alt: "Linh quàng chiếc khăn cổ đỏ Nguyên Anh tặng đứng giữa cánh đồng tuyết trắng và núi cao",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-69.jpg",
      caption: "Rụt tay vào áo cho đỡ lạnh mà biểu cảm vẫn cưng hết nấc luôn.",
      alt: "Linh co tay giữ ấm trong chiếc áo phao nâu lớn giữa nền tuyết",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-70.jpg",
      caption: "Lấp ló dưới chiếc mũ áo phao to sụ, trông em nhỏ nhắn dễ thương gì đâu.",
      alt: "Linh cúi nhẹ mặt dưới mũ áo phao nâu lớn giữa tuyết trắng",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-71.jpg",
      caption: "Chiều 24/12 đi chơi trượt tuyết thật vui — nhìn nụ cười hiền này anh chỉ mong em luôn hạnh phúc như thế.",
      alt: "Linh mỉm cười nhẹ nhàng trên triền dốc tuyết trắng",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-72.jpg",
      caption: "Sải bước giữa nền tuyết trắng xóa, cô gái tuổi 21 thật tự do và rạng rỡ.",
      alt: "Linh bước đi tự nhiên trên nền tuyết trắng với nền núi cao phía sau",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-73.jpg",
      caption: "Đứng ngay ngắn giữa rừng thông tuyết trắng — một tấm ảnh mùa đông quá đỗi trong trẻo.",
      alt: "Linh mặc áo phao nâu và quần jean đứng giữa khung cảnh núi tuyết",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-74.jpg",
      caption: "Ngắm nhìn triền tuyết rộng mở trước mắt, bình yên như chính tâm hồn em.",
      alt: "Linh đứng nghiêng ngắm nhìn khung cảnh núi tuyết trắng xóa",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-75.jpg",
      caption: "Giữ chặt cổ áo cho ấm nhé — mùa đông bên đó lạnh lắm, nhớ chăm sóc bản thân thật kỹ nha em.",
      alt: "Linh giữ cổ áo phao nâu đứng giữa nền tuyết trắng",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-76.jpg",
      caption: "Đưa tay chỉnh lại chiếc mũ áo giữa gió đông — tự nhiên mà cuốn hút lạ thường.",
      alt: "Linh đưa tay chỉnh mũ áo phao giữa nền rừng thông phủ tuyết",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-77.jpg",
      caption: "Núi tuyết hùng vĩ phía sau cũng chỉ làm nền cho nét xinh xắn của cô gái anh thương.",
      alt: "Linh đứng thư thái giữa không gian núi tuyết mùa đông",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-78.jpg",
      caption: "Say sưa chụp lại khung cảnh tuyết đẹp — còn anh thì chỉ muốn lưu lại khoảnh khắc chụp em thôi.",
      alt: "Linh giơ máy ảnh chụp lại khung cảnh núi tuyết xung quanh",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-79.jpg",
      caption: "Quay lại một nhịp giữa buổi chiều đi chơi tuyết — khoảnh khắc đời thường mà đẹp xao xuyến.",
      alt: "Linh cầm điện thoại xoay người nhẹ giữa khung cảnh tuyết trắng",
      category: "snow",
      position: "center"
    },
    {
      src: "assets/photos/linh-80.jpg",
      caption: "Khép lại buổi chiều tuyết 24/12 thật đẹp — chúc cho tuổi 21 của em sẽ có thêm thật nhiều chuyến đi vui như hôm nay.",
      alt: "Linh đứng yên bình trên triền tuyết trắng nhìn về phía dãy núi mùa đông",
      category: "snow",
      position: "center"
    }
  ],

  // 8. Bốn phong bì số (Chặng 1 mở 2 thư đầu, Chặng 2 mở 2 thư sau)
  envelopes: [
    {
      id: "env-shift",
      stage: 1,
      sealLabel: "01",
      tag: "Dành cho những ca trực mệt",
      title: "Mở ra khi em vừa tan ca trực mệt nhoài",
      preview: "Gửi cô điều dưỡng nhỏ kiên cường của anh — hôm nay em đã vất vả nhiều rồi...",
      voiceSrc: "assets/audio/thu-01.m4a",
      voiceLabel: "Nghe giọng anh đọc bức thư số 1",
      salutation: "Linh thương của anh,",
      paragraphs: [
        "Nếu em đang mở lá thư này sau một ca trực dài, việc đầu tiên anh muốn em làm là đặt điện thoại xuống vài giây, thả lỏng hai vai và thở ra một hơi thật sâu nhé.",
        "Anh biết học và làm điều dưỡng ở Đức chưa bao giờ là chuyện nhẹ nhàng. Vừa chạy ca, vừa đi học, vừa chăm lo từng việc nhỏ cho người khác, lại còn tự quán xuyến cuộc sống một mình giữa trời đông lạnh. Đôi khi anh ở xa chỉ biết lắng nghe em kể qua màn hình mà thương em vô cùng.",
        "Em lúc nào cũng mạnh mẽ và cố gắng không làm ai lo, nhưng trước mặt anh, em được phép mệt, được phép than thở và chẳng cần gồng lên chút nào cả. Bây giờ em nhớ uống một cốc nước ấm, ăn chút gì đó dễ tiêu rồi nghỉ ngơi sớm nha.",
        "Cảm ơn em vì công việc đầy tử tế mà em đang làm mỗi ngày. Dù ngoài kia có bận rộn đến đâu, cuối ngày luôn có anh ở đây, kiên nhẫn nghe em kể hết mọi chuyện."
      ],
      closing: "Thương em thật nhiều,",
      signature: "Nguyên Anh"
    },
    {
      id: "env-homesick",
      stage: 1,
      sealLabel: "02",
      tag: "Một cái ôm từ TP. Hồ Chí Minh",
      title: "Mở ra khi em thấy nhớ nhà",
      preview: "Gửi sang Reutlingen một cái ôm thật chặt giữa mùa đông...",
      voiceSrc: "assets/audio/thu-02.m4a",
      voiceLabel: "Nghe giọng anh đọc bức thư số 2",
      salutation: "Gửi em giữa mùa đông Reutlingen,",
      paragraphs: [
        "Những dịp lễ cuối năm, nhất là Giáng Sinh và sinh nhật, ai đi xa cũng dễ chạnh lòng nhớ gia đình, nhớ không khí ấm áp quen thuộc ở nhà. Anh biết em thương mẹ rất nhiều và lúc nào cũng nghĩ cách phụ giúp, lo lắng cho mẹ từ xa.",
        "Giáng Sinh này em có nhà dì và gia đình bên đó quây quần, anh mong căn nhà luôn đầy ắp tiếng cười, mùi đồ ăn ấm nóng và cảm giác được yêu thương để em vơi đi phần nào nỗi nhớ nhà.",
        "Còn nếu có khoảnh khắc nào em chợt thấy trống trải giữa trời đông xa xứ, hãy nhớ rằng cách em 6 tiếng đồng hồ vẫn có một người luôn hướng về em mỗi ngày. Em chưa bao giờ phải bước đi một mình cả.",
        "Gửi sang Reutlingen một cái ôm thật chặt từ Sài Gòn. Cứ gọi hoặc nhắn cho anh bất cứ lúc nào em muốn nghe giọng quen thuộc nhé."
      ],
      closing: "Luôn ở ngay đây với em,",
      signature: "Nguyên Anh"
    },
    {
      id: "env-prayer",
      stage: 2,
      sealLabel: "03",
      tag: "Lời cầu nguyện tuổi 21",
      title: "Mở ra khi em cần một lời cầu nguyện bình an",
      preview: "Một lời cầu nguyện nhỏ, dịu dàng dâng lên Chúa cho tuổi 21 của em...",
      voiceSrc: "assets/audio/thu-03.m4a",
      voiceLabel: "Nghe giọng anh đọc lời cầu nguyện",
      salutation: "Linh yêu quý của anh,",
      paragraphs: [
        "Tối nào trước khi ngủ anh cũng thầm cầu nguyện cho em. Anh vẫn luôn biết ơn vì dù em theo Công Giáo còn anh theo Tin Lành, hai đứa mình chưa bao giờ để sự khác biệt làm khoảng cách, mà luôn chọn tôn trọng, lắng nghe và thương nhau thật tử tế trước mặt Chúa.",
        "Bước sang ngày 25/12 hôm nay, anh xin dâng lên Chúa lời cảm tạ thật lòng: cảm ơn Chúa vì 21 năm trước Ngài đã ban Linh đến với thế giới này như một món quà Giáng Sinh quý giá, và cho hai đứa có cơ hội đồng hành cùng nhau.",
        "Xin Chúa luôn ở bên gìn giữ em nơi đất khách, ban cho em sức khỏe thật dẻo dai qua những ngày mùa đông giá lạnh và những ca trực vất vả. Xin Chúa đổ đầy bình an trong lòng em, nâng đỡ gia đình em, và dẫn dắt từng bước đi trong tuổi 21 của em được trọn vẹn phước hạnh và ơn lành.",
        "Bất cứ khi nào lòng em có chút lo lắng, cứ nhắm mắt lại và nhớ rằng em luôn được Chúa yêu thương, và luôn có anh cùng cầu nguyện với em mỗi tối."
      ],
      closing: "Bình an của Chúa luôn ở cùng em,",
      signature: "Nguyên Anh"
    },
    {
      id: "env-effort",
      stage: 2,
      sealLabel: "04",
      tag: "Lời hứa âm thầm từ Sài Gòn",
      title: "Mở ra khi em tò mò anh đang cố gắng vì điều gì",
      preview: "Về những ngày anh miệt mài học tập ở TP. Hồ Chí Minh và câu hỏi ngày trước của em...",
      voiceSrc: "assets/audio/thu-04.m4a",
      voiceLabel: "Nghe giọng anh đọc bức thư số 4",
      salutation: "Gửi cô gái anh luôn hướng về,",
      paragraphs: [
        "Anh vẫn nhớ lần em nhẹ nhàng hỏi anh rằng liệu sau này anh có muốn sang Đức không. Câu hỏi đó anh không xem là lời nói vui thoảng qua, mà giữ rất kỹ trong lòng làm động lực cho mình mỗi ngày.",
        "Bây giờ anh mới 20 tuổi, vẫn đang là cậu sinh viên năm 3 ngành IoT và Kỹ thuật Máy tính tại TP. Hồ Chí Minh. Anh không muốn hứa suông những điều quá lớn lao khi bản thân chưa đủ vững. Thay vào đó, cách anh thương em thiết thực nhất lúc này là tập trung học cho thật chắc, rèn nghề cho thật giỏi và từng bước xây dựng nền tảng vững vàng cho tương lai của mình.",
        "Mỗi năm mình chỉ gặp nhau vỏn vẹn hai ba tuần khi em về Việt Nam, nên anh càng trân quý thời gian hiện tại để chuẩn bị thật tốt — để mai này nếu có cơ hội bước sang Đức gặp em, anh có thể đứng cạnh em bằng sự tự tin, trưởng thành và đủ sức che chở cho em.",
        "Cảm ơn em đã kiên nhẫn, bao dung và luôn đồng hành với anh trên hành trình này. Cứ vững tâm ở bên đó em nhé, anh ở đây vẫn đang cố gắng từng ngày vì hai đứa mình."
      ],
      closing: "Hẹn một tương lai thật gần bên em,",
      signature: "Nguyên Anh"
    }
  ],

  // 9. Nội dung Chặng 2 (00:00 25/12 Đức = 06:00 25/12 VN)
  stage2: {
    badge: "Chặng 2 · 00:00 tại Reutlingen",
    title: "Chúc mừng sinh nhật tuổi 21, Linh!",
    subtitle:
      "Đúng nửa đêm Giáng Sinh bên em rồi. Nhắm mắt lại, gửi gắm một điều ước thật đẹp cho tuổi mới rồi thổi tắt nến nhé!",
    cakePrompt: "Nhắm mắt ước một điều thật đẹp cho tuổi 21 nhé...",
    blownTitle: "Điều ước tuổi 21 đã được gửi đi!",
    blownMessage:
      "Chúc mừng Linh chính thức bước sang tuổi 21 thật rạng rỡ! Cầu chúc Chúa ban thật nhiều sức khỏe, bình an, niềm vui và mọi ơn lành xuống trên em trong năm mới của cuộc đời.",
    envelopesTitle: "Hai phong thư dành riêng cho tuổi 21",
    envelopesSubtitle: "Mở khóa đúng khoảnh khắc em chính thức sang tuổi mới tại Đức.",
    vouchersTitle: "4 Phiếu Đặc Quyền — Trọn 3 Tuần Hẹn Gặp Lại",
    vouchersSubtitle:
      "Chạm vào từng tấm thẻ để lật mặt sau và lưu vào túi kỷ niệm. Không chỉ 1 lần — cả 3 tuần năm sau em về Việt Nam và mỗi ngày bên nhau, thẻ nào cũng có hiệu lực không giới hạn!"
  },

  // 10. Bộ 4 Phiếu Đặc Quyền lật thẻ 3D (dùng mỗi ngày suốt 3 tuần về VN & trọn đời không giới hạn)
  vouchers: [
    {
      id: "voucher-food",
      number: "No. 01",
      icon: "utensils",
      frontTitle: "Chở em đi ăn ngon mỗi ngày",
      frontSub: "Trọn 3 tuần em về Việt Nam — anh bao trọn không giới hạn",
      backTitle: "Ăn thả ga suốt 3 tuần về nhà",
      backDesc:
        "Không chỉ một bữa, mà ngày nào trong suốt 3 tuần em về Việt Nam anh cũng sẵn sàng chở em đi ăn mọi món em thèm — từ quán quen lề đường đến tiệm ngon em thích, anh lo trọn gói không giới hạn số lần.",
      validity: "Dùng mỗi ngày suốt 3 tuần em về VN"
    },
    {
      id: "voucher-saigon",
      number: "No. 02",
      icon: "scooter",
      frontTitle: "Chở em đi chơi & hóng gió khắp Sài Gòn",
      frontSub: "Tài xế riêng túc trực mỗi ngày theo nhịp em thích",
      backTitle: "Đi chơi mọi lúc em muốn",
      backDesc:
        "Cả 3 tuần em về, anh làm tài xế riêng chở em đi chơi, đi dạo hóng gió khắp các con đường Sài Gòn, ghé bất cứ góc quán hay điểm hẹn nào em muốn mà chẳng cần vội vã.",
      validity: "Không giới hạn số buổi · Em rảnh là mình đi"
    },
    {
      id: "voucher-listen",
      number: "No. 03",
      icon: "headphones",
      frontTitle: "Lắng nghe em tâm sự mỗi ngày",
      frontSub: "Bất kể lệch 6 tiếng hay lúc hai đứa ở cạnh nhau",
      backTitle: "Đường dây ưu tiên luôn mở vì em",
      backDesc:
        "Không chỉ một lần mà là mỗi ngày — dù đang xa nhau 6 tiếng múi giờ hay những ngày em về Việt Nam, chỉ cần em muốn kể chuyện vui buồn sau ca trực hay im lặng cạnh nhau, anh luôn ưu tiên lắng nghe em đầu tiên.",
      validity: "Có hiệu lực mỗi ngày · Không giới hạn số lần"
    },
    {
      id: "voucher-date",
      number: "No. 04",
      icon: "gift",
      frontTitle: "Đi date & tặng quà bù 365 ngày xa nhau",
      frontSub: "Trọn 3 tuần bên nhau — em toàn quyền chọn lịch và địa điểm",
      backTitle: "Những buổi hẹn & món quà dành riêng cho em",
      backDesc:
        "Mỗi năm mình chỉ gặp nhau khoảng 3 tuần, nên ngày nào cũng có thể là một buổi hẹn hò thật đẹp. Anh muốn cùng em đi date, tặng em những món quà nhỏ em thích và bù đắp thật trọn vẹn cho cả năm dài xa cách.",
      validity: "Toàn quyền ưu tiên của Linh suốt 3 tuần về VN"
    }
  ],

  // 11. Cấu hình Menu Hành Trình (Mở lần lượt từng màn trong mỗi chặng)
  quests: [
    {
      id: "q1_welcome",
      stage: 1,
      code: "Màn 1.1",
      icon: "🎄",
      title: "Lời chào Giáng Sinh & Tuổi 21",
      subtitle: "Chân dung Giáng Sinh & lời chúc lúc 00:00 tại Reutlingen",
      nextLabel: "Mở món quà tiếp theo: Album 80 khoảnh khắc →"
    },
    {
      id: "q1_album",
      stage: 1,
      code: "Màn 1.2",
      icon: "📸",
      title: "Album kỷ niệm của em",
      subtitle: "80 bức ảnh Polaroid, chiều tuyết 24/12 & những lần gọi video",
      nextLabel: "Mở món quà tiếp theo: Thước phim mùa đông →"
    },
    {
      id: "q1_video",
      stage: 1,
      code: "Màn 1.3",
      icon: "✨",
      title: "Thước phim mùa đông",
      subtitle: "Góc nhỏ lưu giữ ký ức đêm Giáng Sinh",
      nextLabel: "Mở món quà tiếp theo: Hai phong thư đầu tiên →"
    },
    {
      id: "q1_envelopes",
      stage: 1,
      code: "Màn 1.4",
      icon: "✉️",
      title: "Hai phong thư Đêm Giáng Sinh",
      subtitle: "Dành cho lúc tan ca trực mệt & lúc em thấy nhớ nhà",
      nextLabel: "Mở khóa Chặng 2: Thổi nến tuổi 21 →"
    },
    {
      id: "q2_cake",
      stage: 2,
      code: "Màn 2.1",
      icon: "🎂",
      title: "Thổi nến sinh nhật tuổi 21",
      subtitle: "Ước một điều thật đẹp và thổi tắt ngọn nến 21 tuổi",
      nextLabel: "Mở món quà tiếp theo: Hai phong thư Tuổi 21 →"
    },
    {
      id: "q2_envelopes",
      stage: 2,
      code: "Màn 2.2",
      icon: "🕊️",
      title: "Hai phong thư Tuổi 21",
      subtitle: "Lời cầu nguyện bình an & điều anh âm thầm cố gắng",
      nextLabel: "Mở món quà cuối cùng: 4 Phiếu Đặc Quyền →"
    },
    {
      id: "q2_vouchers",
      stage: 2,
      code: "Màn 2.3",
      icon: "🎟️",
      title: "4 Phiếu Đặc Quyền hẹn ngày gặp lại",
      subtitle: "Lật từng tấm thẻ 3D và lưu vào túi kỷ niệm của em",
      nextLabel: "Hoàn thành hành trình tuổi 21 ★ Về Menu"
    }
  ],

  // 12. Chân trang
  footer: {
    quote:
      "Cảm ơn Chúa vì món quà Giáng Sinh ngày 25/12 mang tên Linh. Chúc em một mùa Giáng Sinh an lành và tuổi 21 thật nhiều phước hạnh, dịu dàng như chính trái tim em.",
    signature: "Nguyên Anh — từ TP.HCM hướng về Reutlingen",
    yearNote: "Giáng Sinh 2026 · Sinh nhật tuổi 21 của Linh"
  }
};
