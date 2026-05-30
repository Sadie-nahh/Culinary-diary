import { Shop } from '../types';

export const mockShops: Shop[] = [
  {
    id: "shop_0",
    userId: "52400011",
    name: "Katinat Bến Bạch Đằng",
    images: [
      "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507133750070-4ededec9ba26?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=800&auto=format&fit=crop",
    ],
    tags: ["songao", "dichoi", "cafe"],
    area: "Quận 1",
    link: "https://maps.google.com/?q=Katinat%20B%E1%BA%BFn%20B%E1%BA%A1ch%20%C4%90%E1%BA%B1ng",
    status: "visited",
    isFavorite: true,
    visitCount: 5,
    createdAt: "2023-08-12T04:22:15.000Z",
    reviews: [
      {
        id: "rev_0_0",
        shopId: "shop_0",
        date: "2023-09-01T12:00:00.000Z",
        images: ["https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=400&auto=format&fit=crop"],
        spaceRating: 5,
        foodRating: 4,
        price: 65000,
        note: "Quán view sông Sài Gòn cực chill, ra đây hóng gió buổi tối rất đã."
      },
      {
        id: "rev_0_1",
        shopId: "shop_0",
        date: "2024-01-15T15:30:00.000Z",
        images: [],
        spaceRating: 5,
        foodRating: 5,
        price: 75000,
        note: "Thử món bơ lựu đỏ mới cực xịn!"
      }
    ]
  },
  {
    id: "shop_1",
    userId: "52400011",
    name: "Pizza 4P's Hai Bà Trưng",
    images: [
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=800&auto=format&fit=crop",
    ],
    tags: ["dichoi", "an-uong"],
    area: "Quận 1",
    link: "https://maps.google.com/?q=Pizza%204P's",
    status: "visited",
    isFavorite: true,
    visitCount: 4,
    createdAt: "2023-05-18T10:11:00.000Z",
    reviews: [
      {
        id: "rev_1_0",
        shopId: "shop_1",
        date: "2023-06-10T20:00:00.000Z",
        images: ["https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400&auto=format&fit=crop"],
        spaceRating: 5,
        foodRating: 5,
        price: 450000,
        note: "Huyền thoại Pizza phô mai Burrata chưa bao giờ làm mình thất vọng!"
      },
      {
        id: "rev_1_1",
        shopId: "shop_1",
        date: "2023-12-24T19:30:00.000Z",
        images: [],
        spaceRating: 5,
        foodRating: 4,
        price: 500000,
        note: "Không gian Giáng Sinh siêu ấm cúng."
      },
      {
        id: "rev_1_2",
        shopId: "shop_1",
        date: "2024-02-14T20:00:00.000Z",
        images: [],
        spaceRating: 5,
        foodRating: 5,
        price: 600000,
        note: "Dẫn người yêu đi Valentine, 10 điểm tuyệt đối nha."
      }
    ]
  },
  {
    id: "shop_2",
    userId: "52400011",
    name: "Hanuri Korean Fast Food",
    images: [
      "https://images.unsplash.com/photo-1580651315530-69c8e0026377?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1623341214825-9f4f963727da?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["dohan", "anvat"],
    area: "Quận 10",
    status: "visited",
    isFavorite: false,
    visitCount: 3,
    createdAt: "2023-09-05T08:30:00.000Z",
    reviews: [
      {
        id: "rev_2_0",
        shopId: "shop_2",
        date: "2023-09-10T14:00:00.000Z",
        images: ["https://images.unsplash.com/photo-1580651315530-69c8e0026377?q=80&w=400&auto=format&fit=crop"],
        spaceRating: 3,
        foodRating: 4,
        price: 85000,
        note: "Đồ Hàn sinh viên giá bình dân, Tteokbokki nấu rất thấm vị."
      }
    ]
  },
  {
    id: "shop_3",
    userId: "52400011",
    name: "Three O'clock - Phan Văn Trị",
    images: [
      "https://images.unsplash.com/photo-1522069169874-c58ec4b76be1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["hocbai", "cafe"],
    area: "Gò Vấp",
    status: "visited",
    isFavorite: true,
    visitCount: 15,
    createdAt: "2022-09-01T08:00:00.000Z",
    reviews: [
      {
        id: "rev_3_0",
        shopId: "shop_3",
        date: "2022-10-10T10:00:00.000Z",
        images: ["https://images.unsplash.com/photo-1522069169874-c58ec4b76be1?q=80&w=400&auto=format&fit=crop"],
        spaceRating: 4,
        foodRating: 4,
        price: 45000,
        note: "Căn cứ địa mỗi đợt thi cử. Trà cam sả thức full đêm 24h chạy đồ án quá mượt."
      },
      {
        id: "rev_3_1",
        shopId: "shop_3",
        date: "2023-05-15T22:30:00.000Z",
        images: [],
        spaceRating: 4,
        foodRating: 3,
        price: 45000,
        note: "Lại lên đây ngồi qua đêm, hơi ồn tí lúc 11h đêm."
      },
      {
        id: "rev_3_2",
        shopId: "shop_3",
        date: "2023-11-20T21:00:00.000Z",
        images: [],
        spaceRating: 4,
        foodRating: 4,
        price: 50000,
        note: "Code thâu đêm tiếp. Máy lạnh bên gốc phải siêu xịn nha mn."
      },
      {
        id: "rev_3_3",
        shopId: "shop_3",
        date: "2024-01-05T20:00:00.000Z",
        images: [],
        spaceRating: 5,
        foodRating: 4,
        price: 50000,
        note: "Bánh ngọt mới ra ăn khá cuốn, team chạy deadline rcm vô kèo."
      }
    ]
  },
  {
    id: "shop_4",
    userId: "52400011",
    name: "Bros BBQ Korea",
    images: [
      "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544131584-3c811252f2f7?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["dohan", "an-uong", "dichoi"],
    area: "Quận 3",
    status: "visited",
    isFavorite: true,
    visitCount: 4,
    createdAt: "2023-04-12T08:00:00.000Z",
    reviews: [
      {
        id: "rev_4_0",
        shopId: "shop_4",
        date: "2023-05-15T19:30:00.000Z",
        images: ["https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=400&auto=format&fit=crop"],
        spaceRating: 4,
        foodRating: 5,
        price: 250000,
        note: "Lâu lâu mệt mỏi thèm thịt nướng ra đây ăn bao phê, nhân viên cực thân thiện"
      },
      {
        id: "rev_4_1",
        shopId: "shop_4",
        date: "2023-08-20T19:00:00.000Z",
        images: [],
        spaceRating: 5,
        foodRating: 5,
        price: 280000,
        note: "Thịt ướp đỉnh quá, gọi thêm lõi vai bò nướng cháy xém siêu ngon."
      },
      {
        id: "rev_4_2",
        shopId: "shop_4",
        date: "2024-02-10T18:30:00.000Z",
        images: [],
        spaceRating: 4,
        foodRating: 4,
        price: 300000,
        note: "Rủ đám bạn cấp 3 đi ăn đầu năm no ứ hự."
      }
    ]
  },
  {
    id: "shop_5",
    userId: "52400011",
    name: "Bánh Tráng Trộn Cô Viên",
    images: [
      "https://images.unsplash.com/photo-1582169505937-b9992bd01ed9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["anvat", "dichoi"],
    area: "Quận 3",
    status: "visited",
    isFavorite: false,
    visitCount: 2,
    createdAt: "2023-11-20T16:05:00.000Z",
    reviews: []
  },
  {
    id: "shop_6",
    userId: "52400011",
    name: "Cơm Niêu Thiên Lý",
    images: [
      "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562565652-a9e870c9233f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["an-uong"],
    area: "Quận 3",
    status: "visited",
    isFavorite: true,
    visitCount: 1,
    createdAt: "2023-10-15T09:20:00.000Z",
    reviews: []
  },
  {
    id: "shop_7",
    userId: "52400011",
    name: "Cá Viên Chiên Lương Hữu Khánh",
    images: [
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["anvat", "dichoi"],
    area: "Quận 1",
    status: "visited",
    isFavorite: false,
    visitCount: 1,
    createdAt: "2024-04-01T10:00:00.000Z",
    reviews: []
  },
  {
    id: "shop_8",
    userId: "52400011",
    name: "Chiyoda Sushi Bến Thành",
    images: [
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["donhat", "an-uong"],
    area: "Quận 1",
    status: "want-to-go",
    isFavorite: false,
    visitCount: 0,
    createdAt: "2024-03-01T11:20:00.000Z",
    reviews: []
  },
  {
    id: "shop_9",
    userId: "52400011",
    name: "Ushi Mania - Japanese Steakhouse",
    images: [
      "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544124499-58ec22df47da?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["donhat", "an-uong", "dichoi"],
    area: "Quận 1",
    status: "want-to-go",
    isFavorite: false,
    visitCount: 0,
    createdAt: "2024-01-20T11:15:00.000Z",
    reviews: []
  },
  {
    id: "shop_10",
    userId: "52400011",
    name: "Mì Cay Sasin",
    images: [
      "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["dohan", "anvat"],
    area: "Thủ Đức",
    status: "want-to-go",
    isFavorite: false,
    visitCount: 0,
    createdAt: "2024-04-19T08:00:00.000Z",
    reviews: []
  },
  {
    id: "shop_11",
    userId: "52400011",
    name: "Rang Rang Coffee Thảo Điền",
    images: [
      "https://images.unsplash.com/photo-1506169420073-cb9ba5f22e86?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["songao", "hocbai", "cafe"],
    area: "Thủ Đức",
    status: "visited",
    isFavorite: true,
    visitCount: 3,
    createdAt: "2024-01-10T14:45:00.000Z",
    reviews: [
      {
        id: "rev_11_0",
        shopId: "shop_11",
        date: "2024-01-20T10:00:00.000Z",
        images: ["https://images.unsplash.com/photo-1506169420073-cb9ba5f22e86?q=80&w=400&auto=format&fit=crop"],
        spaceRating: 5,
        foodRating: 4,
        price: 70000,
        note: "Ánh sáng ngập tràn khu Thảo Điền, xách Mac tới đây chạy deadline mượt luôn."
      },
      {
        id: "rev_11_1",
        shopId: "shop_11",
        date: "2024-03-05T09:00:00.000Z",
        images: [],
        spaceRating: 5,
        foodRating: 5,
        price: 70000,
        note: "Cà phê ủ lạnh ngon bất định, chill phết."
      }
    ]
  },
  {
    id: "shop_12",
    userId: "52400011",
    name: "Danshari Coffee",
    images: [
      "https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1495474472207-464a8d9cbcf1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501339819302-ee4b8599c2cd?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["songao", "cafe"],
    area: "Quận 1",
    status: "want-to-go",
    isFavorite: false,
    visitCount: 0,
    createdAt: "2024-03-10T12:00:00.000Z",
    reviews: []
  },
  {
    id: "shop_13",
    userId: "52400011",
    name: "Cheese Coffee Lê Thánh Tôn",
    images: [
      "https://images.unsplash.com/photo-1495474472207-464a8d9cbcf1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1443926818681-717d074a57af?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["songao", "dichoi", "cafe"],
    area: "Quận 1",
    status: "visited",
    isFavorite: false,
    visitCount: 1,
    createdAt: "2024-02-28T20:30:00.000Z",
    reviews: [
      {
        id: "rev_13_0",
        shopId: "shop_13",
        date: "2024-03-10T16:00:00.000Z",
        images: ["https://images.unsplash.com/photo-1495474472207-464a8d9cbcf1?q=80&w=400&auto=format&fit=crop"],
        spaceRating: 4,
        foodRating: 4,
        price: 60000,
        note: "Concept đen tuyền Gothic rất bắt mắt, chụp flash lóa mắt bao ngầu."
      }
    ]
  },
  {
    id: "shop_14",
    userId: "52400011",
    name: "Highlands Coffee Crescent Mall",
    images: [
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["hocbai", "cafe"],
    area: "Quận 7",
    status: "visited",
    isFavorite: true,
    visitCount: 3,
    createdAt: "2023-01-10T09:00:00.000Z",
    reviews: [
      {
        id: "rev_14_0",
        shopId: "shop_14",
        date: "2023-05-12T10:00:00.000Z",
        images: ["https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=400&auto=format&fit=crop"],
        spaceRating: 4,
        foodRating: 4,
        price: 55000,
        note: "Bờ hồ Quận 7 thoáng đãng, Phindi sương sương, hợp làm việc dài hơi."
      },
      {
        id: "rev_14_1",
        shopId: "shop_14",
        date: "2024-01-02T13:00:00.000Z",
        images: [],
        spaceRating: 3,
        foodRating: 4,
        price: 55000,
        note: "Năm mới ra đây chill tiếp."
      }
    ]
  },
  {
    id: "shop_15",
    userId: "52400011",
    name: "Sống Cafe Phú Nhuận",
    images: [
      "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1466632311177-0385fc82f6b2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1494346480775-9a401c2809e7?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["songao", "dichoi"],
    area: "Phú Nhuận",
    status: "visited",
    isFavorite: false,
    visitCount: 0,
    createdAt: "2023-10-01T14:20:00.000Z",
    reviews: []
  },
  {
    id: "shop_16",
    userId: "52400011",
    name: "Tàu Hũ Orla",
    images: [
      "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1533035353720-f1c6a75cd8ab?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1481070414801-51fd732d7184?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["anvat", "dichoi"],
    area: "Bình Thạnh",
    status: "visited",
    isFavorite: false,
    visitCount: 1,
    createdAt: "2024-01-05T19:00:00.000Z",
    reviews: [
      {
        id: "rev_16_0",
        shopId: "shop_16",
        date: "2024-01-15T20:00:00.000Z",
        images: ["https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=400&auto=format&fit=crop"],
        spaceRating: 4,
        foodRating: 5,
        price: 35000,
        note: "Đậu nành non mịn lắm, thêm thạch nhai vui miệng."
      }
    ]
  },
  {
    id: "shop_17",
    userId: "52400011",
    name: "Sori Cafe & More",
    images: [
      "https://images.unsplash.com/photo-1510972527928-86d7e1081534?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1495474472207-464a8d9cbcf1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["songao", "cafe"],
    area: "Quận 3",
    status: "want-to-go",
    isFavorite: false,
    visitCount: 0,
    createdAt: "2024-04-10T15:20:00.000Z",
    reviews: []
  },
  {
    id: "shop_18",
    userId: "52400011",
    name: "Bánh Cuốn Tây Sơn",
    images: [
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["an-uong"],
    area: "Bình Thạnh",
    status: "visited",
    isFavorite: false,
    visitCount: 0,
    createdAt: "2024-01-11T12:00:00.000Z",
    reviews: []
  },
  {
    id: "shop_19",
    userId: "52400011",
    name: "Poki Poki Korean BBQ",
    images: [
      "https://images.unsplash.com/photo-1544131584-3c811252f2f7?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1623341214825-9f4f963727da?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["dohan", "an-uong"],
    area: "Quận 1",
    status: "visited",
    isFavorite: true,
    visitCount: 2,
    createdAt: "2023-07-15T18:00:00.000Z",
    reviews: [
      {
        id: "rev_19_0",
        shopId: "shop_19",
        date: "2023-08-01T20:00:00.000Z",
        images: ["https://images.unsplash.com/photo-1544131584-3c811252f2f7?q=80&w=400&auto=format&fit=crop"],
        spaceRating: 4,
        foodRating: 5,
        price: 200000,
        note: "Panchan kêu mỏi miệng luôn, ngon cực!"
      },
      {
        id: "rev_19_1",
        shopId: "shop_19",
        date: "2023-11-22T19:00:00.000Z",
        images: [],
        spaceRating: 4,
        foodRating: 4,
        price: 200000,
        note: "Rất ổn, thịt tẩm ướp đậm đà."
      }
    ]
  },
  {
    id: "shop_20",
    userId: "52400011",
    name: "Okkio Caffe Le Loi",
    images: [
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1495474472207-464a8d9cbcf1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1481833761820-0509d3217039?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["hocbai", "cafe"],
    area: "Quận 1",
    status: "visited",
    isFavorite: false,
    visitCount: 1,
    createdAt: "2024-03-05T18:10:00.000Z",
    reviews: [
      {
        id: "rev_20_0",
        shopId: "shop_20",
        date: "2024-03-20T10:00:00.000Z",
        images: ["https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=400&auto=format&fit=crop"],
        spaceRating: 4,
        foodRating: 4,
        price: 80000,
        note: "Khuất trên lầu nhưng rất ấm cúng. Trốn deadline ở đây là đúng nốt."
      }
    ]
  },
  {
    id: "shop_21",
    userId: "52400011",
    name: "Dabao Concept - Cố Đô",
    images: [
      "https://images.unsplash.com/photo-1595180631980-fc39faec73d4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["songao", "dichoi"],
    area: "Quận 3",
    status: "want-to-go",
    isFavorite: false,
    visitCount: 0,
    createdAt: "2023-10-15T09:20:00.000Z",
    reviews: []
  },
  {
    id: "shop_22",
    userId: "52400011",
    name: "The Workshop Coffee",
    images: [
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501339819302-ee4b8599c2cd?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1495474472207-464a8d9cbcf1?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["hocbai", "cafe"],
    area: "Quận 1",
    status: "visited",
    isFavorite: true,
    visitCount: 4,
    createdAt: "2023-04-12T08:00:00.000Z",
    reviews: [
      {
        id: "rev_22_0",
        shopId: "shop_22",
        date: "2023-05-15T09:30:00.000Z",
        images: ["https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=400&auto=format&fit=crop"],
        spaceRating: 5,
        foodRating: 5,
        price: 100000,
        note: "Specialty coffee quá xịn, vibe xưởng cũ cực nghệ."
      },
      {
        id: "rev_22_1",
        shopId: "shop_22",
        date: "2024-02-19T09:00:00.000Z",
        images: [],
        spaceRating: 4,
        foodRating: 5,
        price: 105000,
        note: "Làm 1 ly Pour Over buổi sáng thức thần luôn!"
      }
    ]
  },
  {
    id: "shop_23",
    userId: "52400011",
    name: "Mầm Coffee, Tea & Beer",
    images: [
      "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1532634898-ac9466e3100b?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["songao", "dichoi"],
    area: "Thủ Đức",
    status: "want-to-go",
    isFavorite: false,
    visitCount: 0,
    createdAt: "2023-11-20T16:05:00.000Z",
    reviews: []
  },
  {
    id: "shop_24",
    userId: "52400011",
    name: "L'Usine Le Loi",
    images: [
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["songao", "dichoi", "cafe"],
    area: "Quận 1",
    status: "want-to-go",
    isFavorite: false,
    visitCount: 0,
    createdAt: "2024-04-15T10:00:00.000Z",
    reviews: []
  },
  {
    id: "shop_25",
    userId: "52400011",
    name: "Maison Marou Flagship",
    images: [
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511381939405-2af624da6e03?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542840410-3091f88b77ee?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["anvat", "dichoi"],
    area: "Quận 1",
    status: "visited",
    isFavorite: true,
    visitCount: 2,
    createdAt: "2024-03-20T14:00:00.000Z",
    reviews: []
  },
  {
    id: "shop_26",
    userId: "52400011",
    name: "Gia Nguyen - Vietnamese Tea",
    images: [
      "https://images.unsplash.com/photo-1508013862624-954f9a0f58a3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544467328-9411f930bc5b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515446191285-99bc275b503a?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["hocbai", "cafe"],
    area: "Quận 3",
    status: "want-to-go",
    isFavorite: false,
    visitCount: 0,
    createdAt: "2024-04-20T09:00:00.000Z",
    reviews: []
  },
  {
    id: "shop_27",
    userId: "52400011",
    name: "Phê La - Trương Định",
    images: [
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=800&auto=format&fit=crop"
    ],
    tags: ["cafe", "dichoi", "songao"],
    area: "Quận 3",
    status: "visited",
    isFavorite: true,
    visitCount: 2,
    createdAt: "2024-04-26T10:00:00.000Z",
    reviews: [
      {
        id: "rev_27_0",
        shopId: "shop_27",
        date: "2024-04-26T10:30:00.000Z",
        images: [],
        spaceRating: 5,
        foodRating: 5,
        price: 65000,
        note: "Trà sữa Ô Long đặc sản rất đậm vị, không gian cắm trại độc đáo."
      }
    ]
  }
];

export const createMockShops = (userId: string): Shop[] => {
  return mockShops.map(shop => ({
    ...shop,
    userId
  }));
};
