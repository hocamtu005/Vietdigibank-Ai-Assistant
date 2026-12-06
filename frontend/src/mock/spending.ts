// types/spending.ts hoặc models/spending.ts
export type SpendingCategory = 'food_dining' | 'transportation' | 'shopping' | 'housing' | 'utilities' | 'entertainment' | 'health_fitness' | 'education' | 'travel' | 'investment' | 'other';
export type Currency = 'VND' | 'USD';

export interface SpendingRecord {
  id: string;
  accountId: string;
  date: string; // YYYY-MM-DD
  category: SpendingCategory;
  amount: number;
  currency: Currency;
  description: string;
}

export interface BudgetRecord {
  id: string;
  category: SpendingCategory;
  limitAmount: number;
  month: string; // YYYY-MM
  currency: Currency;
}

// Dữ liệu chi tiêu giả lập (800 bản ghi thực tế giả lập cho FR-07)
export const mockSpendingRecords: SpendingRecord[] = [
  {
    id: "SP-20001",
    accountId: "ACC-1007",
    date: "2023-09-26",
    category: "utilities",
    amount: 47,
    currency: "USD",
    description: "Điện ngày 26/09"
  },
  {
    id: "SP-20002",
    accountId: "ACC-1004",
    date: "2024-06-24",
    category: "health_fitness",
    amount: 37,
    currency: "USD",
    description: "Khám bệnh ngày 24/06"
  },
  {
    id: "SP-20003",
    accountId: "ACC-1011",
    date: "2023-10-13",
    category: "travel",
    amount: 27149000,
    currency: "VND",
    description: "Vé máy bay ngày 13/10"
  },
  {
    id: "SP-20004",
    accountId: "ACC-1005",
    date: "2024-01-05",
    category: "food_dining",
    amount: 1470000,
    currency: "VND",
    description: "Ăn uống ngày 05/01"
  },
  {
    id: "SP-20005",
    accountId: "ACC-1005",
    date: "2023-05-15",
    category: "food_dining",
    amount: 2361000,
    currency: "VND",
    description: "Ăn uống ngày 15/05"
  },
  {
    id: "SP-20006",
    accountId: "ACC-1007",
    date: "2024-05-18",
    category: "utilities",
    amount: 1090000,
    currency: "VND",
    description: "Điện ngày 18/05"
  },
  {
    id: "SP-20007",
    accountId: "ACC-1012",
    date: "2024-04-02",
    category: "travel",
    amount: 27142000,
    currency: "VND",
    description: "Vé máy bay ngày 02/04"
  },
  {
    id: "SP-20008",
    accountId: "ACC-1005",
    date: "2023-03-23",
    category: "investment",
    amount: 46120000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 23/03"
  },
  {
    id: "SP-20009",
    accountId: "ACC-1012",
    date: "2023-10-22",
    category: "shopping",
    amount: 6665000,
    currency: "VND",
    description: "Quần áo ngày 22/10"
  },
  {
    id: "SP-20010",
    accountId: "ACC-1005",
    date: "2023-05-31",
    category: "utilities",
    amount: 1565000,
    currency: "VND",
    description: "Điện ngày 31/05"
  },
  {
    id: "SP-20011",
    accountId: "ACC-1002",
    date: "2023-02-08",
    category: "utilities",
    amount: 1925000,
    currency: "VND",
    description: "Điện ngày 08/02"
  },
  {
    id: "SP-20012",
    accountId: "ACC-1010",
    date: "2023-09-07",
    category: "travel",
    amount: 6123000,
    currency: "VND",
    description: "Vé máy bay ngày 07/09"
  },
  {
    id: "SP-20013",
    accountId: "ACC-1010",
    date: "2023-08-12",
    category: "education",
    amount: 14222000,
    currency: "VND",
    description: "Học phí ngày 12/08"
  },
  {
    id: "SP-20014",
    accountId: "ACC-1009",
    date: "2023-08-16",
    category: "food_dining",
    amount: 213000,
    currency: "VND",
    description: "Ăn uống ngày 16/08"
  },
  {
    id: "SP-20015",
    accountId: "ACC-1012",
    date: "2024-05-13",
    category: "shopping",
    amount: 8105000,
    currency: "VND",
    description: "Quần áo ngày 13/05"
  },
  {
    id: "SP-20016",
    accountId: "ACC-1007",
    date: "2023-12-20",
    category: "food_dining",
    amount: 2885000,
    currency: "VND",
    description: "Ăn uống ngày 20/12"
  },
  {
    id: "SP-20017",
    accountId: "ACC-1001",
    date: "2024-02-11",
    category: "transportation",
    amount: 33,
    currency: "USD",
    description: "Xăng xe ngày 11/02"
  },
  {
    id: "SP-20018",
    accountId: "ACC-1002",
    date: "2023-05-31",
    category: "utilities",
    amount: 412000,
    currency: "VND",
    description: "Điện ngày 31/05"
  },
  {
    id: "SP-20019",
    accountId: "ACC-1009",
    date: "2023-06-05",
    category: "travel",
    amount: 7414000,
    currency: "VND",
    description: "Vé máy bay ngày 05/06"
  },
  {
    id: "SP-20020",
    accountId: "ACC-1007",
    date: "2023-10-07",
    category: "transportation",
    amount: 450000,
    currency: "VND",
    description: "Xăng xe ngày 07/10"
  },
  {
    id: "SP-20021",
    accountId: "ACC-1011",
    date: "2023-07-12",
    category: "utilities",
    amount: 54,
    currency: "USD",
    description: "Điện ngày 12/07"
  },
  {
    id: "SP-20022",
    accountId: "ACC-1014",
    date: "2023-04-06",
    category: "shopping",
    amount: 337,
    currency: "USD",
    description: "Quần áo ngày 06/04"
  },
  {
    id: "SP-20023",
    accountId: "ACC-1012",
    date: "2024-01-01",
    category: "food_dining",
    amount: 347000,
    currency: "VND",
    description: "Ăn uống ngày 01/01"
  },
  {
    id: "SP-20024",
    accountId: "ACC-1006",
    date: "2023-10-14",
    category: "shopping",
    amount: 5976000,
    currency: "VND",
    description: "Quần áo ngày 14/10"
  },
  {
    id: "SP-20025",
    accountId: "ACC-1014",
    date: "2024-03-09",
    category: "shopping",
    amount: 3769000,
    currency: "VND",
    description: "Quần áo ngày 09/03"
  },
  {
    id: "SP-20026",
    accountId: "ACC-1012",
    date: "2023-08-24",
    category: "other",
    amount: 9,
    currency: "USD",
    description: "Chi tiêu lặt vặt khác ngày 24/08"
  },
  {
    id: "SP-20027",
    accountId: "ACC-1001",
    date: "2023-06-14",
    category: "transportation",
    amount: 915000,
    currency: "VND",
    description: "Xăng xe ngày 14/06"
  },
  {
    id: "SP-20028",
    accountId: "ACC-1013",
    date: "2023-11-03",
    category: "utilities",
    amount: 253000,
    currency: "VND",
    description: "Điện ngày 03/11"
  },
  {
    id: "SP-20029",
    accountId: "ACC-1002",
    date: "2023-11-10",
    category: "shopping",
    amount: 8861000,
    currency: "VND",
    description: "Quần áo ngày 10/11"
  },
  {
    id: "SP-20030",
    accountId: "ACC-1009",
    date: "2024-06-07",
    category: "food_dining",
    amount: 1020000,
    currency: "VND",
    description: "Ăn uống ngày 07/06"
  },
  {
    id: "SP-20031",
    accountId: "ACC-1004",
    date: "2024-06-24",
    category: "food_dining",
    amount: 1109000,
    currency: "VND",
    description: "Ăn uống ngày 24/06"
  },
  {
    id: "SP-20032",
    accountId: "ACC-1013",
    date: "2024-01-03",
    category: "shopping",
    amount: 9686000,
    currency: "VND",
    description: "Quần áo ngày 03/01"
  },
  {
    id: "SP-20033",
    accountId: "ACC-1012",
    date: "2024-03-02",
    category: "transportation",
    amount: 776000,
    currency: "VND",
    description: "Xăng xe ngày 02/03"
  },
  {
    id: "SP-20034",
    accountId: "ACC-1002",
    date: "2023-11-30",
    category: "entertainment",
    amount: 1928000,
    currency: "VND",
    description: "Xem phim ngày 30/11"
  },
  {
    id: "SP-20035",
    accountId: "ACC-1011",
    date: "2024-03-26",
    category: "education",
    amount: 4456000,
    currency: "VND",
    description: "Học phí ngày 26/03"
  },
  {
    id: "SP-20036",
    accountId: "ACC-1001",
    date: "2024-04-07",
    category: "shopping",
    amount: 8569000,
    currency: "VND",
    description: "Quần áo ngày 07/04"
  },
  {
    id: "SP-20037",
    accountId: "ACC-1008",
    date: "2024-02-18",
    category: "utilities",
    amount: 2189000,
    currency: "VND",
    description: "Điện ngày 18/02"
  },
  {
    id: "SP-20038",
    accountId: "ACC-1004",
    date: "2023-04-11",
    category: "health_fitness",
    amount: 809000,
    currency: "VND",
    description: "Khám bệnh ngày 11/04"
  },
  {
    id: "SP-20039",
    accountId: "ACC-1005",
    date: "2024-02-27",
    category: "food_dining",
    amount: 484000,
    currency: "VND",
    description: "Ăn uống ngày 27/02"
  },
  {
    id: "SP-20040",
    accountId: "ACC-1013",
    date: "2023-07-14",
    category: "transportation",
    amount: 14,
    currency: "USD",
    description: "Xăng xe ngày 14/07"
  },
  {
    id: "SP-20041",
    accountId: "ACC-1012",
    date: "2024-05-29",
    category: "food_dining",
    amount: 2847000,
    currency: "VND",
    description: "Ăn uống ngày 29/05"
  },
  {
    id: "SP-20042",
    accountId: "ACC-1008",
    date: "2023-01-27",
    category: "food_dining",
    amount: 1350000,
    currency: "VND",
    description: "Ăn uống ngày 27/01"
  },
  {
    id: "SP-20043",
    accountId: "ACC-1004",
    date: "2023-06-02",
    category: "shopping",
    amount: 47,
    currency: "USD",
    description: "Quần áo ngày 02/06"
  },
  {
    id: "SP-20044",
    accountId: "ACC-1001",
    date: "2023-06-11",
    category: "transportation",
    amount: 155000,
    currency: "VND",
    description: "Xăng xe ngày 11/06"
  },
  {
    id: "SP-20045",
    accountId: "ACC-1005",
    date: "2024-01-19",
    category: "transportation",
    amount: 185000,
    currency: "VND",
    description: "Xăng xe ngày 19/01"
  },
  {
    id: "SP-20046",
    accountId: "ACC-1003",
    date: "2023-10-07",
    category: "shopping",
    amount: 8654000,
    currency: "VND",
    description: "Quần áo ngày 07/10"
  },
  {
    id: "SP-20047",
    accountId: "ACC-1002",
    date: "2024-01-24",
    category: "travel",
    amount: 20183000,
    currency: "VND",
    description: "Vé máy bay ngày 24/01"
  },
  {
    id: "SP-20048",
    accountId: "ACC-1003",
    date: "2023-07-05",
    category: "transportation",
    amount: 742000,
    currency: "VND",
    description: "Xăng xe ngày 05/07"
  },
  {
    id: "SP-20049",
    accountId: "ACC-1008",
    date: "2024-06-17",
    category: "food_dining",
    amount: 2864000,
    currency: "VND",
    description: "Ăn uống ngày 17/06"
  },
  {
    id: "SP-20050",
    accountId: "ACC-1006",
    date: "2023-10-05",
    category: "entertainment",
    amount: 597000,
    currency: "VND",
    description: "Xem phim ngày 05/10"
  },
  {
    id: "SP-20051",
    accountId: "ACC-1005",
    date: "2024-03-29",
    category: "food_dining",
    amount: 2214000,
    currency: "VND",
    description: "Ăn uống ngày 29/03"
  },
  {
    id: "SP-20052",
    accountId: "ACC-1003",
    date: "2023-05-14",
    category: "entertainment",
    amount: 657000,
    currency: "VND",
    description: "Xem phim ngày 14/05"
  },
  {
    id: "SP-20053",
    accountId: "ACC-1007",
    date: "2023-10-05",
    category: "transportation",
    amount: 85000,
    currency: "VND",
    description: "Xăng xe ngày 05/10"
  },
  {
    id: "SP-20054",
    accountId: "ACC-1005",
    date: "2023-06-02",
    category: "transportation",
    amount: 781000,
    currency: "VND",
    description: "Xăng xe ngày 02/06"
  },
  {
    id: "SP-20055",
    accountId: "ACC-1006",
    date: "2024-01-23",
    category: "food_dining",
    amount: 2287000,
    currency: "VND",
    description: "Ăn uống ngày 23/01"
  },
  {
    id: "SP-20056",
    accountId: "ACC-1006",
    date: "2023-05-27",
    category: "food_dining",
    amount: 342000,
    currency: "VND",
    description: "Ăn uống ngày 27/05"
  },
  {
    id: "SP-20057",
    accountId: "ACC-1005",
    date: "2024-03-25",
    category: "transportation",
    amount: 63000,
    currency: "VND",
    description: "Xăng xe ngày 25/03"
  },
  {
    id: "SP-20058",
    accountId: "ACC-1001",
    date: "2023-11-04",
    category: "housing",
    amount: 19230000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 04/11"
  },
  {
    id: "SP-20059",
    accountId: "ACC-1005",
    date: "2023-02-18",
    category: "travel",
    amount: 10431000,
    currency: "VND",
    description: "Vé máy bay ngày 18/02"
  },
  {
    id: "SP-20060",
    accountId: "ACC-1008",
    date: "2024-05-22",
    category: "education",
    amount: 9832000,
    currency: "VND",
    description: "Học phí ngày 22/05"
  },
  {
    id: "SP-20061",
    accountId: "ACC-1005",
    date: "2024-04-06",
    category: "food_dining",
    amount: 762000,
    currency: "VND",
    description: "Ăn uống ngày 06/04"
  },
  {
    id: "SP-20062",
    accountId: "ACC-1005",
    date: "2024-02-07",
    category: "health_fitness",
    amount: 4434000,
    currency: "VND",
    description: "Khám bệnh ngày 07/02"
  },
  {
    id: "SP-20063",
    accountId: "ACC-1001",
    date: "2023-02-17",
    category: "education",
    amount: 338,
    currency: "USD",
    description: "Học phí ngày 17/02"
  },
  {
    id: "SP-20064",
    accountId: "ACC-1003",
    date: "2023-09-24",
    category: "transportation",
    amount: 170000,
    currency: "VND",
    description: "Xăng xe ngày 24/09"
  },
  {
    id: "SP-20065",
    accountId: "ACC-1012",
    date: "2023-12-18",
    category: "health_fitness",
    amount: 698000,
    currency: "VND",
    description: "Khám bệnh ngày 18/12"
  },
  {
    id: "SP-20066",
    accountId: "ACC-1014",
    date: "2023-05-21",
    category: "shopping",
    amount: 1822000,
    currency: "VND",
    description: "Quần áo ngày 21/05"
  },
  {
    id: "SP-20067",
    accountId: "ACC-1005",
    date: "2023-10-02",
    category: "health_fitness",
    amount: 649000,
    currency: "VND",
    description: "Khám bệnh ngày 02/10"
  },
  {
    id: "SP-20068",
    accountId: "ACC-1005",
    date: "2023-08-05",
    category: "entertainment",
    amount: 1641000,
    currency: "VND",
    description: "Xem phim ngày 05/08"
  },
  {
    id: "SP-20069",
    accountId: "ACC-1006",
    date: "2024-05-22",
    category: "food_dining",
    amount: 2077000,
    currency: "VND",
    description: "Ăn uống ngày 22/05"
  },
  {
    id: "SP-20070",
    accountId: "ACC-1003",
    date: "2023-01-09",
    category: "travel",
    amount: 7716000,
    currency: "VND",
    description: "Vé máy bay ngày 09/01"
  },
  {
    id: "SP-20071",
    accountId: "ACC-1002",
    date: "2023-11-07",
    category: "travel",
    amount: 1160,
    currency: "USD",
    description: "Vé máy bay ngày 07/11"
  },
  {
    id: "SP-20072",
    accountId: "ACC-1006",
    date: "2024-03-04",
    category: "entertainment",
    amount: 1413000,
    currency: "VND",
    description: "Xem phim ngày 04/03"
  },
  {
    id: "SP-20073",
    accountId: "ACC-1006",
    date: "2023-07-19",
    category: "transportation",
    amount: 445000,
    currency: "VND",
    description: "Xăng xe ngày 19/07"
  },
  {
    id: "SP-20074",
    accountId: "ACC-1014",
    date: "2023-11-23",
    category: "transportation",
    amount: 545000,
    currency: "VND",
    description: "Xăng xe ngày 23/11"
  },
  {
    id: "SP-20075",
    accountId: "ACC-1005",
    date: "2023-02-21",
    category: "transportation",
    amount: 375000,
    currency: "VND",
    description: "Xăng xe ngày 21/02"
  },
  {
    id: "SP-20076",
    accountId: "ACC-1005",
    date: "2023-10-01",
    category: "food_dining",
    amount: 1377000,
    currency: "VND",
    description: "Ăn uống ngày 01/10"
  },
  {
    id: "SP-20077",
    accountId: "ACC-1010",
    date: "2023-01-08",
    category: "entertainment",
    amount: 1435000,
    currency: "VND",
    description: "Xem phim ngày 08/01"
  },
  {
    id: "SP-20078",
    accountId: "ACC-1007",
    date: "2023-04-18",
    category: "utilities",
    amount: 2424000,
    currency: "VND",
    description: "Điện ngày 18/04"
  },
  {
    id: "SP-20079",
    accountId: "ACC-1008",
    date: "2024-01-16",
    category: "food_dining",
    amount: 1139000,
    currency: "VND",
    description: "Ăn uống ngày 16/01"
  },
  {
    id: "SP-20080",
    accountId: "ACC-1007",
    date: "2023-10-16",
    category: "utilities",
    amount: 403000,
    currency: "VND",
    description: "Điện ngày 16/10"
  },
  {
    id: "SP-20081",
    accountId: "ACC-1014",
    date: "2023-01-16",
    category: "food_dining",
    amount: 1819000,
    currency: "VND",
    description: "Ăn uống ngày 16/01"
  },
  {
    id: "SP-20082",
    accountId: "ACC-1006",
    date: "2023-07-15",
    category: "other",
    amount: 691000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 15/07"
  },
  {
    id: "SP-20083",
    accountId: "ACC-1008",
    date: "2024-04-29",
    category: "travel",
    amount: 15366000,
    currency: "VND",
    description: "Vé máy bay ngày 29/04"
  },
  {
    id: "SP-20084",
    accountId: "ACC-1006",
    date: "2023-01-02",
    category: "food_dining",
    amount: 2504000,
    currency: "VND",
    description: "Ăn uống ngày 02/01"
  },
  {
    id: "SP-20085",
    accountId: "ACC-1009",
    date: "2023-04-28",
    category: "utilities",
    amount: 36,
    currency: "USD",
    description: "Điện ngày 28/04"
  },
  {
    id: "SP-20086",
    accountId: "ACC-1005",
    date: "2023-07-07",
    category: "food_dining",
    amount: 1341000,
    currency: "VND",
    description: "Ăn uống ngày 07/07"
  },
  {
    id: "SP-20087",
    accountId: "ACC-1012",
    date: "2024-02-19",
    category: "entertainment",
    amount: 1779000,
    currency: "VND",
    description: "Xem phim ngày 19/02"
  },
  {
    id: "SP-20088",
    accountId: "ACC-1008",
    date: "2023-07-13",
    category: "travel",
    amount: 351,
    currency: "USD",
    description: "Vé máy bay ngày 13/07"
  },
  {
    id: "SP-20089",
    accountId: "ACC-1001",
    date: "2023-06-05",
    category: "food_dining",
    amount: 1873000,
    currency: "VND",
    description: "Ăn uống ngày 05/06"
  },
  {
    id: "SP-20090",
    accountId: "ACC-1005",
    date: "2023-06-10",
    category: "shopping",
    amount: 8433000,
    currency: "VND",
    description: "Quần áo ngày 10/06"
  },
  {
    id: "SP-20091",
    accountId: "ACC-1012",
    date: "2023-07-09",
    category: "transportation",
    amount: 759000,
    currency: "VND",
    description: "Xăng xe ngày 09/07"
  },
  {
    id: "SP-20092",
    accountId: "ACC-1014",
    date: "2023-08-26",
    category: "shopping",
    amount: 3643000,
    currency: "VND",
    description: "Quần áo ngày 26/08"
  },
  {
    id: "SP-20093",
    accountId: "ACC-1007",
    date: "2024-03-10",
    category: "shopping",
    amount: 4890000,
    currency: "VND",
    description: "Quần áo ngày 10/03"
  },
  {
    id: "SP-20094",
    accountId: "ACC-1010",
    date: "2023-08-20",
    category: "utilities",
    amount: 1920000,
    currency: "VND",
    description: "Điện ngày 20/08"
  },
  {
    id: "SP-20095",
    accountId: "ACC-1002",
    date: "2024-01-15",
    category: "transportation",
    amount: 214000,
    currency: "VND",
    description: "Xăng xe ngày 15/01"
  },
  {
    id: "SP-20096",
    accountId: "ACC-1012",
    date: "2023-02-26",
    category: "food_dining",
    amount: 100,
    currency: "USD",
    description: "Ăn uống ngày 26/02"
  },
  {
    id: "SP-20097",
    accountId: "ACC-1001",
    date: "2023-05-25",
    category: "housing",
    amount: 23084000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 25/05"
  },
  {
    id: "SP-20098",
    accountId: "ACC-1014",
    date: "2023-08-01",
    category: "food_dining",
    amount: 1117000,
    currency: "VND",
    description: "Ăn uống ngày 01/08"
  },
  {
    id: "SP-20099",
    accountId: "ACC-1010",
    date: "2023-04-22",
    category: "entertainment",
    amount: 1165000,
    currency: "VND",
    description: "Xem phim ngày 22/04"
  },
  {
    id: "SP-20100",
    accountId: "ACC-1003",
    date: "2023-05-18",
    category: "transportation",
    amount: 529000,
    currency: "VND",
    description: "Xăng xe ngày 18/05"
  },
  {
    id: "SP-20101",
    accountId: "ACC-1006",
    date: "2024-06-15",
    category: "shopping",
    amount: 4013000,
    currency: "VND",
    description: "Quần áo ngày 15/06"
  },
  {
    id: "SP-20102",
    accountId: "ACC-1014",
    date: "2023-01-15",
    category: "housing",
    amount: 13960000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 15/01"
  },
  {
    id: "SP-20103",
    accountId: "ACC-1012",
    date: "2024-02-27",
    category: "entertainment",
    amount: 802000,
    currency: "VND",
    description: "Xem phim ngày 27/02"
  },
  {
    id: "SP-20104",
    accountId: "ACC-1011",
    date: "2023-07-26",
    category: "food_dining",
    amount: 860000,
    currency: "VND",
    description: "Ăn uống ngày 26/07"
  },
  {
    id: "SP-20105",
    accountId: "ACC-1008",
    date: "2024-05-16",
    category: "food_dining",
    amount: 2987000,
    currency: "VND",
    description: "Ăn uống ngày 16/05"
  },
  {
    id: "SP-20106",
    accountId: "ACC-1011",
    date: "2024-01-17",
    category: "shopping",
    amount: 9027000,
    currency: "VND",
    description: "Quần áo ngày 17/01"
  },
  {
    id: "SP-20107",
    accountId: "ACC-1002",
    date: "2023-08-10",
    category: "entertainment",
    amount: 774000,
    currency: "VND",
    description: "Xem phim ngày 10/08"
  },
  {
    id: "SP-20108",
    accountId: "ACC-1012",
    date: "2023-08-10",
    category: "utilities",
    amount: 1278000,
    currency: "VND",
    description: "Điện ngày 10/08"
  },
  {
    id: "SP-20109",
    accountId: "ACC-1002",
    date: "2023-01-09",
    category: "transportation",
    amount: 372000,
    currency: "VND",
    description: "Xăng xe ngày 09/01"
  },
  {
    id: "SP-20110",
    accountId: "ACC-1002",
    date: "2023-03-01",
    category: "food_dining",
    amount: 6,
    currency: "USD",
    description: "Ăn uống ngày 01/03"
  },
  {
    id: "SP-20111",
    accountId: "ACC-1014",
    date: "2024-03-07",
    category: "entertainment",
    amount: 822000,
    currency: "VND",
    description: "Xem phim ngày 07/03"
  },
  {
    id: "SP-20112",
    accountId: "ACC-1010",
    date: "2024-06-03",
    category: "transportation",
    amount: 627000,
    currency: "VND",
    description: "Xăng xe ngày 03/06"
  },
  {
    id: "SP-20113",
    accountId: "ACC-1004",
    date: "2024-01-20",
    category: "housing",
    amount: 22266000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 20/01"
  },
  {
    id: "SP-20114",
    accountId: "ACC-1007",
    date: "2024-02-22",
    category: "transportation",
    amount: 440000,
    currency: "VND",
    description: "Xăng xe ngày 22/02"
  },
  {
    id: "SP-20115",
    accountId: "ACC-1005",
    date: "2023-10-04",
    category: "investment",
    amount: 2908000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 04/10"
  },
  {
    id: "SP-20116",
    accountId: "ACC-1003",
    date: "2024-05-13",
    category: "education",
    amount: 2148000,
    currency: "VND",
    description: "Học phí ngày 13/05"
  },
  {
    id: "SP-20117",
    accountId: "ACC-1009",
    date: "2024-02-02",
    category: "entertainment",
    amount: 567000,
    currency: "VND",
    description: "Xem phim ngày 02/02"
  },
  {
    id: "SP-20118",
    accountId: "ACC-1013",
    date: "2023-10-13",
    category: "education",
    amount: 9422000,
    currency: "VND",
    description: "Học phí ngày 13/10"
  },
  {
    id: "SP-20119",
    accountId: "ACC-1001",
    date: "2023-01-23",
    category: "food_dining",
    amount: 86,
    currency: "USD",
    description: "Ăn uống ngày 23/01"
  },
  {
    id: "SP-20120",
    accountId: "ACC-1011",
    date: "2023-10-29",
    category: "entertainment",
    amount: 1761000,
    currency: "VND",
    description: "Xem phim ngày 29/10"
  },
  {
    id: "SP-20121",
    accountId: "ACC-1002",
    date: "2023-07-16",
    category: "utilities",
    amount: 791000,
    currency: "VND",
    description: "Điện ngày 16/07"
  },
  {
    id: "SP-20122",
    accountId: "ACC-1014",
    date: "2024-05-22",
    category: "transportation",
    amount: 783000,
    currency: "VND",
    description: "Xăng xe ngày 22/05"
  },
  {
    id: "SP-20123",
    accountId: "ACC-1006",
    date: "2023-05-25",
    category: "food_dining",
    amount: 1014000,
    currency: "VND",
    description: "Ăn uống ngày 25/05"
  },
  {
    id: "SP-20124",
    accountId: "ACC-1003",
    date: "2023-01-13",
    category: "education",
    amount: 638000,
    currency: "VND",
    description: "Học phí ngày 13/01"
  },
  {
    id: "SP-20125",
    accountId: "ACC-1011",
    date: "2024-01-08",
    category: "shopping",
    amount: 2248000,
    currency: "VND",
    description: "Quần áo ngày 08/01"
  },
  {
    id: "SP-20126",
    accountId: "ACC-1011",
    date: "2023-03-06",
    category: "transportation",
    amount: 64000,
    currency: "VND",
    description: "Xăng xe ngày 06/03"
  },
  {
    id: "SP-20127",
    accountId: "ACC-1007",
    date: "2023-06-03",
    category: "food_dining",
    amount: 1356000,
    currency: "VND",
    description: "Ăn uống ngày 03/06"
  },
  {
    id: "SP-20128",
    accountId: "ACC-1002",
    date: "2023-10-24",
    category: "food_dining",
    amount: 684000,
    currency: "VND",
    description: "Ăn uống ngày 24/10"
  },
  {
    id: "SP-20129",
    accountId: "ACC-1004",
    date: "2023-06-30",
    category: "food_dining",
    amount: 2357000,
    currency: "VND",
    description: "Ăn uống ngày 30/06"
  },
  {
    id: "SP-20130",
    accountId: "ACC-1001",
    date: "2024-06-24",
    category: "health_fitness",
    amount: 1334000,
    currency: "VND",
    description: "Khám bệnh ngày 24/06"
  },
  {
    id: "SP-20131",
    accountId: "ACC-1001",
    date: "2023-10-20",
    category: "utilities",
    amount: 2358000,
    currency: "VND",
    description: "Điện ngày 20/10"
  },
  {
    id: "SP-20132",
    accountId: "ACC-1007",
    date: "2023-07-14",
    category: "shopping",
    amount: 3693000,
    currency: "VND",
    description: "Quần áo ngày 14/07"
  },
  {
    id: "SP-20133",
    accountId: "ACC-1002",
    date: "2024-05-02",
    category: "shopping",
    amount: 472000,
    currency: "VND",
    description: "Quần áo ngày 02/05"
  },
  {
    id: "SP-20134",
    accountId: "ACC-1006",
    date: "2024-04-12",
    category: "shopping",
    amount: 4628000,
    currency: "VND",
    description: "Quần áo ngày 12/04"
  },
  {
    id: "SP-20135",
    accountId: "ACC-1004",
    date: "2024-03-04",
    category: "food_dining",
    amount: 215000,
    currency: "VND",
    description: "Ăn uống ngày 04/03"
  },
  {
    id: "SP-20136",
    accountId: "ACC-1002",
    date: "2023-02-04",
    category: "health_fitness",
    amount: 1127000,
    currency: "VND",
    description: "Khám bệnh ngày 04/02"
  },
  {
    id: "SP-20137",
    accountId: "ACC-1012",
    date: "2024-03-08",
    category: "shopping",
    amount: 9317000,
    currency: "VND",
    description: "Quần áo ngày 08/03"
  },
  {
    id: "SP-20138",
    accountId: "ACC-1011",
    date: "2023-08-23",
    category: "food_dining",
    amount: 800000,
    currency: "VND",
    description: "Ăn uống ngày 23/08"
  },
  {
    id: "SP-20139",
    accountId: "ACC-1009",
    date: "2023-03-18",
    category: "food_dining",
    amount: 815000,
    currency: "VND",
    description: "Ăn uống ngày 18/03"
  },
  {
    id: "SP-20140",
    accountId: "ACC-1013",
    date: "2023-01-10",
    category: "investment",
    amount: 12204000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 10/01"
  },
  {
    id: "SP-20141",
    accountId: "ACC-1008",
    date: "2023-11-05",
    category: "utilities",
    amount: 1017000,
    currency: "VND",
    description: "Điện ngày 05/11"
  },
  {
    id: "SP-20142",
    accountId: "ACC-1011",
    date: "2023-10-16",
    category: "transportation",
    amount: 492000,
    currency: "VND",
    description: "Xăng xe ngày 16/10"
  },
  {
    id: "SP-20143",
    accountId: "ACC-1010",
    date: "2023-08-15",
    category: "transportation",
    amount: 90000,
    currency: "VND",
    description: "Xăng xe ngày 15/08"
  },
  {
    id: "SP-20144",
    accountId: "ACC-1010",
    date: "2023-05-30",
    category: "shopping",
    amount: 1583000,
    currency: "VND",
    description: "Quần áo ngày 30/05"
  },
  {
    id: "SP-20145",
    accountId: "ACC-1006",
    date: "2024-04-01",
    category: "transportation",
    amount: 822000,
    currency: "VND",
    description: "Xăng xe ngày 01/04"
  },
  {
    id: "SP-20146",
    accountId: "ACC-1013",
    date: "2024-05-20",
    category: "utilities",
    amount: 707000,
    currency: "VND",
    description: "Điện ngày 20/05"
  },
  {
    id: "SP-20147",
    accountId: "ACC-1008",
    date: "2024-04-29",
    category: "food_dining",
    amount: 414000,
    currency: "VND",
    description: "Ăn uống ngày 29/04"
  },
  {
    id: "SP-20148",
    accountId: "ACC-1002",
    date: "2024-05-12",
    category: "food_dining",
    amount: 315000,
    currency: "VND",
    description: "Ăn uống ngày 12/05"
  },
  {
    id: "SP-20149",
    accountId: "ACC-1009",
    date: "2024-02-09",
    category: "food_dining",
    amount: 29,
    currency: "USD",
    description: "Ăn uống ngày 09/02"
  },
  {
    id: "SP-20150",
    accountId: "ACC-1009",
    date: "2023-01-16",
    category: "shopping",
    amount: 4672000,
    currency: "VND",
    description: "Quần áo ngày 16/01"
  },
  {
    id: "SP-20151",
    accountId: "ACC-1004",
    date: "2024-01-29",
    category: "utilities",
    amount: 2201000,
    currency: "VND",
    description: "Điện ngày 29/01"
  },
  {
    id: "SP-20152",
    accountId: "ACC-1008",
    date: "2024-03-12",
    category: "transportation",
    amount: 748000,
    currency: "VND",
    description: "Xăng xe ngày 12/03"
  },
  {
    id: "SP-20153",
    accountId: "ACC-1001",
    date: "2024-04-05",
    category: "food_dining",
    amount: 2796000,
    currency: "VND",
    description: "Ăn uống ngày 05/04"
  },
  {
    id: "SP-20154",
    accountId: "ACC-1010",
    date: "2024-01-03",
    category: "food_dining",
    amount: 1237000,
    currency: "VND",
    description: "Ăn uống ngày 03/01"
  },
  {
    id: "SP-20155",
    accountId: "ACC-1006",
    date: "2024-02-07",
    category: "transportation",
    amount: 900000,
    currency: "VND",
    description: "Xăng xe ngày 07/02"
  },
  {
    id: "SP-20156",
    accountId: "ACC-1005",
    date: "2023-02-22",
    category: "shopping",
    amount: 6617000,
    currency: "VND",
    description: "Quần áo ngày 22/02"
  },
  {
    id: "SP-20157",
    accountId: "ACC-1014",
    date: "2023-12-24",
    category: "utilities",
    amount: 2880000,
    currency: "VND",
    description: "Điện ngày 24/12"
  },
  {
    id: "SP-20158",
    accountId: "ACC-1004",
    date: "2024-05-22",
    category: "food_dining",
    amount: 2483000,
    currency: "VND",
    description: "Ăn uống ngày 22/05"
  },
  {
    id: "SP-20159",
    accountId: "ACC-1003",
    date: "2023-12-16",
    category: "shopping",
    amount: 8578000,
    currency: "VND",
    description: "Quần áo ngày 16/12"
  },
  {
    id: "SP-20160",
    accountId: "ACC-1012",
    date: "2024-06-07",
    category: "entertainment",
    amount: 107000,
    currency: "VND",
    description: "Xem phim ngày 07/06"
  },
  {
    id: "SP-20161",
    accountId: "ACC-1006",
    date: "2023-04-09",
    category: "transportation",
    amount: 856000,
    currency: "VND",
    description: "Xăng xe ngày 09/04"
  },
  {
    id: "SP-20162",
    accountId: "ACC-1014",
    date: "2023-08-14",
    category: "shopping",
    amount: 3853000,
    currency: "VND",
    description: "Quần áo ngày 14/08"
  },
  {
    id: "SP-20163",
    accountId: "ACC-1003",
    date: "2023-07-13",
    category: "shopping",
    amount: 3754000,
    currency: "VND",
    description: "Quần áo ngày 13/07"
  },
  {
    id: "SP-20164",
    accountId: "ACC-1006",
    date: "2024-01-07",
    category: "transportation",
    amount: 377000,
    currency: "VND",
    description: "Xăng xe ngày 07/01"
  },
  {
    id: "SP-20165",
    accountId: "ACC-1010",
    date: "2024-03-19",
    category: "shopping",
    amount: 1486000,
    currency: "VND",
    description: "Quần áo ngày 19/03"
  },
  {
    id: "SP-20166",
    accountId: "ACC-1007",
    date: "2023-10-24",
    category: "shopping",
    amount: 4139000,
    currency: "VND",
    description: "Quần áo ngày 24/10"
  },
  {
    id: "SP-20167",
    accountId: "ACC-1010",
    date: "2023-04-19",
    category: "food_dining",
    amount: 106,
    currency: "USD",
    description: "Ăn uống ngày 19/04"
  },
  {
    id: "SP-20168",
    accountId: "ACC-1012",
    date: "2023-07-31",
    category: "transportation",
    amount: 939000,
    currency: "VND",
    description: "Xăng xe ngày 31/07"
  },
  {
    id: "SP-20169",
    accountId: "ACC-1013",
    date: "2024-02-16",
    category: "food_dining",
    amount: 1906000,
    currency: "VND",
    description: "Ăn uống ngày 16/02"
  },
  {
    id: "SP-20170",
    accountId: "ACC-1007",
    date: "2023-08-03",
    category: "food_dining",
    amount: 1543000,
    currency: "VND",
    description: "Ăn uống ngày 03/08"
  },
  {
    id: "SP-20171",
    accountId: "ACC-1002",
    date: "2023-07-18",
    category: "shopping",
    amount: 4260000,
    currency: "VND",
    description: "Quần áo ngày 18/07"
  },
  {
    id: "SP-20172",
    accountId: "ACC-1003",
    date: "2023-05-09",
    category: "food_dining",
    amount: 1606000,
    currency: "VND",
    description: "Ăn uống ngày 09/05"
  },
  {
    id: "SP-20173",
    accountId: "ACC-1011",
    date: "2023-02-28",
    category: "transportation",
    amount: 925000,
    currency: "VND",
    description: "Xăng xe ngày 28/02"
  },
  {
    id: "SP-20174",
    accountId: "ACC-1001",
    date: "2023-04-13",
    category: "food_dining",
    amount: 1900000,
    currency: "VND",
    description: "Ăn uống ngày 13/04"
  },
  {
    id: "SP-20175",
    accountId: "ACC-1009",
    date: "2023-04-09",
    category: "housing",
    amount: 13772000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 09/04"
  },
  {
    id: "SP-20176",
    accountId: "ACC-1011",
    date: "2024-03-11",
    category: "utilities",
    amount: 903000,
    currency: "VND",
    description: "Điện ngày 11/03"
  },
  {
    id: "SP-20177",
    accountId: "ACC-1012",
    date: "2023-08-23",
    category: "shopping",
    amount: 4731000,
    currency: "VND",
    description: "Quần áo ngày 23/08"
  },
  {
    id: "SP-20178",
    accountId: "ACC-1009",
    date: "2024-06-11",
    category: "transportation",
    amount: 672000,
    currency: "VND",
    description: "Xăng xe ngày 11/06"
  },
  {
    id: "SP-20179",
    accountId: "ACC-1013",
    date: "2024-04-25",
    category: "utilities",
    amount: 1216000,
    currency: "VND",
    description: "Điện ngày 25/04"
  },
  {
    id: "SP-20180",
    accountId: "ACC-1006",
    date: "2023-04-25",
    category: "food_dining",
    amount: 1944000,
    currency: "VND",
    description: "Ăn uống ngày 25/04"
  },
  {
    id: "SP-20181",
    accountId: "ACC-1008",
    date: "2023-11-27",
    category: "food_dining",
    amount: 112000,
    currency: "VND",
    description: "Ăn uống ngày 27/11"
  },
  {
    id: "SP-20182",
    accountId: "ACC-1012",
    date: "2024-04-24",
    category: "utilities",
    amount: 1767000,
    currency: "VND",
    description: "Điện ngày 24/04"
  },
  {
    id: "SP-20183",
    accountId: "ACC-1004",
    date: "2023-06-20",
    category: "transportation",
    amount: 674000,
    currency: "VND",
    description: "Xăng xe ngày 20/06"
  },
  {
    id: "SP-20184",
    accountId: "ACC-1006",
    date: "2023-02-21",
    category: "entertainment",
    amount: 148000,
    currency: "VND",
    description: "Xem phim ngày 21/02"
  },
  {
    id: "SP-20185",
    accountId: "ACC-1014",
    date: "2024-02-27",
    category: "transportation",
    amount: 598000,
    currency: "VND",
    description: "Xăng xe ngày 27/02"
  },
  {
    id: "SP-20186",
    accountId: "ACC-1013",
    date: "2024-05-23",
    category: "shopping",
    amount: 2641000,
    currency: "VND",
    description: "Quần áo ngày 23/05"
  },
  {
    id: "SP-20187",
    accountId: "ACC-1009",
    date: "2023-02-28",
    category: "education",
    amount: 4527000,
    currency: "VND",
    description: "Học phí ngày 28/02"
  },
  {
    id: "SP-20188",
    accountId: "ACC-1010",
    date: "2023-11-20",
    category: "food_dining",
    amount: 2121000,
    currency: "VND",
    description: "Ăn uống ngày 20/11"
  },
  {
    id: "SP-20189",
    accountId: "ACC-1002",
    date: "2023-06-11",
    category: "food_dining",
    amount: 1670000,
    currency: "VND",
    description: "Ăn uống ngày 11/06"
  },
  {
    id: "SP-20190",
    accountId: "ACC-1001",
    date: "2023-07-25",
    category: "food_dining",
    amount: 95,
    currency: "USD",
    description: "Ăn uống ngày 25/07"
  },
  {
    id: "SP-20191",
    accountId: "ACC-1013",
    date: "2023-01-30",
    category: "education",
    amount: 7441000,
    currency: "VND",
    description: "Học phí ngày 30/01"
  },
  {
    id: "SP-20192",
    accountId: "ACC-1010",
    date: "2024-01-15",
    category: "food_dining",
    amount: 584000,
    currency: "VND",
    description: "Ăn uống ngày 15/01"
  },
  {
    id: "SP-20193",
    accountId: "ACC-1013",
    date: "2023-10-04",
    category: "utilities",
    amount: 2701000,
    currency: "VND",
    description: "Điện ngày 04/10"
  },
  {
    id: "SP-20194",
    accountId: "ACC-1008",
    date: "2023-12-16",
    category: "utilities",
    amount: 950000,
    currency: "VND",
    description: "Điện ngày 16/12"
  },
  {
    id: "SP-20195",
    accountId: "ACC-1003",
    date: "2023-05-11",
    category: "food_dining",
    amount: 26,
    currency: "USD",
    description: "Ăn uống ngày 11/05"
  },
  {
    id: "SP-20196",
    accountId: "ACC-1011",
    date: "2023-03-23",
    category: "investment",
    amount: 16566000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 23/03"
  },
  {
    id: "SP-20197",
    accountId: "ACC-1003",
    date: "2023-12-30",
    category: "food_dining",
    amount: 1461000,
    currency: "VND",
    description: "Ăn uống ngày 30/12"
  },
  {
    id: "SP-20198",
    accountId: "ACC-1009",
    date: "2023-12-01",
    category: "food_dining",
    amount: 2227000,
    currency: "VND",
    description: "Ăn uống ngày 01/12"
  },
  {
    id: "SP-20199",
    accountId: "ACC-1007",
    date: "2023-09-21",
    category: "health_fitness",
    amount: 2069000,
    currency: "VND",
    description: "Khám bệnh ngày 21/09"
  },
  {
    id: "SP-20200",
    accountId: "ACC-1010",
    date: "2023-11-30",
    category: "entertainment",
    amount: 1786000,
    currency: "VND",
    description: "Xem phim ngày 30/11"
  },
  {
    id: "SP-20201",
    accountId: "ACC-1010",
    date: "2024-05-31",
    category: "food_dining",
    amount: 1154000,
    currency: "VND",
    description: "Ăn uống ngày 31/05"
  },
  {
    id: "SP-20202",
    accountId: "ACC-1001",
    date: "2024-03-14",
    category: "housing",
    amount: 16703000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 14/03"
  },
  {
    id: "SP-20203",
    accountId: "ACC-1005",
    date: "2023-07-19",
    category: "food_dining",
    amount: 219000,
    currency: "VND",
    description: "Ăn uống ngày 19/07"
  },
  {
    id: "SP-20204",
    accountId: "ACC-1014",
    date: "2023-03-02",
    category: "housing",
    amount: 13352000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 02/03"
  },
  {
    id: "SP-20205",
    accountId: "ACC-1009",
    date: "2023-06-16",
    category: "entertainment",
    amount: 461000,
    currency: "VND",
    description: "Xem phim ngày 16/06"
  },
  {
    id: "SP-20206",
    accountId: "ACC-1009",
    date: "2023-02-09",
    category: "health_fitness",
    amount: 2580000,
    currency: "VND",
    description: "Khám bệnh ngày 09/02"
  },
  {
    id: "SP-20207",
    accountId: "ACC-1010",
    date: "2023-12-22",
    category: "housing",
    amount: 14666000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 22/12"
  },
  {
    id: "SP-20208",
    accountId: "ACC-1009",
    date: "2024-02-28",
    category: "housing",
    amount: 8205000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 28/02"
  },
  {
    id: "SP-20209",
    accountId: "ACC-1001",
    date: "2024-03-06",
    category: "utilities",
    amount: 2991000,
    currency: "VND",
    description: "Điện ngày 06/03"
  },
  {
    id: "SP-20210",
    accountId: "ACC-1013",
    date: "2023-02-19",
    category: "shopping",
    amount: 8195000,
    currency: "VND",
    description: "Quần áo ngày 19/02"
  },
  {
    id: "SP-20211",
    accountId: "ACC-1002",
    date: "2023-06-25",
    category: "travel",
    amount: 21764000,
    currency: "VND",
    description: "Vé máy bay ngày 25/06"
  },
  {
    id: "SP-20212",
    accountId: "ACC-1007",
    date: "2023-08-21",
    category: "transportation",
    amount: 351000,
    currency: "VND",
    description: "Xăng xe ngày 21/08"
  },
  {
    id: "SP-20213",
    accountId: "ACC-1009",
    date: "2024-01-31",
    category: "utilities",
    amount: 433000,
    currency: "VND",
    description: "Điện ngày 31/01"
  },
  {
    id: "SP-20214",
    accountId: "ACC-1003",
    date: "2023-06-09",
    category: "travel",
    amount: 16385000,
    currency: "VND",
    description: "Vé máy bay ngày 09/06"
  },
  {
    id: "SP-20215",
    accountId: "ACC-1010",
    date: "2023-09-25",
    category: "utilities",
    amount: 2276000,
    currency: "VND",
    description: "Điện ngày 25/09"
  },
  {
    id: "SP-20216",
    accountId: "ACC-1003",
    date: "2024-05-31",
    category: "utilities",
    amount: 552000,
    currency: "VND",
    description: "Điện ngày 31/05"
  },
  {
    id: "SP-20217",
    accountId: "ACC-1004",
    date: "2023-07-22",
    category: "other",
    amount: 94000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 22/07"
  },
  {
    id: "SP-20218",
    accountId: "ACC-1003",
    date: "2023-01-04",
    category: "shopping",
    amount: 6046000,
    currency: "VND",
    description: "Quần áo ngày 04/01"
  },
  {
    id: "SP-20219",
    accountId: "ACC-1010",
    date: "2024-05-14",
    category: "entertainment",
    amount: 1990000,
    currency: "VND",
    description: "Xem phim ngày 14/05"
  },
  {
    id: "SP-20220",
    accountId: "ACC-1005",
    date: "2023-08-02",
    category: "food_dining",
    amount: 456000,
    currency: "VND",
    description: "Ăn uống ngày 02/08"
  },
  {
    id: "SP-20221",
    accountId: "ACC-1009",
    date: "2023-09-02",
    category: "health_fitness",
    amount: 546000,
    currency: "VND",
    description: "Khám bệnh ngày 02/09"
  },
  {
    id: "SP-20222",
    accountId: "ACC-1006",
    date: "2024-01-28",
    category: "shopping",
    amount: 9078000,
    currency: "VND",
    description: "Quần áo ngày 28/01"
  },
  {
    id: "SP-20223",
    accountId: "ACC-1005",
    date: "2024-01-30",
    category: "utilities",
    amount: 111,
    currency: "USD",
    description: "Điện ngày 30/01"
  },
  {
    id: "SP-20224",
    accountId: "ACC-1011",
    date: "2023-01-08",
    category: "utilities",
    amount: 461000,
    currency: "VND",
    description: "Điện ngày 08/01"
  },
  {
    id: "SP-20225",
    accountId: "ACC-1007",
    date: "2024-03-16",
    category: "transportation",
    amount: 154000,
    currency: "VND",
    description: "Xăng xe ngày 16/03"
  },
  {
    id: "SP-20226",
    accountId: "ACC-1007",
    date: "2023-03-09",
    category: "shopping",
    amount: 4740000,
    currency: "VND",
    description: "Quần áo ngày 09/03"
  },
  {
    id: "SP-20227",
    accountId: "ACC-1014",
    date: "2023-05-27",
    category: "entertainment",
    amount: 925000,
    currency: "VND",
    description: "Xem phim ngày 27/05"
  },
  {
    id: "SP-20228",
    accountId: "ACC-1009",
    date: "2023-01-10",
    category: "food_dining",
    amount: 2894000,
    currency: "VND",
    description: "Ăn uống ngày 10/01"
  },
  {
    id: "SP-20229",
    accountId: "ACC-1001",
    date: "2023-03-15",
    category: "utilities",
    amount: 2741000,
    currency: "VND",
    description: "Điện ngày 15/03"
  },
  {
    id: "SP-20230",
    accountId: "ACC-1011",
    date: "2023-01-28",
    category: "other",
    amount: 983000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 28/01"
  },
  {
    id: "SP-20231",
    accountId: "ACC-1002",
    date: "2024-01-14",
    category: "transportation",
    amount: 730000,
    currency: "VND",
    description: "Xăng xe ngày 14/01"
  },
  {
    id: "SP-20232",
    accountId: "ACC-1006",
    date: "2023-07-22",
    category: "shopping",
    amount: 1359000,
    currency: "VND",
    description: "Quần áo ngày 22/07"
  },
  {
    id: "SP-20233",
    accountId: "ACC-1002",
    date: "2023-03-01",
    category: "food_dining",
    amount: 2425000,
    currency: "VND",
    description: "Ăn uống ngày 01/03"
  },
  {
    id: "SP-20234",
    accountId: "ACC-1004",
    date: "2024-04-03",
    category: "entertainment",
    amount: 987000,
    currency: "VND",
    description: "Xem phim ngày 03/04"
  },
  {
    id: "SP-20235",
    accountId: "ACC-1005",
    date: "2023-03-10",
    category: "education",
    amount: 10131000,
    currency: "VND",
    description: "Học phí ngày 10/03"
  },
  {
    id: "SP-20236",
    accountId: "ACC-1013",
    date: "2023-05-19",
    category: "food_dining",
    amount: 1028000,
    currency: "VND",
    description: "Ăn uống ngày 19/05"
  },
  {
    id: "SP-20237",
    accountId: "ACC-1003",
    date: "2024-01-29",
    category: "shopping",
    amount: 3938000,
    currency: "VND",
    description: "Quần áo ngày 29/01"
  },
  {
    id: "SP-20238",
    accountId: "ACC-1014",
    date: "2024-04-26",
    category: "transportation",
    amount: 9,
    currency: "USD",
    description: "Xăng xe ngày 26/04"
  },
  {
    id: "SP-20239",
    accountId: "ACC-1013",
    date: "2023-04-19",
    category: "investment",
    amount: 11489000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 19/04"
  },
  {
    id: "SP-20240",
    accountId: "ACC-1004",
    date: "2024-02-25",
    category: "entertainment",
    amount: 188000,
    currency: "VND",
    description: "Xem phim ngày 25/02"
  },
  {
    id: "SP-20241",
    accountId: "ACC-1001",
    date: "2024-02-14",
    category: "shopping",
    amount: 2604000,
    currency: "VND",
    description: "Quần áo ngày 14/02"
  },
  {
    id: "SP-20242",
    accountId: "ACC-1008",
    date: "2023-03-01",
    category: "utilities",
    amount: 1821000,
    currency: "VND",
    description: "Điện ngày 01/03"
  },
  {
    id: "SP-20243",
    accountId: "ACC-1007",
    date: "2023-06-22",
    category: "food_dining",
    amount: 2035000,
    currency: "VND",
    description: "Ăn uống ngày 22/06"
  },
  {
    id: "SP-20244",
    accountId: "ACC-1002",
    date: "2023-08-21",
    category: "food_dining",
    amount: 2643000,
    currency: "VND",
    description: "Ăn uống ngày 21/08"
  },
  {
    id: "SP-20245",
    accountId: "ACC-1011",
    date: "2023-08-09",
    category: "entertainment",
    amount: 51,
    currency: "USD",
    description: "Xem phim ngày 09/08"
  },
  {
    id: "SP-20246",
    accountId: "ACC-1009",
    date: "2024-02-23",
    category: "shopping",
    amount: 3913000,
    currency: "VND",
    description: "Quần áo ngày 23/02"
  },
  {
    id: "SP-20247",
    accountId: "ACC-1014",
    date: "2024-01-06",
    category: "shopping",
    amount: 2680000,
    currency: "VND",
    description: "Quần áo ngày 06/01"
  },
  {
    id: "SP-20248",
    accountId: "ACC-1011",
    date: "2023-06-25",
    category: "shopping",
    amount: 3223000,
    currency: "VND",
    description: "Quần áo ngày 25/06"
  },
  {
    id: "SP-20249",
    accountId: "ACC-1010",
    date: "2023-04-30",
    category: "shopping",
    amount: 4180000,
    currency: "VND",
    description: "Quần áo ngày 30/04"
  },
  {
    id: "SP-20250",
    accountId: "ACC-1011",
    date: "2023-03-28",
    category: "shopping",
    amount: 4508000,
    currency: "VND",
    description: "Quần áo ngày 28/03"
  },
  {
    id: "SP-20251",
    accountId: "ACC-1008",
    date: "2023-09-25",
    category: "shopping",
    amount: 8906000,
    currency: "VND",
    description: "Quần áo ngày 25/09"
  },
  {
    id: "SP-20252",
    accountId: "ACC-1011",
    date: "2024-03-13",
    category: "shopping",
    amount: 59,
    currency: "USD",
    description: "Quần áo ngày 13/03"
  },
  {
    id: "SP-20253",
    accountId: "ACC-1013",
    date: "2023-12-10",
    category: "utilities",
    amount: 1626000,
    currency: "VND",
    description: "Điện ngày 10/12"
  },
  {
    id: "SP-20254",
    accountId: "ACC-1014",
    date: "2024-05-20",
    category: "food_dining",
    amount: 632000,
    currency: "VND",
    description: "Ăn uống ngày 20/05"
  },
  {
    id: "SP-20255",
    accountId: "ACC-1007",
    date: "2023-09-08",
    category: "utilities",
    amount: 2940000,
    currency: "VND",
    description: "Điện ngày 08/09"
  },
  {
    id: "SP-20256",
    accountId: "ACC-1002",
    date: "2024-05-19",
    category: "investment",
    amount: 40346000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 19/05"
  },
  {
    id: "SP-20257",
    accountId: "ACC-1013",
    date: "2024-06-21",
    category: "education",
    amount: 3047000,
    currency: "VND",
    description: "Học phí ngày 21/06"
  },
  {
    id: "SP-20258",
    accountId: "ACC-1004",
    date: "2023-07-02",
    category: "transportation",
    amount: 648000,
    currency: "VND",
    description: "Xăng xe ngày 02/07"
  },
  {
    id: "SP-20259",
    accountId: "ACC-1004",
    date: "2024-05-25",
    category: "transportation",
    amount: 411000,
    currency: "VND",
    description: "Xăng xe ngày 25/05"
  },
  {
    id: "SP-20260",
    accountId: "ACC-1001",
    date: "2024-04-16",
    category: "food_dining",
    amount: 2444000,
    currency: "VND",
    description: "Ăn uống ngày 16/04"
  },
  {
    id: "SP-20261",
    accountId: "ACC-1004",
    date: "2024-04-18",
    category: "utilities",
    amount: 2146000,
    currency: "VND",
    description: "Điện ngày 18/04"
  },
  {
    id: "SP-20262",
    accountId: "ACC-1001",
    date: "2023-02-12",
    category: "food_dining",
    amount: 1258000,
    currency: "VND",
    description: "Ăn uống ngày 12/02"
  },
  {
    id: "SP-20263",
    accountId: "ACC-1008",
    date: "2024-03-30",
    category: "shopping",
    amount: 2557000,
    currency: "VND",
    description: "Quần áo ngày 30/03"
  },
  {
    id: "SP-20264",
    accountId: "ACC-1009",
    date: "2024-06-11",
    category: "shopping",
    amount: 336,
    currency: "USD",
    description: "Quần áo ngày 11/06"
  },
  {
    id: "SP-20265",
    accountId: "ACC-1003",
    date: "2023-03-11",
    category: "shopping",
    amount: 4841000,
    currency: "VND",
    description: "Quần áo ngày 11/03"
  },
  {
    id: "SP-20266",
    accountId: "ACC-1001",
    date: "2023-05-09",
    category: "utilities",
    amount: 419000,
    currency: "VND",
    description: "Điện ngày 09/05"
  },
  {
    id: "SP-20267",
    accountId: "ACC-1014",
    date: "2023-06-03",
    category: "education",
    amount: 8208000,
    currency: "VND",
    description: "Học phí ngày 03/06"
  },
  {
    id: "SP-20268",
    accountId: "ACC-1014",
    date: "2023-08-29",
    category: "shopping",
    amount: 5812000,
    currency: "VND",
    description: "Quần áo ngày 29/08"
  },
  {
    id: "SP-20269",
    accountId: "ACC-1002",
    date: "2023-03-07",
    category: "entertainment",
    amount: 262000,
    currency: "VND",
    description: "Xem phim ngày 07/03"
  },
  {
    id: "SP-20270",
    accountId: "ACC-1013",
    date: "2024-03-22",
    category: "food_dining",
    amount: 2935000,
    currency: "VND",
    description: "Ăn uống ngày 22/03"
  },
  {
    id: "SP-20271",
    accountId: "ACC-1012",
    date: "2024-01-27",
    category: "transportation",
    amount: 34,
    currency: "USD",
    description: "Xăng xe ngày 27/01"
  },
  {
    id: "SP-20272",
    accountId: "ACC-1013",
    date: "2023-12-12",
    category: "investment",
    amount: 8127000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 12/12"
  },
  {
    id: "SP-20273",
    accountId: "ACC-1006",
    date: "2023-07-02",
    category: "shopping",
    amount: 854000,
    currency: "VND",
    description: "Quần áo ngày 02/07"
  },
  {
    id: "SP-20274",
    accountId: "ACC-1014",
    date: "2023-11-06",
    category: "food_dining",
    amount: 422000,
    currency: "VND",
    description: "Ăn uống ngày 06/11"
  },
  {
    id: "SP-20275",
    accountId: "ACC-1014",
    date: "2023-03-01",
    category: "education",
    amount: 12326000,
    currency: "VND",
    description: "Học phí ngày 01/03"
  },
  {
    id: "SP-20276",
    accountId: "ACC-1002",
    date: "2024-01-06",
    category: "travel",
    amount: 8610000,
    currency: "VND",
    description: "Vé máy bay ngày 06/01"
  },
  {
    id: "SP-20277",
    accountId: "ACC-1012",
    date: "2023-05-07",
    category: "shopping",
    amount: 9042000,
    currency: "VND",
    description: "Quần áo ngày 07/05"
  },
  {
    id: "SP-20278",
    accountId: "ACC-1005",
    date: "2024-06-03",
    category: "shopping",
    amount: 4425000,
    currency: "VND",
    description: "Quần áo ngày 03/06"
  },
  {
    id: "SP-20279",
    accountId: "ACC-1013",
    date: "2024-01-31",
    category: "entertainment",
    amount: 926000,
    currency: "VND",
    description: "Xem phim ngày 31/01"
  },
  {
    id: "SP-20280",
    accountId: "ACC-1013",
    date: "2024-06-13",
    category: "food_dining",
    amount: 200000,
    currency: "VND",
    description: "Ăn uống ngày 13/06"
  },
  {
    id: "SP-20281",
    accountId: "ACC-1006",
    date: "2023-08-14",
    category: "utilities",
    amount: 2690000,
    currency: "VND",
    description: "Điện ngày 14/08"
  },
  {
    id: "SP-20282",
    accountId: "ACC-1006",
    date: "2024-04-03",
    category: "housing",
    amount: 14619000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 03/04"
  },
  {
    id: "SP-20283",
    accountId: "ACC-1003",
    date: "2023-01-01",
    category: "housing",
    amount: 11751000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 01/01"
  },
  {
    id: "SP-20284",
    accountId: "ACC-1003",
    date: "2024-06-21",
    category: "food_dining",
    amount: 146000,
    currency: "VND",
    description: "Ăn uống ngày 21/06"
  },
  {
    id: "SP-20285",
    accountId: "ACC-1007",
    date: "2023-05-04",
    category: "housing",
    amount: 23161000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 04/05"
  },
  {
    id: "SP-20286",
    accountId: "ACC-1002",
    date: "2023-10-14",
    category: "transportation",
    amount: 180000,
    currency: "VND",
    description: "Xăng xe ngày 14/10"
  },
  {
    id: "SP-20287",
    accountId: "ACC-1008",
    date: "2024-01-08",
    category: "housing",
    amount: 19233000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 08/01"
  },
  {
    id: "SP-20288",
    accountId: "ACC-1006",
    date: "2024-04-13",
    category: "entertainment",
    amount: 146000,
    currency: "VND",
    description: "Xem phim ngày 13/04"
  },
  {
    id: "SP-20289",
    accountId: "ACC-1004",
    date: "2024-06-12",
    category: "shopping",
    amount: 2551000,
    currency: "VND",
    description: "Quần áo ngày 12/06"
  },
  {
    id: "SP-20290",
    accountId: "ACC-1005",
    date: "2023-04-08",
    category: "food_dining",
    amount: 1217000,
    currency: "VND",
    description: "Ăn uống ngày 08/04"
  },
  {
    id: "SP-20291",
    accountId: "ACC-1008",
    date: "2023-01-27",
    category: "education",
    amount: 876000,
    currency: "VND",
    description: "Học phí ngày 27/01"
  },
  {
    id: "SP-20292",
    accountId: "ACC-1004",
    date: "2024-01-01",
    category: "travel",
    amount: 13307000,
    currency: "VND",
    description: "Vé máy bay ngày 01/01"
  },
  {
    id: "SP-20293",
    accountId: "ACC-1003",
    date: "2023-04-19",
    category: "housing",
    amount: 464,
    currency: "USD",
    description: "Tiền thuê nhà ngày 19/04"
  },
  {
    id: "SP-20294",
    accountId: "ACC-1014",
    date: "2023-11-06",
    category: "shopping",
    amount: 8164000,
    currency: "VND",
    description: "Quần áo ngày 06/11"
  },
  {
    id: "SP-20295",
    accountId: "ACC-1005",
    date: "2024-06-10",
    category: "utilities",
    amount: 298000,
    currency: "VND",
    description: "Điện ngày 10/06"
  },
  {
    id: "SP-20296",
    accountId: "ACC-1008",
    date: "2023-05-05",
    category: "shopping",
    amount: 9442000,
    currency: "VND",
    description: "Quần áo ngày 05/05"
  },
  {
    id: "SP-20297",
    accountId: "ACC-1013",
    date: "2023-09-26",
    category: "education",
    amount: 2897000,
    currency: "VND",
    description: "Học phí ngày 26/09"
  },
  {
    id: "SP-20298",
    accountId: "ACC-1013",
    date: "2023-10-20",
    category: "transportation",
    amount: 777000,
    currency: "VND",
    description: "Xăng xe ngày 20/10"
  },
  {
    id: "SP-20299",
    accountId: "ACC-1007",
    date: "2024-03-26",
    category: "food_dining",
    amount: 48,
    currency: "USD",
    description: "Ăn uống ngày 26/03"
  },
  {
    id: "SP-20300",
    accountId: "ACC-1003",
    date: "2023-11-02",
    category: "entertainment",
    amount: 1511000,
    currency: "VND",
    description: "Xem phim ngày 02/11"
  },
  {
    id: "SP-20301",
    accountId: "ACC-1008",
    date: "2023-04-18",
    category: "travel",
    amount: 10461000,
    currency: "VND",
    description: "Vé máy bay ngày 18/04"
  },
  {
    id: "SP-20302",
    accountId: "ACC-1003",
    date: "2024-03-13",
    category: "shopping",
    amount: 365,
    currency: "USD",
    description: "Quần áo ngày 13/03"
  },
  {
    id: "SP-20303",
    accountId: "ACC-1014",
    date: "2024-05-15",
    category: "shopping",
    amount: 4642000,
    currency: "VND",
    description: "Quần áo ngày 15/05"
  },
  {
    id: "SP-20304",
    accountId: "ACC-1001",
    date: "2023-12-13",
    category: "education",
    amount: 4377000,
    currency: "VND",
    description: "Học phí ngày 13/12"
  },
  {
    id: "SP-20305",
    accountId: "ACC-1004",
    date: "2023-11-01",
    category: "food_dining",
    amount: 69,
    currency: "USD",
    description: "Ăn uống ngày 01/11"
  },
  {
    id: "SP-20306",
    accountId: "ACC-1014",
    date: "2023-10-24",
    category: "food_dining",
    amount: 1141000,
    currency: "VND",
    description: "Ăn uống ngày 24/10"
  },
  {
    id: "SP-20307",
    accountId: "ACC-1004",
    date: "2023-01-18",
    category: "utilities",
    amount: 1614000,
    currency: "VND",
    description: "Điện ngày 18/01"
  },
  {
    id: "SP-20308",
    accountId: "ACC-1003",
    date: "2023-02-27",
    category: "entertainment",
    amount: 309000,
    currency: "VND",
    description: "Xem phim ngày 27/02"
  },
  {
    id: "SP-20309",
    accountId: "ACC-1004",
    date: "2023-11-10",
    category: "transportation",
    amount: 205000,
    currency: "VND",
    description: "Xăng xe ngày 10/11"
  },
  {
    id: "SP-20310",
    accountId: "ACC-1003",
    date: "2023-08-14",
    category: "food_dining",
    amount: 2146000,
    currency: "VND",
    description: "Ăn uống ngày 14/08"
  },
  {
    id: "SP-20311",
    accountId: "ACC-1001",
    date: "2023-10-05",
    category: "transportation",
    amount: 779000,
    currency: "VND",
    description: "Xăng xe ngày 05/10"
  },
  {
    id: "SP-20312",
    accountId: "ACC-1008",
    date: "2024-02-12",
    category: "food_dining",
    amount: 109,
    currency: "USD",
    description: "Ăn uống ngày 12/02"
  },
  {
    id: "SP-20313",
    accountId: "ACC-1008",
    date: "2024-05-18",
    category: "food_dining",
    amount: 2838000,
    currency: "VND",
    description: "Ăn uống ngày 18/05"
  },
  {
    id: "SP-20314",
    accountId: "ACC-1009",
    date: "2023-09-28",
    category: "transportation",
    amount: 932000,
    currency: "VND",
    description: "Xăng xe ngày 28/09"
  },
  {
    id: "SP-20315",
    accountId: "ACC-1005",
    date: "2024-04-10",
    category: "utilities",
    amount: 1425000,
    currency: "VND",
    description: "Điện ngày 10/04"
  },
  {
    id: "SP-20316",
    accountId: "ACC-1001",
    date: "2024-05-03",
    category: "shopping",
    amount: 5592000,
    currency: "VND",
    description: "Quần áo ngày 03/05"
  },
  {
    id: "SP-20317",
    accountId: "ACC-1007",
    date: "2023-10-16",
    category: "utilities",
    amount: 1386000,
    currency: "VND",
    description: "Điện ngày 16/10"
  },
  {
    id: "SP-20318",
    accountId: "ACC-1008",
    date: "2023-08-03",
    category: "transportation",
    amount: 246000,
    currency: "VND",
    description: "Xăng xe ngày 03/08"
  },
  {
    id: "SP-20319",
    accountId: "ACC-1004",
    date: "2023-03-30",
    category: "transportation",
    amount: 475000,
    currency: "VND",
    description: "Xăng xe ngày 30/03"
  },
  {
    id: "SP-20320",
    accountId: "ACC-1012",
    date: "2023-09-11",
    category: "entertainment",
    amount: 1757000,
    currency: "VND",
    description: "Xem phim ngày 11/09"
  },
  {
    id: "SP-20321",
    accountId: "ACC-1012",
    date: "2023-07-23",
    category: "entertainment",
    amount: 233000,
    currency: "VND",
    description: "Xem phim ngày 23/07"
  },
  {
    id: "SP-20322",
    accountId: "ACC-1006",
    date: "2024-01-25",
    category: "food_dining",
    amount: 74,
    currency: "USD",
    description: "Ăn uống ngày 25/01"
  },
  {
    id: "SP-20323",
    accountId: "ACC-1002",
    date: "2023-12-25",
    category: "shopping",
    amount: 6029000,
    currency: "VND",
    description: "Quần áo ngày 25/12"
  },
  {
    id: "SP-20324",
    accountId: "ACC-1013",
    date: "2024-06-29",
    category: "food_dining",
    amount: 2896000,
    currency: "VND",
    description: "Ăn uống ngày 29/06"
  },
  {
    id: "SP-20325",
    accountId: "ACC-1004",
    date: "2023-08-25",
    category: "health_fitness",
    amount: 3323000,
    currency: "VND",
    description: "Khám bệnh ngày 25/08"
  },
  {
    id: "SP-20326",
    accountId: "ACC-1011",
    date: "2023-05-06",
    category: "shopping",
    amount: 7050000,
    currency: "VND",
    description: "Quần áo ngày 06/05"
  },
  {
    id: "SP-20327",
    accountId: "ACC-1004",
    date: "2023-11-16",
    category: "entertainment",
    amount: 1340000,
    currency: "VND",
    description: "Xem phim ngày 16/11"
  },
  {
    id: "SP-20328",
    accountId: "ACC-1009",
    date: "2023-10-17",
    category: "shopping",
    amount: 857000,
    currency: "VND",
    description: "Quần áo ngày 17/10"
  },
  {
    id: "SP-20329",
    accountId: "ACC-1006",
    date: "2023-08-27",
    category: "transportation",
    amount: 306000,
    currency: "VND",
    description: "Xăng xe ngày 27/08"
  },
  {
    id: "SP-20330",
    accountId: "ACC-1011",
    date: "2023-04-17",
    category: "food_dining",
    amount: 124000,
    currency: "VND",
    description: "Ăn uống ngày 17/04"
  },
  {
    id: "SP-20331",
    accountId: "ACC-1006",
    date: "2024-05-15",
    category: "food_dining",
    amount: 1962000,
    currency: "VND",
    description: "Ăn uống ngày 15/05"
  },
  {
    id: "SP-20332",
    accountId: "ACC-1003",
    date: "2023-12-22",
    category: "utilities",
    amount: 796000,
    currency: "VND",
    description: "Điện ngày 22/12"
  },
  {
    id: "SP-20333",
    accountId: "ACC-1007",
    date: "2024-04-17",
    category: "food_dining",
    amount: 363000,
    currency: "VND",
    description: "Ăn uống ngày 17/04"
  },
  {
    id: "SP-20334",
    accountId: "ACC-1004",
    date: "2023-03-05",
    category: "food_dining",
    amount: 1058000,
    currency: "VND",
    description: "Ăn uống ngày 05/03"
  },
  {
    id: "SP-20335",
    accountId: "ACC-1002",
    date: "2024-01-21",
    category: "transportation",
    amount: 180000,
    currency: "VND",
    description: "Xăng xe ngày 21/01"
  },
  {
    id: "SP-20336",
    accountId: "ACC-1009",
    date: "2024-02-15",
    category: "food_dining",
    amount: 1813000,
    currency: "VND",
    description: "Ăn uống ngày 15/02"
  },
  {
    id: "SP-20337",
    accountId: "ACC-1001",
    date: "2023-03-16",
    category: "food_dining",
    amount: 1742000,
    currency: "VND",
    description: "Ăn uống ngày 16/03"
  },
  {
    id: "SP-20338",
    accountId: "ACC-1013",
    date: "2023-06-27",
    category: "health_fitness",
    amount: 2007000,
    currency: "VND",
    description: "Khám bệnh ngày 27/06"
  },
  {
    id: "SP-20339",
    accountId: "ACC-1011",
    date: "2023-03-30",
    category: "food_dining",
    amount: 334000,
    currency: "VND",
    description: "Ăn uống ngày 30/03"
  },
  {
    id: "SP-20340",
    accountId: "ACC-1001",
    date: "2023-02-26",
    category: "food_dining",
    amount: 1029000,
    currency: "VND",
    description: "Ăn uống ngày 26/02"
  },
  {
    id: "SP-20341",
    accountId: "ACC-1005",
    date: "2024-05-23",
    category: "shopping",
    amount: 712000,
    currency: "VND",
    description: "Quần áo ngày 23/05"
  },
  {
    id: "SP-20342",
    accountId: "ACC-1005",
    date: "2023-05-21",
    category: "food_dining",
    amount: 1369000,
    currency: "VND",
    description: "Ăn uống ngày 21/05"
  },
  {
    id: "SP-20343",
    accountId: "ACC-1010",
    date: "2023-10-23",
    category: "entertainment",
    amount: 1569000,
    currency: "VND",
    description: "Xem phim ngày 23/10"
  },
  {
    id: "SP-20344",
    accountId: "ACC-1008",
    date: "2023-04-19",
    category: "education",
    amount: 6078000,
    currency: "VND",
    description: "Học phí ngày 19/04"
  },
  {
    id: "SP-20345",
    accountId: "ACC-1005",
    date: "2023-09-10",
    category: "investment",
    amount: 34183000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 10/09"
  },
  {
    id: "SP-20346",
    accountId: "ACC-1001",
    date: "2023-09-25",
    category: "food_dining",
    amount: 2465000,
    currency: "VND",
    description: "Ăn uống ngày 25/09"
  },
  {
    id: "SP-20347",
    accountId: "ACC-1013",
    date: "2023-11-04",
    category: "health_fitness",
    amount: 4142000,
    currency: "VND",
    description: "Khám bệnh ngày 04/11"
  },
  {
    id: "SP-20348",
    accountId: "ACC-1009",
    date: "2023-03-11",
    category: "transportation",
    amount: 675000,
    currency: "VND",
    description: "Xăng xe ngày 11/03"
  },
  {
    id: "SP-20349",
    accountId: "ACC-1004",
    date: "2023-09-06",
    category: "food_dining",
    amount: 788000,
    currency: "VND",
    description: "Ăn uống ngày 06/09"
  },
  {
    id: "SP-20350",
    accountId: "ACC-1012",
    date: "2024-06-28",
    category: "health_fitness",
    amount: 1890000,
    currency: "VND",
    description: "Khám bệnh ngày 28/06"
  },
  {
    id: "SP-20351",
    accountId: "ACC-1005",
    date: "2023-03-29",
    category: "travel",
    amount: 12812000,
    currency: "VND",
    description: "Vé máy bay ngày 29/03"
  },
  {
    id: "SP-20352",
    accountId: "ACC-1006",
    date: "2024-01-13",
    category: "transportation",
    amount: 100000,
    currency: "VND",
    description: "Xăng xe ngày 13/01"
  },
  {
    id: "SP-20353",
    accountId: "ACC-1004",
    date: "2024-05-11",
    category: "transportation",
    amount: 554000,
    currency: "VND",
    description: "Xăng xe ngày 11/05"
  },
  {
    id: "SP-20354",
    accountId: "ACC-1013",
    date: "2023-01-24",
    category: "utilities",
    amount: 1106000,
    currency: "VND",
    description: "Điện ngày 24/01"
  },
  {
    id: "SP-20355",
    accountId: "ACC-1010",
    date: "2024-04-17",
    category: "entertainment",
    amount: 1216000,
    currency: "VND",
    description: "Xem phim ngày 17/04"
  },
  {
    id: "SP-20356",
    accountId: "ACC-1007",
    date: "2023-11-23",
    category: "food_dining",
    amount: 1448000,
    currency: "VND",
    description: "Ăn uống ngày 23/11"
  },
  {
    id: "SP-20357",
    accountId: "ACC-1010",
    date: "2023-01-21",
    category: "utilities",
    amount: 981000,
    currency: "VND",
    description: "Điện ngày 21/01"
  },
  {
    id: "SP-20358",
    accountId: "ACC-1012",
    date: "2024-02-23",
    category: "transportation",
    amount: 606000,
    currency: "VND",
    description: "Xăng xe ngày 23/02"
  },
  {
    id: "SP-20359",
    accountId: "ACC-1014",
    date: "2024-06-10",
    category: "transportation",
    amount: 433000,
    currency: "VND",
    description: "Xăng xe ngày 10/06"
  },
  {
    id: "SP-20360",
    accountId: "ACC-1012",
    date: "2023-10-29",
    category: "investment",
    amount: 34251000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 29/10"
  },
  {
    id: "SP-20361",
    accountId: "ACC-1003",
    date: "2023-11-03",
    category: "shopping",
    amount: 1367000,
    currency: "VND",
    description: "Quần áo ngày 03/11"
  },
  {
    id: "SP-20362",
    accountId: "ACC-1005",
    date: "2023-08-31",
    category: "education",
    amount: 14483000,
    currency: "VND",
    description: "Học phí ngày 31/08"
  },
  {
    id: "SP-20363",
    accountId: "ACC-1010",
    date: "2024-05-02",
    category: "travel",
    amount: 3847000,
    currency: "VND",
    description: "Vé máy bay ngày 02/05"
  },
  {
    id: "SP-20364",
    accountId: "ACC-1009",
    date: "2024-05-16",
    category: "education",
    amount: 14696000,
    currency: "VND",
    description: "Học phí ngày 16/05"
  },
  {
    id: "SP-20365",
    accountId: "ACC-1005",
    date: "2023-09-03",
    category: "health_fitness",
    amount: 3437000,
    currency: "VND",
    description: "Khám bệnh ngày 03/09"
  },
  {
    id: "SP-20366",
    accountId: "ACC-1002",
    date: "2023-04-08",
    category: "education",
    amount: 3656000,
    currency: "VND",
    description: "Học phí ngày 08/04"
  },
  {
    id: "SP-20367",
    accountId: "ACC-1009",
    date: "2024-04-23",
    category: "food_dining",
    amount: 1741000,
    currency: "VND",
    description: "Ăn uống ngày 23/04"
  },
  {
    id: "SP-20368",
    accountId: "ACC-1003",
    date: "2023-06-14",
    category: "transportation",
    amount: 469000,
    currency: "VND",
    description: "Xăng xe ngày 14/06"
  },
  {
    id: "SP-20369",
    accountId: "ACC-1006",
    date: "2023-12-11",
    category: "food_dining",
    amount: 2810000,
    currency: "VND",
    description: "Ăn uống ngày 11/12"
  },
  {
    id: "SP-20370",
    accountId: "ACC-1007",
    date: "2023-01-01",
    category: "health_fitness",
    amount: 162,
    currency: "USD",
    description: "Khám bệnh ngày 01/01"
  },
  {
    id: "SP-20371",
    accountId: "ACC-1007",
    date: "2024-05-17",
    category: "utilities",
    amount: 2307000,
    currency: "VND",
    description: "Điện ngày 17/05"
  },
  {
    id: "SP-20372",
    accountId: "ACC-1008",
    date: "2023-04-07",
    category: "shopping",
    amount: 1755000,
    currency: "VND",
    description: "Quần áo ngày 07/04"
  },
  {
    id: "SP-20373",
    accountId: "ACC-1001",
    date: "2023-12-11",
    category: "transportation",
    amount: 94000,
    currency: "VND",
    description: "Xăng xe ngày 11/12"
  },
  {
    id: "SP-20374",
    accountId: "ACC-1006",
    date: "2023-12-09",
    category: "health_fitness",
    amount: 669000,
    currency: "VND",
    description: "Khám bệnh ngày 09/12"
  },
  {
    id: "SP-20375",
    accountId: "ACC-1009",
    date: "2023-08-07",
    category: "entertainment",
    amount: 1227000,
    currency: "VND",
    description: "Xem phim ngày 07/08"
  },
  {
    id: "SP-20376",
    accountId: "ACC-1003",
    date: "2023-10-04",
    category: "utilities",
    amount: 1294000,
    currency: "VND",
    description: "Điện ngày 04/10"
  },
  {
    id: "SP-20377",
    accountId: "ACC-1013",
    date: "2023-01-05",
    category: "entertainment",
    amount: 522000,
    currency: "VND",
    description: "Xem phim ngày 05/01"
  },
  {
    id: "SP-20378",
    accountId: "ACC-1004",
    date: "2024-03-19",
    category: "food_dining",
    amount: 430000,
    currency: "VND",
    description: "Ăn uống ngày 19/03"
  },
  {
    id: "SP-20379",
    accountId: "ACC-1007",
    date: "2023-06-17",
    category: "food_dining",
    amount: 763000,
    currency: "VND",
    description: "Ăn uống ngày 17/06"
  },
  {
    id: "SP-20380",
    accountId: "ACC-1006",
    date: "2023-08-16",
    category: "transportation",
    amount: 18,
    currency: "USD",
    description: "Xăng xe ngày 16/08"
  },
  {
    id: "SP-20381",
    accountId: "ACC-1006",
    date: "2023-12-20",
    category: "travel",
    amount: 29581000,
    currency: "VND",
    description: "Vé máy bay ngày 20/12"
  },
  {
    id: "SP-20382",
    accountId: "ACC-1011",
    date: "2023-02-07",
    category: "transportation",
    amount: 711000,
    currency: "VND",
    description: "Xăng xe ngày 07/02"
  },
  {
    id: "SP-20383",
    accountId: "ACC-1004",
    date: "2023-09-19",
    category: "education",
    amount: 1236000,
    currency: "VND",
    description: "Học phí ngày 19/09"
  },
  {
    id: "SP-20384",
    accountId: "ACC-1003",
    date: "2023-01-19",
    category: "shopping",
    amount: 5347000,
    currency: "VND",
    description: "Quần áo ngày 19/01"
  },
  {
    id: "SP-20385",
    accountId: "ACC-1010",
    date: "2023-05-02",
    category: "entertainment",
    amount: 493000,
    currency: "VND",
    description: "Xem phim ngày 02/05"
  },
  {
    id: "SP-20386",
    accountId: "ACC-1009",
    date: "2023-11-16",
    category: "entertainment",
    amount: 1290000,
    currency: "VND",
    description: "Xem phim ngày 16/11"
  },
  {
    id: "SP-20387",
    accountId: "ACC-1002",
    date: "2024-02-07",
    category: "transportation",
    amount: 365000,
    currency: "VND",
    description: "Xăng xe ngày 07/02"
  },
  {
    id: "SP-20388",
    accountId: "ACC-1002",
    date: "2024-03-02",
    category: "shopping",
    amount: 3669000,
    currency: "VND",
    description: "Quần áo ngày 02/03"
  },
  {
    id: "SP-20389",
    accountId: "ACC-1014",
    date: "2024-02-12",
    category: "education",
    amount: 12878000,
    currency: "VND",
    description: "Học phí ngày 12/02"
  },
  {
    id: "SP-20390",
    accountId: "ACC-1005",
    date: "2024-04-08",
    category: "food_dining",
    amount: 1587000,
    currency: "VND",
    description: "Ăn uống ngày 08/04"
  },
  {
    id: "SP-20391",
    accountId: "ACC-1003",
    date: "2023-08-07",
    category: "utilities",
    amount: 334000,
    currency: "VND",
    description: "Điện ngày 07/08"
  },
  {
    id: "SP-20392",
    accountId: "ACC-1007",
    date: "2024-02-11",
    category: "food_dining",
    amount: 2415000,
    currency: "VND",
    description: "Ăn uống ngày 11/02"
  },
  {
    id: "SP-20393",
    accountId: "ACC-1008",
    date: "2023-05-04",
    category: "food_dining",
    amount: 999000,
    currency: "VND",
    description: "Ăn uống ngày 04/05"
  },
  {
    id: "SP-20394",
    accountId: "ACC-1014",
    date: "2024-02-24",
    category: "transportation",
    amount: 14,
    currency: "USD",
    description: "Xăng xe ngày 24/02"
  },
  {
    id: "SP-20395",
    accountId: "ACC-1003",
    date: "2023-01-20",
    category: "food_dining",
    amount: 1664000,
    currency: "VND",
    description: "Ăn uống ngày 20/01"
  },
  {
    id: "SP-20396",
    accountId: "ACC-1008",
    date: "2023-08-13",
    category: "travel",
    amount: 28613000,
    currency: "VND",
    description: "Vé máy bay ngày 13/08"
  },
  {
    id: "SP-20397",
    accountId: "ACC-1006",
    date: "2024-03-01",
    category: "travel",
    amount: 22413000,
    currency: "VND",
    description: "Vé máy bay ngày 01/03"
  },
  {
    id: "SP-20398",
    accountId: "ACC-1014",
    date: "2023-10-15",
    category: "transportation",
    amount: 28,
    currency: "USD",
    description: "Xăng xe ngày 15/10"
  },
  {
    id: "SP-20399",
    accountId: "ACC-1009",
    date: "2023-07-03",
    category: "health_fitness",
    amount: 3711000,
    currency: "VND",
    description: "Khám bệnh ngày 03/07"
  },
  {
    id: "SP-20400",
    accountId: "ACC-1005",
    date: "2024-03-02",
    category: "shopping",
    amount: 1922000,
    currency: "VND",
    description: "Quần áo ngày 02/03"
  },
  {
    id: "SP-20401",
    accountId: "ACC-1004",
    date: "2023-07-06",
    category: "education",
    amount: 504,
    currency: "USD",
    description: "Học phí ngày 06/07"
  },
  {
    id: "SP-20402",
    accountId: "ACC-1004",
    date: "2023-12-02",
    category: "housing",
    amount: 22530000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 02/12"
  },
  {
    id: "SP-20403",
    accountId: "ACC-1010",
    date: "2023-02-21",
    category: "shopping",
    amount: 2519000,
    currency: "VND",
    description: "Quần áo ngày 21/02"
  },
  {
    id: "SP-20404",
    accountId: "ACC-1013",
    date: "2023-01-08",
    category: "transportation",
    amount: 336000,
    currency: "VND",
    description: "Xăng xe ngày 08/01"
  },
  {
    id: "SP-20405",
    accountId: "ACC-1001",
    date: "2023-04-12",
    category: "transportation",
    amount: 796000,
    currency: "VND",
    description: "Xăng xe ngày 12/04"
  },
  {
    id: "SP-20406",
    accountId: "ACC-1004",
    date: "2024-05-15",
    category: "shopping",
    amount: 6931000,
    currency: "VND",
    description: "Quần áo ngày 15/05"
  },
  {
    id: "SP-20407",
    accountId: "ACC-1005",
    date: "2023-12-29",
    category: "transportation",
    amount: 792000,
    currency: "VND",
    description: "Xăng xe ngày 29/12"
  },
  {
    id: "SP-20408",
    accountId: "ACC-1003",
    date: "2023-10-11",
    category: "food_dining",
    amount: 1031000,
    currency: "VND",
    description: "Ăn uống ngày 11/10"
  },
  {
    id: "SP-20409",
    accountId: "ACC-1008",
    date: "2023-12-17",
    category: "shopping",
    amount: 5442000,
    currency: "VND",
    description: "Quần áo ngày 17/12"
  },
  {
    id: "SP-20410",
    accountId: "ACC-1002",
    date: "2023-07-12",
    category: "food_dining",
    amount: 854000,
    currency: "VND",
    description: "Ăn uống ngày 12/07"
  },
  {
    id: "SP-20411",
    accountId: "ACC-1009",
    date: "2023-01-22",
    category: "other",
    amount: 87000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 22/01"
  },
  {
    id: "SP-20412",
    accountId: "ACC-1010",
    date: "2024-05-25",
    category: "health_fitness",
    amount: 1647000,
    currency: "VND",
    description: "Khám bệnh ngày 25/05"
  },
  {
    id: "SP-20413",
    accountId: "ACC-1003",
    date: "2023-08-04",
    category: "shopping",
    amount: 9372000,
    currency: "VND",
    description: "Quần áo ngày 04/08"
  },
  {
    id: "SP-20414",
    accountId: "ACC-1006",
    date: "2023-09-30",
    category: "health_fitness",
    amount: 1230000,
    currency: "VND",
    description: "Khám bệnh ngày 30/09"
  },
  {
    id: "SP-20415",
    accountId: "ACC-1004",
    date: "2024-04-05",
    category: "entertainment",
    amount: 868000,
    currency: "VND",
    description: "Xem phim ngày 05/04"
  },
  {
    id: "SP-20416",
    accountId: "ACC-1009",
    date: "2023-01-24",
    category: "travel",
    amount: 4223000,
    currency: "VND",
    description: "Vé máy bay ngày 24/01"
  },
  {
    id: "SP-20417",
    accountId: "ACC-1010",
    date: "2023-01-01",
    category: "shopping",
    amount: 4276000,
    currency: "VND",
    description: "Quần áo ngày 01/01"
  },
  {
    id: "SP-20418",
    accountId: "ACC-1013",
    date: "2023-10-07",
    category: "transportation",
    amount: 59000,
    currency: "VND",
    description: "Xăng xe ngày 07/10"
  },
  {
    id: "SP-20419",
    accountId: "ACC-1002",
    date: "2023-11-25",
    category: "investment",
    amount: 24505000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 25/11"
  },
  {
    id: "SP-20420",
    accountId: "ACC-1009",
    date: "2023-01-04",
    category: "transportation",
    amount: 221000,
    currency: "VND",
    description: "Xăng xe ngày 04/01"
  },
  {
    id: "SP-20421",
    accountId: "ACC-1011",
    date: "2023-02-25",
    category: "food_dining",
    amount: 870000,
    currency: "VND",
    description: "Ăn uống ngày 25/02"
  },
  {
    id: "SP-20422",
    accountId: "ACC-1005",
    date: "2023-04-05",
    category: "shopping",
    amount: 511000,
    currency: "VND",
    description: "Quần áo ngày 05/04"
  },
  {
    id: "SP-20423",
    accountId: "ACC-1011",
    date: "2023-06-30",
    category: "shopping",
    amount: 3641000,
    currency: "VND",
    description: "Quần áo ngày 30/06"
  },
  {
    id: "SP-20424",
    accountId: "ACC-1009",
    date: "2023-11-09",
    category: "shopping",
    amount: 383000,
    currency: "VND",
    description: "Quần áo ngày 09/11"
  },
  {
    id: "SP-20425",
    accountId: "ACC-1012",
    date: "2023-03-24",
    category: "transportation",
    amount: 533000,
    currency: "VND",
    description: "Xăng xe ngày 24/03"
  },
  {
    id: "SP-20426",
    accountId: "ACC-1012",
    date: "2023-12-28",
    category: "food_dining",
    amount: 136000,
    currency: "VND",
    description: "Ăn uống ngày 28/12"
  },
  {
    id: "SP-20427",
    accountId: "ACC-1009",
    date: "2023-11-08",
    category: "food_dining",
    amount: 2499000,
    currency: "VND",
    description: "Ăn uống ngày 08/11"
  },
  {
    id: "SP-20428",
    accountId: "ACC-1013",
    date: "2023-06-06",
    category: "shopping",
    amount: 5600000,
    currency: "VND",
    description: "Quần áo ngày 06/06"
  },
  {
    id: "SP-20429",
    accountId: "ACC-1003",
    date: "2023-06-06",
    category: "other",
    amount: 190000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 06/06"
  },
  {
    id: "SP-20430",
    accountId: "ACC-1010",
    date: "2023-12-12",
    category: "entertainment",
    amount: 1501000,
    currency: "VND",
    description: "Xem phim ngày 12/12"
  },
  {
    id: "SP-20431",
    accountId: "ACC-1012",
    date: "2023-08-18",
    category: "food_dining",
    amount: 1882000,
    currency: "VND",
    description: "Ăn uống ngày 18/08"
  },
  {
    id: "SP-20432",
    accountId: "ACC-1013",
    date: "2023-04-23",
    category: "food_dining",
    amount: 2405000,
    currency: "VND",
    description: "Ăn uống ngày 23/04"
  },
  {
    id: "SP-20433",
    accountId: "ACC-1009",
    date: "2023-10-13",
    category: "food_dining",
    amount: 1500000,
    currency: "VND",
    description: "Ăn uống ngày 13/10"
  },
  {
    id: "SP-20434",
    accountId: "ACC-1013",
    date: "2024-05-02",
    category: "transportation",
    amount: 921000,
    currency: "VND",
    description: "Xăng xe ngày 02/05"
  },
  {
    id: "SP-20435",
    accountId: "ACC-1010",
    date: "2023-01-31",
    category: "utilities",
    amount: 92,
    currency: "USD",
    description: "Điện ngày 31/01"
  },
  {
    id: "SP-20436",
    accountId: "ACC-1013",
    date: "2023-09-29",
    category: "education",
    amount: 5605000,
    currency: "VND",
    description: "Học phí ngày 29/09"
  },
  {
    id: "SP-20437",
    accountId: "ACC-1003",
    date: "2023-04-21",
    category: "entertainment",
    amount: 855000,
    currency: "VND",
    description: "Xem phim ngày 21/04"
  },
  {
    id: "SP-20438",
    accountId: "ACC-1014",
    date: "2023-08-23",
    category: "entertainment",
    amount: 1858000,
    currency: "VND",
    description: "Xem phim ngày 23/08"
  },
  {
    id: "SP-20439",
    accountId: "ACC-1007",
    date: "2023-01-29",
    category: "education",
    amount: 12914000,
    currency: "VND",
    description: "Học phí ngày 29/01"
  },
  {
    id: "SP-20440",
    accountId: "ACC-1010",
    date: "2024-01-05",
    category: "food_dining",
    amount: 863000,
    currency: "VND",
    description: "Ăn uống ngày 05/01"
  },
  {
    id: "SP-20441",
    accountId: "ACC-1007",
    date: "2023-12-16",
    category: "food_dining",
    amount: 229000,
    currency: "VND",
    description: "Ăn uống ngày 16/12"
  },
  {
    id: "SP-20442",
    accountId: "ACC-1008",
    date: "2023-09-21",
    category: "entertainment",
    amount: 1488000,
    currency: "VND",
    description: "Xem phim ngày 21/09"
  },
  {
    id: "SP-20443",
    accountId: "ACC-1002",
    date: "2024-03-08",
    category: "food_dining",
    amount: 1674000,
    currency: "VND",
    description: "Ăn uống ngày 08/03"
  },
  {
    id: "SP-20444",
    accountId: "ACC-1006",
    date: "2024-03-03",
    category: "utilities",
    amount: 1726000,
    currency: "VND",
    description: "Điện ngày 03/03"
  },
  {
    id: "SP-20445",
    accountId: "ACC-1014",
    date: "2023-09-22",
    category: "travel",
    amount: 9063000,
    currency: "VND",
    description: "Vé máy bay ngày 22/09"
  },
  {
    id: "SP-20446",
    accountId: "ACC-1010",
    date: "2023-10-31",
    category: "health_fitness",
    amount: 2677000,
    currency: "VND",
    description: "Khám bệnh ngày 31/10"
  },
  {
    id: "SP-20447",
    accountId: "ACC-1003",
    date: "2023-05-17",
    category: "entertainment",
    amount: 1971000,
    currency: "VND",
    description: "Xem phim ngày 17/05"
  },
  {
    id: "SP-20448",
    accountId: "ACC-1013",
    date: "2023-05-12",
    category: "health_fitness",
    amount: 2675000,
    currency: "VND",
    description: "Khám bệnh ngày 12/05"
  },
  {
    id: "SP-20449",
    accountId: "ACC-1013",
    date: "2023-05-21",
    category: "transportation",
    amount: 25,
    currency: "USD",
    description: "Xăng xe ngày 21/05"
  },
  {
    id: "SP-20450",
    accountId: "ACC-1006",
    date: "2024-05-15",
    category: "transportation",
    amount: 858000,
    currency: "VND",
    description: "Xăng xe ngày 15/05"
  },
  {
    id: "SP-20451",
    accountId: "ACC-1001",
    date: "2023-07-18",
    category: "education",
    amount: 14837000,
    currency: "VND",
    description: "Học phí ngày 18/07"
  },
  {
    id: "SP-20452",
    accountId: "ACC-1006",
    date: "2023-08-22",
    category: "utilities",
    amount: 1163000,
    currency: "VND",
    description: "Điện ngày 22/08"
  },
  {
    id: "SP-20453",
    accountId: "ACC-1004",
    date: "2023-10-09",
    category: "utilities",
    amount: 2551000,
    currency: "VND",
    description: "Điện ngày 09/10"
  },
  {
    id: "SP-20454",
    accountId: "ACC-1003",
    date: "2024-05-31",
    category: "entertainment",
    amount: 1535000,
    currency: "VND",
    description: "Xem phim ngày 31/05"
  },
  {
    id: "SP-20455",
    accountId: "ACC-1009",
    date: "2024-01-10",
    category: "shopping",
    amount: 7659000,
    currency: "VND",
    description: "Quần áo ngày 10/01"
  },
  {
    id: "SP-20456",
    accountId: "ACC-1013",
    date: "2024-02-14",
    category: "entertainment",
    amount: 936000,
    currency: "VND",
    description: "Xem phim ngày 14/02"
  },
  {
    id: "SP-20457",
    accountId: "ACC-1004",
    date: "2024-05-17",
    category: "transportation",
    amount: 800000,
    currency: "VND",
    description: "Xăng xe ngày 17/05"
  },
  {
    id: "SP-20458",
    accountId: "ACC-1002",
    date: "2023-02-25",
    category: "food_dining",
    amount: 2099000,
    currency: "VND",
    description: "Ăn uống ngày 25/02"
  },
  {
    id: "SP-20459",
    accountId: "ACC-1012",
    date: "2023-12-06",
    category: "entertainment",
    amount: 528000,
    currency: "VND",
    description: "Xem phim ngày 06/12"
  },
  {
    id: "SP-20460",
    accountId: "ACC-1011",
    date: "2023-04-05",
    category: "transportation",
    amount: 492000,
    currency: "VND",
    description: "Xăng xe ngày 05/04"
  },
  {
    id: "SP-20461",
    accountId: "ACC-1004",
    date: "2023-04-10",
    category: "travel",
    amount: 8326000,
    currency: "VND",
    description: "Vé máy bay ngày 10/04"
  },
  {
    id: "SP-20462",
    accountId: "ACC-1010",
    date: "2023-10-16",
    category: "transportation",
    amount: 702000,
    currency: "VND",
    description: "Xăng xe ngày 16/10"
  },
  {
    id: "SP-20463",
    accountId: "ACC-1004",
    date: "2023-05-24",
    category: "transportation",
    amount: 609000,
    currency: "VND",
    description: "Xăng xe ngày 24/05"
  },
  {
    id: "SP-20464",
    accountId: "ACC-1001",
    date: "2023-03-01",
    category: "shopping",
    amount: 3811000,
    currency: "VND",
    description: "Quần áo ngày 01/03"
  },
  {
    id: "SP-20465",
    accountId: "ACC-1008",
    date: "2023-02-11",
    category: "other",
    amount: 620000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 11/02"
  },
  {
    id: "SP-20466",
    accountId: "ACC-1014",
    date: "2023-02-05",
    category: "entertainment",
    amount: 264000,
    currency: "VND",
    description: "Xem phim ngày 05/02"
  },
  {
    id: "SP-20467",
    accountId: "ACC-1008",
    date: "2024-01-30",
    category: "shopping",
    amount: 7828000,
    currency: "VND",
    description: "Quần áo ngày 30/01"
  },
  {
    id: "SP-20468",
    accountId: "ACC-1010",
    date: "2024-01-04",
    category: "food_dining",
    amount: 1237000,
    currency: "VND",
    description: "Ăn uống ngày 04/01"
  },
  {
    id: "SP-20469",
    accountId: "ACC-1005",
    date: "2023-06-15",
    category: "utilities",
    amount: 705000,
    currency: "VND",
    description: "Điện ngày 15/06"
  },
  {
    id: "SP-20470",
    accountId: "ACC-1011",
    date: "2023-01-30",
    category: "entertainment",
    amount: 1528000,
    currency: "VND",
    description: "Xem phim ngày 30/01"
  },
  {
    id: "SP-20471",
    accountId: "ACC-1001",
    date: "2023-05-01",
    category: "food_dining",
    amount: 1385000,
    currency: "VND",
    description: "Ăn uống ngày 01/05"
  },
  {
    id: "SP-20472",
    accountId: "ACC-1010",
    date: "2024-05-11",
    category: "travel",
    amount: 15813000,
    currency: "VND",
    description: "Vé máy bay ngày 11/05"
  },
  {
    id: "SP-20473",
    accountId: "ACC-1010",
    date: "2024-05-13",
    category: "entertainment",
    amount: 8,
    currency: "USD",
    description: "Xem phim ngày 13/05"
  },
  {
    id: "SP-20474",
    accountId: "ACC-1004",
    date: "2023-06-15",
    category: "food_dining",
    amount: 2854000,
    currency: "VND",
    description: "Ăn uống ngày 15/06"
  },
  {
    id: "SP-20475",
    accountId: "ACC-1003",
    date: "2023-10-04",
    category: "other",
    amount: 514000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 04/10"
  },
  {
    id: "SP-20476",
    accountId: "ACC-1013",
    date: "2024-05-26",
    category: "entertainment",
    amount: 8,
    currency: "USD",
    description: "Xem phim ngày 26/05"
  },
  {
    id: "SP-20477",
    accountId: "ACC-1007",
    date: "2023-01-05",
    category: "utilities",
    amount: 93,
    currency: "USD",
    description: "Điện ngày 05/01"
  },
  {
    id: "SP-20478",
    accountId: "ACC-1006",
    date: "2024-05-09",
    category: "investment",
    amount: 31169000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 09/05"
  },
  {
    id: "SP-20479",
    accountId: "ACC-1001",
    date: "2023-11-10",
    category: "transportation",
    amount: 408000,
    currency: "VND",
    description: "Xăng xe ngày 10/11"
  },
  {
    id: "SP-20480",
    accountId: "ACC-1012",
    date: "2024-02-09",
    category: "food_dining",
    amount: 95,
    currency: "USD",
    description: "Ăn uống ngày 09/02"
  },
  {
    id: "SP-20481",
    accountId: "ACC-1007",
    date: "2024-05-31",
    category: "food_dining",
    amount: 1788000,
    currency: "VND",
    description: "Ăn uống ngày 31/05"
  },
  {
    id: "SP-20482",
    accountId: "ACC-1003",
    date: "2024-05-07",
    category: "other",
    amount: 956000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 07/05"
  },
  {
    id: "SP-20483",
    accountId: "ACC-1003",
    date: "2023-09-01",
    category: "food_dining",
    amount: 2762000,
    currency: "VND",
    description: "Ăn uống ngày 01/09"
  },
  {
    id: "SP-20484",
    accountId: "ACC-1012",
    date: "2023-12-18",
    category: "education",
    amount: 717000,
    currency: "VND",
    description: "Học phí ngày 18/12"
  },
  {
    id: "SP-20485",
    accountId: "ACC-1003",
    date: "2023-06-16",
    category: "utilities",
    amount: 2263000,
    currency: "VND",
    description: "Điện ngày 16/06"
  },
  {
    id: "SP-20486",
    accountId: "ACC-1006",
    date: "2023-06-27",
    category: "transportation",
    amount: 961000,
    currency: "VND",
    description: "Xăng xe ngày 27/06"
  },
  {
    id: "SP-20487",
    accountId: "ACC-1007",
    date: "2023-07-06",
    category: "food_dining",
    amount: 2684000,
    currency: "VND",
    description: "Ăn uống ngày 06/07"
  },
  {
    id: "SP-20488",
    accountId: "ACC-1014",
    date: "2023-02-14",
    category: "food_dining",
    amount: 1325000,
    currency: "VND",
    description: "Ăn uống ngày 14/02"
  },
  {
    id: "SP-20489",
    accountId: "ACC-1007",
    date: "2024-02-25",
    category: "food_dining",
    amount: 1294000,
    currency: "VND",
    description: "Ăn uống ngày 25/02"
  },
  {
    id: "SP-20490",
    accountId: "ACC-1001",
    date: "2023-12-10",
    category: "transportation",
    amount: 906000,
    currency: "VND",
    description: "Xăng xe ngày 10/12"
  },
  {
    id: "SP-20491",
    accountId: "ACC-1014",
    date: "2023-02-13",
    category: "shopping",
    amount: 8604000,
    currency: "VND",
    description: "Quần áo ngày 13/02"
  },
  {
    id: "SP-20492",
    accountId: "ACC-1013",
    date: "2023-10-21",
    category: "food_dining",
    amount: 956000,
    currency: "VND",
    description: "Ăn uống ngày 21/10"
  },
  {
    id: "SP-20493",
    accountId: "ACC-1002",
    date: "2024-01-03",
    category: "utilities",
    amount: 1198000,
    currency: "VND",
    description: "Điện ngày 03/01"
  },
  {
    id: "SP-20494",
    accountId: "ACC-1004",
    date: "2024-03-26",
    category: "transportation",
    amount: 953000,
    currency: "VND",
    description: "Xăng xe ngày 26/03"
  },
  {
    id: "SP-20495",
    accountId: "ACC-1014",
    date: "2023-06-30",
    category: "food_dining",
    amount: 1517000,
    currency: "VND",
    description: "Ăn uống ngày 30/06"
  },
  {
    id: "SP-20496",
    accountId: "ACC-1006",
    date: "2023-01-10",
    category: "entertainment",
    amount: 685000,
    currency: "VND",
    description: "Xem phim ngày 10/01"
  },
  {
    id: "SP-20497",
    accountId: "ACC-1005",
    date: "2023-02-13",
    category: "food_dining",
    amount: 724000,
    currency: "VND",
    description: "Ăn uống ngày 13/02"
  },
  {
    id: "SP-20498",
    accountId: "ACC-1012",
    date: "2023-09-01",
    category: "entertainment",
    amount: 223000,
    currency: "VND",
    description: "Xem phim ngày 01/09"
  },
  {
    id: "SP-20499",
    accountId: "ACC-1006",
    date: "2023-03-04",
    category: "shopping",
    amount: 430000,
    currency: "VND",
    description: "Quần áo ngày 04/03"
  },
  {
    id: "SP-20500",
    accountId: "ACC-1004",
    date: "2023-02-16",
    category: "transportation",
    amount: 553000,
    currency: "VND",
    description: "Xăng xe ngày 16/02"
  },
  {
    id: "SP-20501",
    accountId: "ACC-1011",
    date: "2023-10-15",
    category: "health_fitness",
    amount: 3938000,
    currency: "VND",
    description: "Khám bệnh ngày 15/10"
  },
  {
    id: "SP-20502",
    accountId: "ACC-1005",
    date: "2023-02-27",
    category: "food_dining",
    amount: 469000,
    currency: "VND",
    description: "Ăn uống ngày 27/02"
  },
  {
    id: "SP-20503",
    accountId: "ACC-1005",
    date: "2023-07-24",
    category: "travel",
    amount: 17843000,
    currency: "VND",
    description: "Vé máy bay ngày 24/07"
  },
  {
    id: "SP-20504",
    accountId: "ACC-1004",
    date: "2023-09-15",
    category: "shopping",
    amount: 2789000,
    currency: "VND",
    description: "Quần áo ngày 15/09"
  },
  {
    id: "SP-20505",
    accountId: "ACC-1003",
    date: "2023-05-09",
    category: "investment",
    amount: 21970000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 09/05"
  },
  {
    id: "SP-20506",
    accountId: "ACC-1011",
    date: "2024-06-04",
    category: "transportation",
    amount: 240000,
    currency: "VND",
    description: "Xăng xe ngày 04/06"
  },
  {
    id: "SP-20507",
    accountId: "ACC-1013",
    date: "2023-05-13",
    category: "transportation",
    amount: 629000,
    currency: "VND",
    description: "Xăng xe ngày 13/05"
  },
  {
    id: "SP-20508",
    accountId: "ACC-1001",
    date: "2023-09-11",
    category: "entertainment",
    amount: 1852000,
    currency: "VND",
    description: "Xem phim ngày 11/09"
  },
  {
    id: "SP-20509",
    accountId: "ACC-1012",
    date: "2023-04-20",
    category: "food_dining",
    amount: 2391000,
    currency: "VND",
    description: "Ăn uống ngày 20/04"
  },
  {
    id: "SP-20510",
    accountId: "ACC-1006",
    date: "2024-06-07",
    category: "transportation",
    amount: 430000,
    currency: "VND",
    description: "Xăng xe ngày 07/06"
  },
  {
    id: "SP-20511",
    accountId: "ACC-1004",
    date: "2023-10-08",
    category: "transportation",
    amount: 404000,
    currency: "VND",
    description: "Xăng xe ngày 08/10"
  },
  {
    id: "SP-20512",
    accountId: "ACC-1006",
    date: "2024-04-24",
    category: "transportation",
    amount: 202000,
    currency: "VND",
    description: "Xăng xe ngày 24/04"
  },
  {
    id: "SP-20513",
    accountId: "ACC-1002",
    date: "2023-11-16",
    category: "food_dining",
    amount: 2410000,
    currency: "VND",
    description: "Ăn uống ngày 16/11"
  },
  {
    id: "SP-20514",
    accountId: "ACC-1014",
    date: "2023-01-23",
    category: "shopping",
    amount: 3200000,
    currency: "VND",
    description: "Quần áo ngày 23/01"
  },
  {
    id: "SP-20515",
    accountId: "ACC-1012",
    date: "2023-02-05",
    category: "food_dining",
    amount: 2564000,
    currency: "VND",
    description: "Ăn uống ngày 05/02"
  },
  {
    id: "SP-20516",
    accountId: "ACC-1010",
    date: "2024-06-20",
    category: "health_fitness",
    amount: 3013000,
    currency: "VND",
    description: "Khám bệnh ngày 20/06"
  },
  {
    id: "SP-20517",
    accountId: "ACC-1014",
    date: "2023-04-02",
    category: "other",
    amount: 8,
    currency: "USD",
    description: "Chi tiêu lặt vặt khác ngày 02/04"
  },
  {
    id: "SP-20518",
    accountId: "ACC-1006",
    date: "2024-05-28",
    category: "food_dining",
    amount: 2791000,
    currency: "VND",
    description: "Ăn uống ngày 28/05"
  },
  {
    id: "SP-20519",
    accountId: "ACC-1001",
    date: "2023-05-29",
    category: "education",
    amount: 6348000,
    currency: "VND",
    description: "Học phí ngày 29/05"
  },
  {
    id: "SP-20520",
    accountId: "ACC-1012",
    date: "2024-06-06",
    category: "food_dining",
    amount: 745000,
    currency: "VND",
    description: "Ăn uống ngày 06/06"
  },
  {
    id: "SP-20521",
    accountId: "ACC-1008",
    date: "2023-11-29",
    category: "food_dining",
    amount: 1219000,
    currency: "VND",
    description: "Ăn uống ngày 29/11"
  },
  {
    id: "SP-20522",
    accountId: "ACC-1010",
    date: "2023-03-31",
    category: "food_dining",
    amount: 26,
    currency: "USD",
    description: "Ăn uống ngày 31/03"
  },
  {
    id: "SP-20523",
    accountId: "ACC-1013",
    date: "2023-06-23",
    category: "transportation",
    amount: 903000,
    currency: "VND",
    description: "Xăng xe ngày 23/06"
  },
  {
    id: "SP-20524",
    accountId: "ACC-1003",
    date: "2023-10-02",
    category: "shopping",
    amount: 8722000,
    currency: "VND",
    description: "Quần áo ngày 02/10"
  },
  {
    id: "SP-20525",
    accountId: "ACC-1005",
    date: "2024-02-15",
    category: "food_dining",
    amount: 102000,
    currency: "VND",
    description: "Ăn uống ngày 15/02"
  },
  {
    id: "SP-20526",
    accountId: "ACC-1003",
    date: "2024-06-04",
    category: "shopping",
    amount: 7154000,
    currency: "VND",
    description: "Quần áo ngày 04/06"
  },
  {
    id: "SP-20527",
    accountId: "ACC-1001",
    date: "2023-05-24",
    category: "travel",
    amount: 20213000,
    currency: "VND",
    description: "Vé máy bay ngày 24/05"
  },
  {
    id: "SP-20528",
    accountId: "ACC-1006",
    date: "2024-05-28",
    category: "travel",
    amount: 23590000,
    currency: "VND",
    description: "Vé máy bay ngày 28/05"
  },
  {
    id: "SP-20529",
    accountId: "ACC-1009",
    date: "2024-06-22",
    category: "utilities",
    amount: 2156000,
    currency: "VND",
    description: "Điện ngày 22/06"
  },
  {
    id: "SP-20530",
    accountId: "ACC-1005",
    date: "2024-05-01",
    category: "food_dining",
    amount: 352000,
    currency: "VND",
    description: "Ăn uống ngày 01/05"
  },
  {
    id: "SP-20531",
    accountId: "ACC-1003",
    date: "2023-09-06",
    category: "shopping",
    amount: 2243000,
    currency: "VND",
    description: "Quần áo ngày 06/09"
  },
  {
    id: "SP-20532",
    accountId: "ACC-1011",
    date: "2023-09-05",
    category: "food_dining",
    amount: 115000,
    currency: "VND",
    description: "Ăn uống ngày 05/09"
  },
  {
    id: "SP-20533",
    accountId: "ACC-1013",
    date: "2023-10-18",
    category: "transportation",
    amount: 841000,
    currency: "VND",
    description: "Xăng xe ngày 18/10"
  },
  {
    id: "SP-20534",
    accountId: "ACC-1007",
    date: "2023-09-19",
    category: "entertainment",
    amount: 1811000,
    currency: "VND",
    description: "Xem phim ngày 19/09"
  },
  {
    id: "SP-20535",
    accountId: "ACC-1005",
    date: "2023-09-13",
    category: "education",
    amount: 14356000,
    currency: "VND",
    description: "Học phí ngày 13/09"
  },
  {
    id: "SP-20536",
    accountId: "ACC-1004",
    date: "2023-03-01",
    category: "entertainment",
    amount: 7,
    currency: "USD",
    description: "Xem phim ngày 01/03"
  },
  {
    id: "SP-20537",
    accountId: "ACC-1006",
    date: "2024-04-16",
    category: "investment",
    amount: 24431000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 16/04"
  },
  {
    id: "SP-20538",
    accountId: "ACC-1005",
    date: "2023-07-05",
    category: "health_fitness",
    amount: 4864000,
    currency: "VND",
    description: "Khám bệnh ngày 05/07"
  },
  {
    id: "SP-20539",
    accountId: "ACC-1008",
    date: "2023-08-29",
    category: "health_fitness",
    amount: 1393000,
    currency: "VND",
    description: "Khám bệnh ngày 29/08"
  },
  {
    id: "SP-20540",
    accountId: "ACC-1004",
    date: "2023-10-31",
    category: "shopping",
    amount: 299,
    currency: "USD",
    description: "Quần áo ngày 31/10"
  },
  {
    id: "SP-20541",
    accountId: "ACC-1012",
    date: "2023-05-30",
    category: "transportation",
    amount: 796000,
    currency: "VND",
    description: "Xăng xe ngày 30/05"
  },
  {
    id: "SP-20542",
    accountId: "ACC-1008",
    date: "2023-09-12",
    category: "utilities",
    amount: 1056000,
    currency: "VND",
    description: "Điện ngày 12/09"
  },
  {
    id: "SP-20543",
    accountId: "ACC-1006",
    date: "2023-06-05",
    category: "health_fitness",
    amount: 1097000,
    currency: "VND",
    description: "Khám bệnh ngày 05/06"
  },
  {
    id: "SP-20544",
    accountId: "ACC-1009",
    date: "2024-05-28",
    category: "transportation",
    amount: 583000,
    currency: "VND",
    description: "Xăng xe ngày 28/05"
  },
  {
    id: "SP-20545",
    accountId: "ACC-1008",
    date: "2023-07-21",
    category: "education",
    amount: 12834000,
    currency: "VND",
    description: "Học phí ngày 21/07"
  },
  {
    id: "SP-20546",
    accountId: "ACC-1003",
    date: "2024-05-10",
    category: "entertainment",
    amount: 392000,
    currency: "VND",
    description: "Xem phim ngày 10/05"
  },
  {
    id: "SP-20547",
    accountId: "ACC-1002",
    date: "2023-02-03",
    category: "education",
    amount: 10610000,
    currency: "VND",
    description: "Học phí ngày 03/02"
  },
  {
    id: "SP-20548",
    accountId: "ACC-1013",
    date: "2023-03-13",
    category: "food_dining",
    amount: 843000,
    currency: "VND",
    description: "Ăn uống ngày 13/03"
  },
  {
    id: "SP-20549",
    accountId: "ACC-1014",
    date: "2024-03-03",
    category: "utilities",
    amount: 1303000,
    currency: "VND",
    description: "Điện ngày 03/03"
  },
  {
    id: "SP-20550",
    accountId: "ACC-1013",
    date: "2024-02-16",
    category: "food_dining",
    amount: 1897000,
    currency: "VND",
    description: "Ăn uống ngày 16/02"
  },
  {
    id: "SP-20551",
    accountId: "ACC-1001",
    date: "2024-02-11",
    category: "food_dining",
    amount: 1171000,
    currency: "VND",
    description: "Ăn uống ngày 11/02"
  },
  {
    id: "SP-20552",
    accountId: "ACC-1002",
    date: "2023-10-15",
    category: "food_dining",
    amount: 2587000,
    currency: "VND",
    description: "Ăn uống ngày 15/10"
  },
  {
    id: "SP-20553",
    accountId: "ACC-1001",
    date: "2023-08-29",
    category: "other",
    amount: 450000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 29/08"
  },
  {
    id: "SP-20554",
    accountId: "ACC-1008",
    date: "2023-08-10",
    category: "shopping",
    amount: 7459000,
    currency: "VND",
    description: "Quần áo ngày 10/08"
  },
  {
    id: "SP-20555",
    accountId: "ACC-1014",
    date: "2023-06-28",
    category: "transportation",
    amount: 161000,
    currency: "VND",
    description: "Xăng xe ngày 28/06"
  },
  {
    id: "SP-20556",
    accountId: "ACC-1007",
    date: "2024-01-11",
    category: "food_dining",
    amount: 4,
    currency: "USD",
    description: "Ăn uống ngày 11/01"
  },
  {
    id: "SP-20557",
    accountId: "ACC-1013",
    date: "2023-04-21",
    category: "shopping",
    amount: 4990000,
    currency: "VND",
    description: "Quần áo ngày 21/04"
  },
  {
    id: "SP-20558",
    accountId: "ACC-1012",
    date: "2024-06-11",
    category: "utilities",
    amount: 662000,
    currency: "VND",
    description: "Điện ngày 11/06"
  },
  {
    id: "SP-20559",
    accountId: "ACC-1003",
    date: "2024-05-30",
    category: "food_dining",
    amount: 392000,
    currency: "VND",
    description: "Ăn uống ngày 30/05"
  },
  {
    id: "SP-20560",
    accountId: "ACC-1008",
    date: "2023-12-15",
    category: "shopping",
    amount: 1398000,
    currency: "VND",
    description: "Quần áo ngày 15/12"
  },
  {
    id: "SP-20561",
    accountId: "ACC-1002",
    date: "2024-06-29",
    category: "utilities",
    amount: 912000,
    currency: "VND",
    description: "Điện ngày 29/06"
  },
  {
    id: "SP-20562",
    accountId: "ACC-1005",
    date: "2024-02-16",
    category: "food_dining",
    amount: 615000,
    currency: "VND",
    description: "Ăn uống ngày 16/02"
  },
  {
    id: "SP-20563",
    accountId: "ACC-1003",
    date: "2023-09-03",
    category: "shopping",
    amount: 3694000,
    currency: "VND",
    description: "Quần áo ngày 03/09"
  },
  {
    id: "SP-20564",
    accountId: "ACC-1009",
    date: "2023-08-03",
    category: "food_dining",
    amount: 540000,
    currency: "VND",
    description: "Ăn uống ngày 03/08"
  },
  {
    id: "SP-20565",
    accountId: "ACC-1008",
    date: "2023-10-26",
    category: "entertainment",
    amount: 139000,
    currency: "VND",
    description: "Xem phim ngày 26/10"
  },
  {
    id: "SP-20566",
    accountId: "ACC-1009",
    date: "2023-09-09",
    category: "food_dining",
    amount: 684000,
    currency: "VND",
    description: "Ăn uống ngày 09/09"
  },
  {
    id: "SP-20567",
    accountId: "ACC-1008",
    date: "2023-05-17",
    category: "utilities",
    amount: 2692000,
    currency: "VND",
    description: "Điện ngày 17/05"
  },
  {
    id: "SP-20568",
    accountId: "ACC-1003",
    date: "2023-10-17",
    category: "shopping",
    amount: 7474000,
    currency: "VND",
    description: "Quần áo ngày 17/10"
  },
  {
    id: "SP-20569",
    accountId: "ACC-1002",
    date: "2024-05-13",
    category: "utilities",
    amount: 1855000,
    currency: "VND",
    description: "Điện ngày 13/05"
  },
  {
    id: "SP-20570",
    accountId: "ACC-1008",
    date: "2024-04-14",
    category: "food_dining",
    amount: 2695000,
    currency: "VND",
    description: "Ăn uống ngày 14/04"
  },
  {
    id: "SP-20571",
    accountId: "ACC-1008",
    date: "2023-05-22",
    category: "shopping",
    amount: 5096000,
    currency: "VND",
    description: "Quần áo ngày 22/05"
  },
  {
    id: "SP-20572",
    accountId: "ACC-1008",
    date: "2024-02-17",
    category: "transportation",
    amount: 397000,
    currency: "VND",
    description: "Xăng xe ngày 17/02"
  },
  {
    id: "SP-20573",
    accountId: "ACC-1005",
    date: "2023-02-26",
    category: "health_fitness",
    amount: 4586000,
    currency: "VND",
    description: "Khám bệnh ngày 26/02"
  },
  {
    id: "SP-20574",
    accountId: "ACC-1013",
    date: "2024-05-23",
    category: "food_dining",
    amount: 2021000,
    currency: "VND",
    description: "Ăn uống ngày 23/05"
  },
  {
    id: "SP-20575",
    accountId: "ACC-1002",
    date: "2023-09-22",
    category: "food_dining",
    amount: 492000,
    currency: "VND",
    description: "Ăn uống ngày 22/09"
  },
  {
    id: "SP-20576",
    accountId: "ACC-1013",
    date: "2023-12-26",
    category: "entertainment",
    amount: 594000,
    currency: "VND",
    description: "Xem phim ngày 26/12"
  },
  {
    id: "SP-20577",
    accountId: "ACC-1007",
    date: "2023-11-20",
    category: "entertainment",
    amount: 310000,
    currency: "VND",
    description: "Xem phim ngày 20/11"
  },
  {
    id: "SP-20578",
    accountId: "ACC-1014",
    date: "2023-03-05",
    category: "education",
    amount: 9887000,
    currency: "VND",
    description: "Học phí ngày 05/03"
  },
  {
    id: "SP-20579",
    accountId: "ACC-1006",
    date: "2023-12-22",
    category: "transportation",
    amount: 319000,
    currency: "VND",
    description: "Xăng xe ngày 22/12"
  },
  {
    id: "SP-20580",
    accountId: "ACC-1006",
    date: "2023-06-05",
    category: "utilities",
    amount: 405000,
    currency: "VND",
    description: "Điện ngày 05/06"
  },
  {
    id: "SP-20581",
    accountId: "ACC-1009",
    date: "2023-07-30",
    category: "transportation",
    amount: 118000,
    currency: "VND",
    description: "Xăng xe ngày 30/07"
  },
  {
    id: "SP-20582",
    accountId: "ACC-1002",
    date: "2023-04-15",
    category: "food_dining",
    amount: 2833000,
    currency: "VND",
    description: "Ăn uống ngày 15/04"
  },
  {
    id: "SP-20583",
    accountId: "ACC-1013",
    date: "2023-02-17",
    category: "shopping",
    amount: 8030000,
    currency: "VND",
    description: "Quần áo ngày 17/02"
  },
  {
    id: "SP-20584",
    accountId: "ACC-1001",
    date: "2024-01-21",
    category: "shopping",
    amount: 3752000,
    currency: "VND",
    description: "Quần áo ngày 21/01"
  },
  {
    id: "SP-20585",
    accountId: "ACC-1007",
    date: "2023-12-06",
    category: "travel",
    amount: 25197000,
    currency: "VND",
    description: "Vé máy bay ngày 06/12"
  },
  {
    id: "SP-20586",
    accountId: "ACC-1011",
    date: "2023-09-23",
    category: "food_dining",
    amount: 561000,
    currency: "VND",
    description: "Ăn uống ngày 23/09"
  },
  {
    id: "SP-20587",
    accountId: "ACC-1011",
    date: "2023-06-23",
    category: "entertainment",
    amount: 769000,
    currency: "VND",
    description: "Xem phim ngày 23/06"
  },
  {
    id: "SP-20588",
    accountId: "ACC-1012",
    date: "2024-01-01",
    category: "food_dining",
    amount: 1185000,
    currency: "VND",
    description: "Ăn uống ngày 01/01"
  },
  {
    id: "SP-20589",
    accountId: "ACC-1014",
    date: "2024-03-20",
    category: "shopping",
    amount: 9767000,
    currency: "VND",
    description: "Quần áo ngày 20/03"
  },
  {
    id: "SP-20590",
    accountId: "ACC-1006",
    date: "2024-06-19",
    category: "shopping",
    amount: 440000,
    currency: "VND",
    description: "Quần áo ngày 19/06"
  },
  {
    id: "SP-20591",
    accountId: "ACC-1005",
    date: "2023-09-18",
    category: "food_dining",
    amount: 2744000,
    currency: "VND",
    description: "Ăn uống ngày 18/09"
  },
  {
    id: "SP-20592",
    accountId: "ACC-1012",
    date: "2023-12-12",
    category: "utilities",
    amount: 981000,
    currency: "VND",
    description: "Điện ngày 12/12"
  },
  {
    id: "SP-20593",
    accountId: "ACC-1011",
    date: "2023-04-10",
    category: "shopping",
    amount: 3576000,
    currency: "VND",
    description: "Quần áo ngày 10/04"
  },
  {
    id: "SP-20594",
    accountId: "ACC-1004",
    date: "2023-12-29",
    category: "travel",
    amount: 8680000,
    currency: "VND",
    description: "Vé máy bay ngày 29/12"
  },
  {
    id: "SP-20595",
    accountId: "ACC-1009",
    date: "2024-06-11",
    category: "entertainment",
    amount: 798000,
    currency: "VND",
    description: "Xem phim ngày 11/06"
  },
  {
    id: "SP-20596",
    accountId: "ACC-1014",
    date: "2024-02-15",
    category: "food_dining",
    amount: 1274000,
    currency: "VND",
    description: "Ăn uống ngày 15/02"
  },
  {
    id: "SP-20597",
    accountId: "ACC-1012",
    date: "2023-06-15",
    category: "transportation",
    amount: 240000,
    currency: "VND",
    description: "Xăng xe ngày 15/06"
  },
  {
    id: "SP-20598",
    accountId: "ACC-1003",
    date: "2024-05-22",
    category: "health_fitness",
    amount: 4553000,
    currency: "VND",
    description: "Khám bệnh ngày 22/05"
  },
  {
    id: "SP-20599",
    accountId: "ACC-1009",
    date: "2023-01-25",
    category: "food_dining",
    amount: 648000,
    currency: "VND",
    description: "Ăn uống ngày 25/01"
  },
  {
    id: "SP-20600",
    accountId: "ACC-1009",
    date: "2024-02-05",
    category: "food_dining",
    amount: 1483000,
    currency: "VND",
    description: "Ăn uống ngày 05/02"
  },
  {
    id: "SP-20601",
    accountId: "ACC-1013",
    date: "2024-05-20",
    category: "transportation",
    amount: 841000,
    currency: "VND",
    description: "Xăng xe ngày 20/05"
  },
  {
    id: "SP-20602",
    accountId: "ACC-1010",
    date: "2024-04-26",
    category: "shopping",
    amount: 57,
    currency: "USD",
    description: "Quần áo ngày 26/04"
  },
  {
    id: "SP-20603",
    accountId: "ACC-1014",
    date: "2024-06-04",
    category: "entertainment",
    amount: 1370000,
    currency: "VND",
    description: "Xem phim ngày 04/06"
  },
  {
    id: "SP-20604",
    accountId: "ACC-1008",
    date: "2023-02-10",
    category: "food_dining",
    amount: 5,
    currency: "USD",
    description: "Ăn uống ngày 10/02"
  },
  {
    id: "SP-20605",
    accountId: "ACC-1002",
    date: "2024-05-15",
    category: "food_dining",
    amount: 2295000,
    currency: "VND",
    description: "Ăn uống ngày 15/05"
  },
  {
    id: "SP-20606",
    accountId: "ACC-1003",
    date: "2023-02-02",
    category: "food_dining",
    amount: 2391000,
    currency: "VND",
    description: "Ăn uống ngày 02/02"
  },
  {
    id: "SP-20607",
    accountId: "ACC-1005",
    date: "2024-01-19",
    category: "health_fitness",
    amount: 3591000,
    currency: "VND",
    description: "Khám bệnh ngày 19/01"
  },
  {
    id: "SP-20608",
    accountId: "ACC-1008",
    date: "2023-10-30",
    category: "health_fitness",
    amount: 3280000,
    currency: "VND",
    description: "Khám bệnh ngày 30/10"
  },
  {
    id: "SP-20609",
    accountId: "ACC-1011",
    date: "2023-11-16",
    category: "investment",
    amount: 12084000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 16/11"
  },
  {
    id: "SP-20610",
    accountId: "ACC-1013",
    date: "2024-03-31",
    category: "education",
    amount: 7618000,
    currency: "VND",
    description: "Học phí ngày 31/03"
  },
  {
    id: "SP-20611",
    accountId: "ACC-1003",
    date: "2023-02-25",
    category: "education",
    amount: 5675000,
    currency: "VND",
    description: "Học phí ngày 25/02"
  },
  {
    id: "SP-20612",
    accountId: "ACC-1009",
    date: "2023-08-19",
    category: "housing",
    amount: 13863000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 19/08"
  },
  {
    id: "SP-20613",
    accountId: "ACC-1010",
    date: "2024-04-05",
    category: "entertainment",
    amount: 290000,
    currency: "VND",
    description: "Xem phim ngày 05/04"
  },
  {
    id: "SP-20614",
    accountId: "ACC-1010",
    date: "2023-03-17",
    category: "health_fitness",
    amount: 3168000,
    currency: "VND",
    description: "Khám bệnh ngày 17/03"
  },
  {
    id: "SP-20615",
    accountId: "ACC-1008",
    date: "2023-08-22",
    category: "food_dining",
    amount: 138000,
    currency: "VND",
    description: "Ăn uống ngày 22/08"
  },
  {
    id: "SP-20616",
    accountId: "ACC-1008",
    date: "2023-08-19",
    category: "food_dining",
    amount: 130000,
    currency: "VND",
    description: "Ăn uống ngày 19/08"
  },
  {
    id: "SP-20617",
    accountId: "ACC-1010",
    date: "2023-11-12",
    category: "transportation",
    amount: 445000,
    currency: "VND",
    description: "Xăng xe ngày 12/11"
  },
  {
    id: "SP-20618",
    accountId: "ACC-1008",
    date: "2024-02-24",
    category: "health_fitness",
    amount: 3990000,
    currency: "VND",
    description: "Khám bệnh ngày 24/02"
  },
  {
    id: "SP-20619",
    accountId: "ACC-1010",
    date: "2023-05-06",
    category: "shopping",
    amount: 4794000,
    currency: "VND",
    description: "Quần áo ngày 06/05"
  },
  {
    id: "SP-20620",
    accountId: "ACC-1009",
    date: "2024-06-19",
    category: "transportation",
    amount: 886000,
    currency: "VND",
    description: "Xăng xe ngày 19/06"
  },
  {
    id: "SP-20621",
    accountId: "ACC-1011",
    date: "2024-01-20",
    category: "investment",
    amount: 49553000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 20/01"
  },
  {
    id: "SP-20622",
    accountId: "ACC-1012",
    date: "2023-03-20",
    category: "food_dining",
    amount: 2651000,
    currency: "VND",
    description: "Ăn uống ngày 20/03"
  },
  {
    id: "SP-20623",
    accountId: "ACC-1006",
    date: "2023-02-08",
    category: "health_fitness",
    amount: 2876000,
    currency: "VND",
    description: "Khám bệnh ngày 08/02"
  },
  {
    id: "SP-20624",
    accountId: "ACC-1014",
    date: "2023-11-10",
    category: "food_dining",
    amount: 2116000,
    currency: "VND",
    description: "Ăn uống ngày 10/11"
  },
  {
    id: "SP-20625",
    accountId: "ACC-1002",
    date: "2023-09-04",
    category: "transportation",
    amount: 76000,
    currency: "VND",
    description: "Xăng xe ngày 04/09"
  },
  {
    id: "SP-20626",
    accountId: "ACC-1006",
    date: "2024-03-29",
    category: "food_dining",
    amount: 2215000,
    currency: "VND",
    description: "Ăn uống ngày 29/03"
  },
  {
    id: "SP-20627",
    accountId: "ACC-1005",
    date: "2023-04-10",
    category: "shopping",
    amount: 3738000,
    currency: "VND",
    description: "Quần áo ngày 10/04"
  },
  {
    id: "SP-20628",
    accountId: "ACC-1013",
    date: "2024-05-21",
    category: "food_dining",
    amount: 2255000,
    currency: "VND",
    description: "Ăn uống ngày 21/05"
  },
  {
    id: "SP-20629",
    accountId: "ACC-1005",
    date: "2024-05-27",
    category: "shopping",
    amount: 5034000,
    currency: "VND",
    description: "Quần áo ngày 27/05"
  },
  {
    id: "SP-20630",
    accountId: "ACC-1001",
    date: "2023-05-19",
    category: "entertainment",
    amount: 1468000,
    currency: "VND",
    description: "Xem phim ngày 19/05"
  },
  {
    id: "SP-20631",
    accountId: "ACC-1009",
    date: "2024-02-12",
    category: "food_dining",
    amount: 1079000,
    currency: "VND",
    description: "Ăn uống ngày 12/02"
  },
  {
    id: "SP-20632",
    accountId: "ACC-1008",
    date: "2023-11-06",
    category: "transportation",
    amount: 472000,
    currency: "VND",
    description: "Xăng xe ngày 06/11"
  },
  {
    id: "SP-20633",
    accountId: "ACC-1008",
    date: "2023-12-22",
    category: "health_fitness",
    amount: 769000,
    currency: "VND",
    description: "Khám bệnh ngày 22/12"
  },
  {
    id: "SP-20634",
    accountId: "ACC-1002",
    date: "2024-03-15",
    category: "shopping",
    amount: 6878000,
    currency: "VND",
    description: "Quần áo ngày 15/03"
  },
  {
    id: "SP-20635",
    accountId: "ACC-1004",
    date: "2024-05-14",
    category: "utilities",
    amount: 2156000,
    currency: "VND",
    description: "Điện ngày 14/05"
  },
  {
    id: "SP-20636",
    accountId: "ACC-1011",
    date: "2023-05-03",
    category: "travel",
    amount: 12067000,
    currency: "VND",
    description: "Vé máy bay ngày 03/05"
  },
  {
    id: "SP-20637",
    accountId: "ACC-1013",
    date: "2023-02-24",
    category: "food_dining",
    amount: 60,
    currency: "USD",
    description: "Ăn uống ngày 24/02"
  },
  {
    id: "SP-20638",
    accountId: "ACC-1004",
    date: "2024-04-12",
    category: "entertainment",
    amount: 848000,
    currency: "VND",
    description: "Xem phim ngày 12/04"
  },
  {
    id: "SP-20639",
    accountId: "ACC-1012",
    date: "2024-06-04",
    category: "utilities",
    amount: 1011000,
    currency: "VND",
    description: "Điện ngày 04/06"
  },
  {
    id: "SP-20640",
    accountId: "ACC-1006",
    date: "2024-04-24",
    category: "food_dining",
    amount: 1554000,
    currency: "VND",
    description: "Ăn uống ngày 24/04"
  },
  {
    id: "SP-20641",
    accountId: "ACC-1004",
    date: "2024-02-20",
    category: "utilities",
    amount: 2558000,
    currency: "VND",
    description: "Điện ngày 20/02"
  },
  {
    id: "SP-20642",
    accountId: "ACC-1009",
    date: "2023-01-24",
    category: "entertainment",
    amount: 695000,
    currency: "VND",
    description: "Xem phim ngày 24/01"
  },
  {
    id: "SP-20643",
    accountId: "ACC-1003",
    date: "2023-06-19",
    category: "utilities",
    amount: 1101000,
    currency: "VND",
    description: "Điện ngày 19/06"
  },
  {
    id: "SP-20644",
    accountId: "ACC-1009",
    date: "2023-08-12",
    category: "food_dining",
    amount: 2224000,
    currency: "VND",
    description: "Ăn uống ngày 12/08"
  },
  {
    id: "SP-20645",
    accountId: "ACC-1013",
    date: "2023-06-29",
    category: "utilities",
    amount: 2794000,
    currency: "VND",
    description: "Điện ngày 29/06"
  },
  {
    id: "SP-20646",
    accountId: "ACC-1009",
    date: "2024-06-10",
    category: "housing",
    amount: 5143000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 10/06"
  },
  {
    id: "SP-20647",
    accountId: "ACC-1007",
    date: "2023-01-03",
    category: "transportation",
    amount: 188000,
    currency: "VND",
    description: "Xăng xe ngày 03/01"
  },
  {
    id: "SP-20648",
    accountId: "ACC-1014",
    date: "2023-11-06",
    category: "utilities",
    amount: 741000,
    currency: "VND",
    description: "Điện ngày 06/11"
  },
  {
    id: "SP-20649",
    accountId: "ACC-1012",
    date: "2023-07-05",
    category: "education",
    amount: 3351000,
    currency: "VND",
    description: "Học phí ngày 05/07"
  },
  {
    id: "SP-20650",
    accountId: "ACC-1013",
    date: "2023-10-07",
    category: "shopping",
    amount: 1168000,
    currency: "VND",
    description: "Quần áo ngày 07/10"
  },
  {
    id: "SP-20651",
    accountId: "ACC-1010",
    date: "2023-04-21",
    category: "food_dining",
    amount: 631000,
    currency: "VND",
    description: "Ăn uống ngày 21/04"
  },
  {
    id: "SP-20652",
    accountId: "ACC-1013",
    date: "2023-01-31",
    category: "shopping",
    amount: 9386000,
    currency: "VND",
    description: "Quần áo ngày 31/01"
  },
  {
    id: "SP-20653",
    accountId: "ACC-1007",
    date: "2023-03-05",
    category: "food_dining",
    amount: 2516000,
    currency: "VND",
    description: "Ăn uống ngày 05/03"
  },
  {
    id: "SP-20654",
    accountId: "ACC-1007",
    date: "2023-04-20",
    category: "entertainment",
    amount: 713000,
    currency: "VND",
    description: "Xem phim ngày 20/04"
  },
  {
    id: "SP-20655",
    accountId: "ACC-1014",
    date: "2023-01-11",
    category: "shopping",
    amount: 812000,
    currency: "VND",
    description: "Quần áo ngày 11/01"
  },
  {
    id: "SP-20656",
    accountId: "ACC-1010",
    date: "2024-05-23",
    category: "housing",
    amount: 979,
    currency: "USD",
    description: "Tiền thuê nhà ngày 23/05"
  },
  {
    id: "SP-20657",
    accountId: "ACC-1009",
    date: "2023-03-05",
    category: "entertainment",
    amount: 1825000,
    currency: "VND",
    description: "Xem phim ngày 05/03"
  },
  {
    id: "SP-20658",
    accountId: "ACC-1001",
    date: "2023-12-05",
    category: "transportation",
    amount: 649000,
    currency: "VND",
    description: "Xăng xe ngày 05/12"
  },
  {
    id: "SP-20659",
    accountId: "ACC-1012",
    date: "2024-02-06",
    category: "food_dining",
    amount: 130000,
    currency: "VND",
    description: "Ăn uống ngày 06/02"
  },
  {
    id: "SP-20660",
    accountId: "ACC-1008",
    date: "2023-08-06",
    category: "transportation",
    amount: 274000,
    currency: "VND",
    description: "Xăng xe ngày 06/08"
  },
  {
    id: "SP-20661",
    accountId: "ACC-1002",
    date: "2023-03-02",
    category: "health_fitness",
    amount: 1825000,
    currency: "VND",
    description: "Khám bệnh ngày 02/03"
  },
  {
    id: "SP-20662",
    accountId: "ACC-1008",
    date: "2024-03-11",
    category: "transportation",
    amount: 342000,
    currency: "VND",
    description: "Xăng xe ngày 11/03"
  },
  {
    id: "SP-20663",
    accountId: "ACC-1001",
    date: "2023-11-22",
    category: "shopping",
    amount: 508000,
    currency: "VND",
    description: "Quần áo ngày 22/11"
  },
  {
    id: "SP-20664",
    accountId: "ACC-1009",
    date: "2024-01-12",
    category: "travel",
    amount: 11767000,
    currency: "VND",
    description: "Vé máy bay ngày 12/01"
  },
  {
    id: "SP-20665",
    accountId: "ACC-1005",
    date: "2023-12-29",
    category: "housing",
    amount: 19589000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 29/12"
  },
  {
    id: "SP-20666",
    accountId: "ACC-1002",
    date: "2024-06-25",
    category: "entertainment",
    amount: 238000,
    currency: "VND",
    description: "Xem phim ngày 25/06"
  },
  {
    id: "SP-20667",
    accountId: "ACC-1012",
    date: "2023-01-27",
    category: "food_dining",
    amount: 1107000,
    currency: "VND",
    description: "Ăn uống ngày 27/01"
  },
  {
    id: "SP-20668",
    accountId: "ACC-1001",
    date: "2024-02-23",
    category: "shopping",
    amount: 3983000,
    currency: "VND",
    description: "Quần áo ngày 23/02"
  },
  {
    id: "SP-20669",
    accountId: "ACC-1009",
    date: "2024-03-16",
    category: "education",
    amount: 3442000,
    currency: "VND",
    description: "Học phí ngày 16/03"
  },
  {
    id: "SP-20670",
    accountId: "ACC-1011",
    date: "2023-06-12",
    category: "entertainment",
    amount: 1005000,
    currency: "VND",
    description: "Xem phim ngày 12/06"
  },
  {
    id: "SP-20671",
    accountId: "ACC-1007",
    date: "2023-02-07",
    category: "shopping",
    amount: 4523000,
    currency: "VND",
    description: "Quần áo ngày 07/02"
  },
  {
    id: "SP-20672",
    accountId: "ACC-1014",
    date: "2024-02-06",
    category: "entertainment",
    amount: 355000,
    currency: "VND",
    description: "Xem phim ngày 06/02"
  },
  {
    id: "SP-20673",
    accountId: "ACC-1012",
    date: "2023-10-27",
    category: "entertainment",
    amount: 60,
    currency: "USD",
    description: "Xem phim ngày 27/10"
  },
  {
    id: "SP-20674",
    accountId: "ACC-1010",
    date: "2023-04-14",
    category: "travel",
    amount: 20152000,
    currency: "VND",
    description: "Vé máy bay ngày 14/04"
  },
  {
    id: "SP-20675",
    accountId: "ACC-1005",
    date: "2023-12-02",
    category: "food_dining",
    amount: 2347000,
    currency: "VND",
    description: "Ăn uống ngày 02/12"
  },
  {
    id: "SP-20676",
    accountId: "ACC-1006",
    date: "2023-08-03",
    category: "health_fitness",
    amount: 4445000,
    currency: "VND",
    description: "Khám bệnh ngày 03/08"
  },
  {
    id: "SP-20677",
    accountId: "ACC-1014",
    date: "2023-05-13",
    category: "education",
    amount: 11155000,
    currency: "VND",
    description: "Học phí ngày 13/05"
  },
  {
    id: "SP-20678",
    accountId: "ACC-1006",
    date: "2023-04-21",
    category: "shopping",
    amount: 6930000,
    currency: "VND",
    description: "Quần áo ngày 21/04"
  },
  {
    id: "SP-20679",
    accountId: "ACC-1007",
    date: "2024-01-31",
    category: "shopping",
    amount: 8973000,
    currency: "VND",
    description: "Quần áo ngày 31/01"
  },
  {
    id: "SP-20680",
    accountId: "ACC-1007",
    date: "2023-07-28",
    category: "food_dining",
    amount: 1781000,
    currency: "VND",
    description: "Ăn uống ngày 28/07"
  },
  {
    id: "SP-20681",
    accountId: "ACC-1004",
    date: "2024-02-20",
    category: "housing",
    amount: 13513000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 20/02"
  },
  {
    id: "SP-20682",
    accountId: "ACC-1005",
    date: "2023-03-12",
    category: "food_dining",
    amount: 999000,
    currency: "VND",
    description: "Ăn uống ngày 12/03"
  },
  {
    id: "SP-20683",
    accountId: "ACC-1003",
    date: "2024-05-04",
    category: "health_fitness",
    amount: 968000,
    currency: "VND",
    description: "Khám bệnh ngày 04/05"
  },
  {
    id: "SP-20684",
    accountId: "ACC-1003",
    date: "2023-08-26",
    category: "health_fitness",
    amount: 1388000,
    currency: "VND",
    description: "Khám bệnh ngày 26/08"
  },
  {
    id: "SP-20685",
    accountId: "ACC-1005",
    date: "2023-06-25",
    category: "utilities",
    amount: 1030000,
    currency: "VND",
    description: "Điện ngày 25/06"
  },
  {
    id: "SP-20686",
    accountId: "ACC-1012",
    date: "2023-10-23",
    category: "food_dining",
    amount: 439000,
    currency: "VND",
    description: "Ăn uống ngày 23/10"
  },
  {
    id: "SP-20687",
    accountId: "ACC-1013",
    date: "2023-05-10",
    category: "shopping",
    amount: 6017000,
    currency: "VND",
    description: "Quần áo ngày 10/05"
  },
  {
    id: "SP-20688",
    accountId: "ACC-1013",
    date: "2023-07-08",
    category: "transportation",
    amount: 8,
    currency: "USD",
    description: "Xăng xe ngày 08/07"
  },
  {
    id: "SP-20689",
    accountId: "ACC-1002",
    date: "2023-09-29",
    category: "travel",
    amount: 7882000,
    currency: "VND",
    description: "Vé máy bay ngày 29/09"
  },
  {
    id: "SP-20690",
    accountId: "ACC-1006",
    date: "2023-11-15",
    category: "housing",
    amount: 24400000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 15/11"
  },
  {
    id: "SP-20691",
    accountId: "ACC-1006",
    date: "2023-10-03",
    category: "food_dining",
    amount: 1235000,
    currency: "VND",
    description: "Ăn uống ngày 03/10"
  },
  {
    id: "SP-20692",
    accountId: "ACC-1006",
    date: "2024-05-01",
    category: "investment",
    amount: 13570000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 01/05"
  },
  {
    id: "SP-20693",
    accountId: "ACC-1008",
    date: "2023-07-23",
    category: "other",
    amount: 310000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 23/07"
  },
  {
    id: "SP-20694",
    accountId: "ACC-1002",
    date: "2023-04-12",
    category: "other",
    amount: 789000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 12/04"
  },
  {
    id: "SP-20695",
    accountId: "ACC-1014",
    date: "2023-01-23",
    category: "entertainment",
    amount: 737000,
    currency: "VND",
    description: "Xem phim ngày 23/01"
  },
  {
    id: "SP-20696",
    accountId: "ACC-1002",
    date: "2023-10-27",
    category: "food_dining",
    amount: 2758000,
    currency: "VND",
    description: "Ăn uống ngày 27/10"
  },
  {
    id: "SP-20697",
    accountId: "ACC-1006",
    date: "2023-02-21",
    category: "transportation",
    amount: 667000,
    currency: "VND",
    description: "Xăng xe ngày 21/02"
  },
  {
    id: "SP-20698",
    accountId: "ACC-1007",
    date: "2023-04-18",
    category: "food_dining",
    amount: 2568000,
    currency: "VND",
    description: "Ăn uống ngày 18/04"
  },
  {
    id: "SP-20699",
    accountId: "ACC-1009",
    date: "2023-05-26",
    category: "transportation",
    amount: 907000,
    currency: "VND",
    description: "Xăng xe ngày 26/05"
  },
  {
    id: "SP-20700",
    accountId: "ACC-1009",
    date: "2024-02-01",
    category: "utilities",
    amount: 1742000,
    currency: "VND",
    description: "Điện ngày 01/02"
  },
  {
    id: "SP-20701",
    accountId: "ACC-1004",
    date: "2023-12-07",
    category: "entertainment",
    amount: 1362000,
    currency: "VND",
    description: "Xem phim ngày 07/12"
  },
  {
    id: "SP-20702",
    accountId: "ACC-1001",
    date: "2023-11-27",
    category: "food_dining",
    amount: 928000,
    currency: "VND",
    description: "Ăn uống ngày 27/11"
  },
  {
    id: "SP-20703",
    accountId: "ACC-1011",
    date: "2023-09-25",
    category: "shopping",
    amount: 6560000,
    currency: "VND",
    description: "Quần áo ngày 25/09"
  },
  {
    id: "SP-20704",
    accountId: "ACC-1008",
    date: "2023-06-09",
    category: "travel",
    amount: 12088000,
    currency: "VND",
    description: "Vé máy bay ngày 09/06"
  },
  {
    id: "SP-20705",
    accountId: "ACC-1008",
    date: "2023-10-14",
    category: "transportation",
    amount: 18,
    currency: "USD",
    description: "Xăng xe ngày 14/10"
  },
  {
    id: "SP-20706",
    accountId: "ACC-1002",
    date: "2023-05-21",
    category: "shopping",
    amount: 2564000,
    currency: "VND",
    description: "Quần áo ngày 21/05"
  },
  {
    id: "SP-20707",
    accountId: "ACC-1003",
    date: "2024-06-20",
    category: "shopping",
    amount: 4967000,
    currency: "VND",
    description: "Quần áo ngày 20/06"
  },
  {
    id: "SP-20708",
    accountId: "ACC-1010",
    date: "2023-10-12",
    category: "investment",
    amount: 45302000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 12/10"
  },
  {
    id: "SP-20709",
    accountId: "ACC-1001",
    date: "2023-03-17",
    category: "entertainment",
    amount: 914000,
    currency: "VND",
    description: "Xem phim ngày 17/03"
  },
  {
    id: "SP-20710",
    accountId: "ACC-1010",
    date: "2023-10-02",
    category: "travel",
    amount: 3509000,
    currency: "VND",
    description: "Vé máy bay ngày 02/10"
  },
  {
    id: "SP-20711",
    accountId: "ACC-1012",
    date: "2023-09-06",
    category: "food_dining",
    amount: 74,
    currency: "USD",
    description: "Ăn uống ngày 06/09"
  },
  {
    id: "SP-20712",
    accountId: "ACC-1013",
    date: "2024-04-02",
    category: "entertainment",
    amount: 1622000,
    currency: "VND",
    description: "Xem phim ngày 02/04"
  },
  {
    id: "SP-20713",
    accountId: "ACC-1006",
    date: "2023-06-27",
    category: "food_dining",
    amount: 513000,
    currency: "VND",
    description: "Ăn uống ngày 27/06"
  },
  {
    id: "SP-20714",
    accountId: "ACC-1003",
    date: "2023-07-02",
    category: "shopping",
    amount: 2989000,
    currency: "VND",
    description: "Quần áo ngày 02/07"
  },
  {
    id: "SP-20715",
    accountId: "ACC-1003",
    date: "2024-03-06",
    category: "utilities",
    amount: 574000,
    currency: "VND",
    description: "Điện ngày 06/03"
  },
  {
    id: "SP-20716",
    accountId: "ACC-1011",
    date: "2024-03-28",
    category: "shopping",
    amount: 3467000,
    currency: "VND",
    description: "Quần áo ngày 28/03"
  },
  {
    id: "SP-20717",
    accountId: "ACC-1002",
    date: "2024-06-05",
    category: "health_fitness",
    amount: 27,
    currency: "USD",
    description: "Khám bệnh ngày 05/06"
  },
  {
    id: "SP-20718",
    accountId: "ACC-1009",
    date: "2024-04-25",
    category: "food_dining",
    amount: 691000,
    currency: "VND",
    description: "Ăn uống ngày 25/04"
  },
  {
    id: "SP-20719",
    accountId: "ACC-1007",
    date: "2023-11-04",
    category: "food_dining",
    amount: 1832000,
    currency: "VND",
    description: "Ăn uống ngày 04/11"
  },
  {
    id: "SP-20720",
    accountId: "ACC-1009",
    date: "2024-03-23",
    category: "shopping",
    amount: 8261000,
    currency: "VND",
    description: "Quần áo ngày 23/03"
  },
  {
    id: "SP-20721",
    accountId: "ACC-1014",
    date: "2024-05-14",
    category: "other",
    amount: 816000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 14/05"
  },
  {
    id: "SP-20722",
    accountId: "ACC-1003",
    date: "2023-08-22",
    category: "transportation",
    amount: 758000,
    currency: "VND",
    description: "Xăng xe ngày 22/08"
  },
  {
    id: "SP-20723",
    accountId: "ACC-1011",
    date: "2023-02-18",
    category: "food_dining",
    amount: 2436000,
    currency: "VND",
    description: "Ăn uống ngày 18/02"
  },
  {
    id: "SP-20724",
    accountId: "ACC-1005",
    date: "2024-01-04",
    category: "entertainment",
    amount: 1241000,
    currency: "VND",
    description: "Xem phim ngày 04/01"
  },
  {
    id: "SP-20725",
    accountId: "ACC-1004",
    date: "2024-03-06",
    category: "shopping",
    amount: 7163000,
    currency: "VND",
    description: "Quần áo ngày 06/03"
  },
  {
    id: "SP-20726",
    accountId: "ACC-1009",
    date: "2024-01-27",
    category: "utilities",
    amount: 2328000,
    currency: "VND",
    description: "Điện ngày 27/01"
  },
  {
    id: "SP-20727",
    accountId: "ACC-1007",
    date: "2023-08-06",
    category: "food_dining",
    amount: 1149000,
    currency: "VND",
    description: "Ăn uống ngày 06/08"
  },
  {
    id: "SP-20728",
    accountId: "ACC-1003",
    date: "2024-01-26",
    category: "shopping",
    amount: 3266000,
    currency: "VND",
    description: "Quần áo ngày 26/01"
  },
  {
    id: "SP-20729",
    accountId: "ACC-1010",
    date: "2024-03-14",
    category: "other",
    amount: 301000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 14/03"
  },
  {
    id: "SP-20730",
    accountId: "ACC-1012",
    date: "2023-12-15",
    category: "shopping",
    amount: 4020000,
    currency: "VND",
    description: "Quần áo ngày 15/12"
  },
  {
    id: "SP-20731",
    accountId: "ACC-1010",
    date: "2023-06-20",
    category: "entertainment",
    amount: 372000,
    currency: "VND",
    description: "Xem phim ngày 20/06"
  },
  {
    id: "SP-20732",
    accountId: "ACC-1004",
    date: "2023-10-27",
    category: "investment",
    amount: 28278000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 27/10"
  },
  {
    id: "SP-20733",
    accountId: "ACC-1007",
    date: "2023-03-07",
    category: "housing",
    amount: 19716000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 07/03"
  },
  {
    id: "SP-20734",
    accountId: "ACC-1001",
    date: "2024-05-07",
    category: "shopping",
    amount: 8671000,
    currency: "VND",
    description: "Quần áo ngày 07/05"
  },
  {
    id: "SP-20735",
    accountId: "ACC-1003",
    date: "2023-12-20",
    category: "shopping",
    amount: 4191000,
    currency: "VND",
    description: "Quần áo ngày 20/12"
  },
  {
    id: "SP-20736",
    accountId: "ACC-1005",
    date: "2024-04-15",
    category: "food_dining",
    amount: 1813000,
    currency: "VND",
    description: "Ăn uống ngày 15/04"
  },
  {
    id: "SP-20737",
    accountId: "ACC-1005",
    date: "2023-07-09",
    category: "shopping",
    amount: 2238000,
    currency: "VND",
    description: "Quần áo ngày 09/07"
  },
  {
    id: "SP-20738",
    accountId: "ACC-1012",
    date: "2023-02-11",
    category: "transportation",
    amount: 504000,
    currency: "VND",
    description: "Xăng xe ngày 11/02"
  },
  {
    id: "SP-20739",
    accountId: "ACC-1013",
    date: "2023-04-08",
    category: "transportation",
    amount: 466000,
    currency: "VND",
    description: "Xăng xe ngày 08/04"
  },
  {
    id: "SP-20740",
    accountId: "ACC-1005",
    date: "2023-02-13",
    category: "food_dining",
    amount: 688000,
    currency: "VND",
    description: "Ăn uống ngày 13/02"
  },
  {
    id: "SP-20741",
    accountId: "ACC-1014",
    date: "2023-01-06",
    category: "food_dining",
    amount: 1221000,
    currency: "VND",
    description: "Ăn uống ngày 06/01"
  },
  {
    id: "SP-20742",
    accountId: "ACC-1014",
    date: "2023-11-27",
    category: "housing",
    amount: 17351000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 27/11"
  },
  {
    id: "SP-20743",
    accountId: "ACC-1006",
    date: "2024-01-10",
    category: "transportation",
    amount: 682000,
    currency: "VND",
    description: "Xăng xe ngày 10/01"
  },
  {
    id: "SP-20744",
    accountId: "ACC-1013",
    date: "2023-01-07",
    category: "food_dining",
    amount: 840000,
    currency: "VND",
    description: "Ăn uống ngày 07/01"
  },
  {
    id: "SP-20745",
    accountId: "ACC-1006",
    date: "2023-08-20",
    category: "housing",
    amount: 19150000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 20/08"
  },
  {
    id: "SP-20746",
    accountId: "ACC-1008",
    date: "2023-12-08",
    category: "health_fitness",
    amount: 2653000,
    currency: "VND",
    description: "Khám bệnh ngày 08/12"
  },
  {
    id: "SP-20747",
    accountId: "ACC-1007",
    date: "2023-09-16",
    category: "travel",
    amount: 668,
    currency: "USD",
    description: "Vé máy bay ngày 16/09"
  },
  {
    id: "SP-20748",
    accountId: "ACC-1003",
    date: "2023-06-19",
    category: "food_dining",
    amount: 2322000,
    currency: "VND",
    description: "Ăn uống ngày 19/06"
  },
  {
    id: "SP-20749",
    accountId: "ACC-1001",
    date: "2023-12-02",
    category: "shopping",
    amount: 1491000,
    currency: "VND",
    description: "Quần áo ngày 02/12"
  },
  {
    id: "SP-20750",
    accountId: "ACC-1005",
    date: "2024-03-03",
    category: "investment",
    amount: 28611000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 03/03"
  },
  {
    id: "SP-20751",
    accountId: "ACC-1010",
    date: "2024-02-27",
    category: "transportation",
    amount: 551000,
    currency: "VND",
    description: "Xăng xe ngày 27/02"
  },
  {
    id: "SP-20752",
    accountId: "ACC-1005",
    date: "2023-01-14",
    category: "utilities",
    amount: 1484000,
    currency: "VND",
    description: "Điện ngày 14/01"
  },
  {
    id: "SP-20753",
    accountId: "ACC-1014",
    date: "2023-07-23",
    category: "food_dining",
    amount: 2839000,
    currency: "VND",
    description: "Ăn uống ngày 23/07"
  },
  {
    id: "SP-20754",
    accountId: "ACC-1009",
    date: "2023-06-22",
    category: "shopping",
    amount: 5746000,
    currency: "VND",
    description: "Quần áo ngày 22/06"
  },
  {
    id: "SP-20755",
    accountId: "ACC-1008",
    date: "2023-05-19",
    category: "utilities",
    amount: 887000,
    currency: "VND",
    description: "Điện ngày 19/05"
  },
  {
    id: "SP-20756",
    accountId: "ACC-1007",
    date: "2024-02-29",
    category: "utilities",
    amount: 2576000,
    currency: "VND",
    description: "Điện ngày 29/02"
  },
  {
    id: "SP-20757",
    accountId: "ACC-1008",
    date: "2023-04-19",
    category: "transportation",
    amount: 798000,
    currency: "VND",
    description: "Xăng xe ngày 19/04"
  },
  {
    id: "SP-20758",
    accountId: "ACC-1011",
    date: "2023-07-12",
    category: "housing",
    amount: 9734000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 12/07"
  },
  {
    id: "SP-20759",
    accountId: "ACC-1013",
    date: "2024-05-03",
    category: "investment",
    amount: 36312000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 03/05"
  },
  {
    id: "SP-20760",
    accountId: "ACC-1009",
    date: "2023-09-01",
    category: "utilities",
    amount: 2033000,
    currency: "VND",
    description: "Điện ngày 01/09"
  },
  {
    id: "SP-20761",
    accountId: "ACC-1011",
    date: "2023-03-01",
    category: "entertainment",
    amount: 219000,
    currency: "VND",
    description: "Xem phim ngày 01/03"
  },
  {
    id: "SP-20762",
    accountId: "ACC-1013",
    date: "2024-04-15",
    category: "shopping",
    amount: 6953000,
    currency: "VND",
    description: "Quần áo ngày 15/04"
  },
  {
    id: "SP-20763",
    accountId: "ACC-1011",
    date: "2023-08-18",
    category: "investment",
    amount: 3725000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 18/08"
  },
  {
    id: "SP-20764",
    accountId: "ACC-1012",
    date: "2023-12-23",
    category: "health_fitness",
    amount: 291000,
    currency: "VND",
    description: "Khám bệnh ngày 23/12"
  },
  {
    id: "SP-20765",
    accountId: "ACC-1001",
    date: "2024-05-20",
    category: "transportation",
    amount: 708000,
    currency: "VND",
    description: "Xăng xe ngày 20/05"
  },
  {
    id: "SP-20766",
    accountId: "ACC-1012",
    date: "2023-05-28",
    category: "entertainment",
    amount: 272000,
    currency: "VND",
    description: "Xem phim ngày 28/05"
  },
  {
    id: "SP-20767",
    accountId: "ACC-1009",
    date: "2024-04-29",
    category: "food_dining",
    amount: 1392000,
    currency: "VND",
    description: "Ăn uống ngày 29/04"
  },
  {
    id: "SP-20768",
    accountId: "ACC-1009",
    date: "2024-02-29",
    category: "shopping",
    amount: 542000,
    currency: "VND",
    description: "Quần áo ngày 29/02"
  },
  {
    id: "SP-20769",
    accountId: "ACC-1010",
    date: "2024-03-14",
    category: "investment",
    amount: 19276000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 14/03"
  },
  {
    id: "SP-20770",
    accountId: "ACC-1002",
    date: "2023-10-11",
    category: "entertainment",
    amount: 133000,
    currency: "VND",
    description: "Xem phim ngày 11/10"
  },
  {
    id: "SP-20771",
    accountId: "ACC-1012",
    date: "2023-12-23",
    category: "travel",
    amount: 16650000,
    currency: "VND",
    description: "Vé máy bay ngày 23/12"
  },
  {
    id: "SP-20772",
    accountId: "ACC-1010",
    date: "2024-04-03",
    category: "housing",
    amount: 10374000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 03/04"
  },
  {
    id: "SP-20773",
    accountId: "ACC-1007",
    date: "2023-08-19",
    category: "transportation",
    amount: 500000,
    currency: "VND",
    description: "Xăng xe ngày 19/08"
  },
  {
    id: "SP-20774",
    accountId: "ACC-1009",
    date: "2024-04-08",
    category: "housing",
    amount: 24404000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 08/04"
  },
  {
    id: "SP-20775",
    accountId: "ACC-1002",
    date: "2023-04-28",
    category: "food_dining",
    amount: 685000,
    currency: "VND",
    description: "Ăn uống ngày 28/04"
  },
  {
    id: "SP-20776",
    accountId: "ACC-1006",
    date: "2023-03-27",
    category: "shopping",
    amount: 4860000,
    currency: "VND",
    description: "Quần áo ngày 27/03"
  },
  {
    id: "SP-20777",
    accountId: "ACC-1010",
    date: "2023-03-18",
    category: "investment",
    amount: 38988000,
    currency: "VND",
    description: "Mua cổ phiếu ngày 18/03"
  },
  {
    id: "SP-20778",
    accountId: "ACC-1006",
    date: "2023-06-09",
    category: "shopping",
    amount: 5583000,
    currency: "VND",
    description: "Quần áo ngày 09/06"
  },
  {
    id: "SP-20779",
    accountId: "ACC-1013",
    date: "2023-05-17",
    category: "transportation",
    amount: 31,
    currency: "USD",
    description: "Xăng xe ngày 17/05"
  },
  {
    id: "SP-20780",
    accountId: "ACC-1007",
    date: "2023-02-06",
    category: "food_dining",
    amount: 209000,
    currency: "VND",
    description: "Ăn uống ngày 06/02"
  },
  {
    id: "SP-20781",
    accountId: "ACC-1012",
    date: "2023-04-23",
    category: "health_fitness",
    amount: 1111000,
    currency: "VND",
    description: "Khám bệnh ngày 23/04"
  },
  {
    id: "SP-20782",
    accountId: "ACC-1007",
    date: "2023-12-21",
    category: "other",
    amount: 974000,
    currency: "VND",
    description: "Chi tiêu lặt vặt khác ngày 21/12"
  },
  {
    id: "SP-20783",
    accountId: "ACC-1001",
    date: "2023-09-29",
    category: "shopping",
    amount: 5620000,
    currency: "VND",
    description: "Quần áo ngày 29/09"
  },
  {
    id: "SP-20784",
    accountId: "ACC-1014",
    date: "2024-04-08",
    category: "shopping",
    amount: 3226000,
    currency: "VND",
    description: "Quần áo ngày 08/04"
  },
  {
    id: "SP-20785",
    accountId: "ACC-1010",
    date: "2023-10-04",
    category: "shopping",
    amount: 8314000,
    currency: "VND",
    description: "Quần áo ngày 04/10"
  },
  {
    id: "SP-20786",
    accountId: "ACC-1012",
    date: "2023-05-19",
    category: "food_dining",
    amount: 2331000,
    currency: "VND",
    description: "Ăn uống ngày 19/05"
  },
  {
    id: "SP-20787",
    accountId: "ACC-1005",
    date: "2023-06-23",
    category: "shopping",
    amount: 5950000,
    currency: "VND",
    description: "Quần áo ngày 23/06"
  },
  {
    id: "SP-20788",
    accountId: "ACC-1004",
    date: "2024-05-11",
    category: "housing",
    amount: 10378000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 11/05"
  },
  {
    id: "SP-20789",
    accountId: "ACC-1008",
    date: "2023-08-07",
    category: "food_dining",
    amount: 1733000,
    currency: "VND",
    description: "Ăn uống ngày 07/08"
  },
  {
    id: "SP-20790",
    accountId: "ACC-1006",
    date: "2023-11-28",
    category: "education",
    amount: 10578000,
    currency: "VND",
    description: "Học phí ngày 28/11"
  },
  {
    id: "SP-20791",
    accountId: "ACC-1002",
    date: "2024-03-18",
    category: "shopping",
    amount: 358,
    currency: "USD",
    description: "Quần áo ngày 18/03"
  },
  {
    id: "SP-20792",
    accountId: "ACC-1011",
    date: "2023-03-30",
    category: "housing",
    amount: 20715000,
    currency: "VND",
    description: "Tiền thuê nhà ngày 30/03"
  },
  {
    id: "SP-20793",
    accountId: "ACC-1005",
    date: "2023-10-21",
    category: "utilities",
    amount: 887000,
    currency: "VND",
    description: "Điện ngày 21/10"
  },
  {
    id: "SP-20794",
    accountId: "ACC-1001",
    date: "2023-02-13",
    category: "shopping",
    amount: 509000,
    currency: "VND",
    description: "Quần áo ngày 13/02"
  },
  {
    id: "SP-20795",
    accountId: "ACC-1009",
    date: "2023-07-05",
    category: "food_dining",
    amount: 1849000,
    currency: "VND",
    description: "Ăn uống ngày 05/07"
  },
  {
    id: "SP-20796",
    accountId: "ACC-1004",
    date: "2023-02-11",
    category: "food_dining",
    amount: 944000,
    currency: "VND",
    description: "Ăn uống ngày 11/02"
  },
  {
    id: "SP-20797",
    accountId: "ACC-1008",
    date: "2024-03-24",
    category: "travel",
    amount: 942,
    currency: "USD",
    description: "Vé máy bay ngày 24/03"
  },
  {
    id: "SP-20798",
    accountId: "ACC-1001",
    date: "2023-11-28",
    category: "transportation",
    amount: 973000,
    currency: "VND",
    description: "Xăng xe ngày 28/11"
  },
  {
    id: "SP-20799",
    accountId: "ACC-1013",
    date: "2024-04-09",
    category: "transportation",
    amount: 310000,
    currency: "VND",
    description: "Xăng xe ngày 09/04"
  },
  {
    id: "SP-20800",
    accountId: "ACC-1004",
    date: "2023-08-13",
    category: "food_dining",
    amount: 2231000,
    currency: "VND",
    description: "Ăn uống ngày 13/08"
  }
];

// Dữ liệu Ngân sách (Budgets) giả lập
export const mockBudgets: BudgetRecord[] = [
  {
    id: "BDG-101",
    category: "food_dining",
    limitAmount: 4500000,
    month: "2024-03",
    currency: "VND"
  },
  {
    id: "BDG-102",
    category: "shopping",
    limitAmount: 7000000,
    month: "2024-03",
    currency: "VND"
  },
  {
    id: "BDG-103",
    category: "entertainment",
    limitAmount: 12000000,
    month: "2024-03",
    currency: "VND"
  },
  {
    id: "BDG-104",
    category: "transportation",
    limitAmount: 5000000,
    month: "2024-03",
    currency: "VND"
  },
  {
    id: "BDG-105",
    category: "food_dining",
    limitAmount: 12500000,
    month: "2024-04",
    currency: "VND"
  },
  {
    id: "BDG-106",
    category: "shopping",
    limitAmount: 13500000,
    month: "2024-04",
    currency: "VND"
  },
  {
    id: "BDG-107",
    category: "entertainment",
    limitAmount: 3000000,
    month: "2024-04",
    currency: "VND"
  },
  {
    id: "BDG-108",
    category: "transportation",
    limitAmount: 13500000,
    month: "2024-04",
    currency: "VND"
  },
  {
    id: "BDG-109",
    category: "food_dining",
    limitAmount: 12500000,
    month: "2024-05",
    currency: "VND"
  },
  {
    id: "BDG-110",
    category: "shopping",
    limitAmount: 11500000,
    month: "2024-05",
    currency: "VND"
  },
  {
    id: "BDG-111",
    category: "entertainment",
    limitAmount: 3000000,
    month: "2024-05",
    currency: "VND"
  },
  {
    id: "BDG-112",
    category: "transportation",
    limitAmount: 6000000,
    month: "2024-05",
    currency: "VND"
  },
  {
    id: "BDG-113",
    category: "food_dining",
    limitAmount: 3000000,
    month: "2024-06",
    currency: "VND"
  },
  {
    id: "BDG-114",
    category: "shopping",
    limitAmount: 11500000,
    month: "2024-06",
    currency: "VND"
  },
  {
    id: "BDG-115",
    category: "entertainment",
    limitAmount: 10500000,
    month: "2024-06",
    currency: "VND"
  },
  {
    id: "BDG-116",
    category: "transportation",
    limitAmount: 10500000,
    month: "2024-06",
    currency: "VND"
  }
];

// --- HELPER FUNCTIONS CHO FR-07 (TỔNG HỢP & THỐNG KÊ CHI TIÊU) ---

// Lấy tất cả chi tiêu trong một tháng cụ thể
export const getSpendingByMonth = (month: string, currency: Currency = 'VND'): SpendingRecord[] => {
  return mockSpendingRecords.filter(r => r.date.startsWith(month) && r.currency === currency);
};

// Tổng hợp chi tiêu theo từng danh mục (phục vụ biểu đồ Tròn - Pie Chart)
export const getSpendingSummaryByCategory = (month: string, currency: Currency = 'VND') => {
  const monthRecords = getSpendingByMonth(month, currency);
  const summary = monthRecords.reduce((acc, record) => {
    if (!acc[record.category]) acc[record.category] = 0;
    acc[record.category] += record.amount;
    return acc;
  }, {} as Record<SpendingCategory, number>);

  return Object.keys(summary).map(key => ({
    category: key as SpendingCategory,
    totalAmount: summary[key as SpendingCategory]
  })).sort((a, b) => b.totalAmount - a.totalAmount);
};

// Lấy dữ liệu chi tiêu hàng ngày trong tháng (phục vụ biểu đồ Cột/Đường - Bar/Line Chart)
export const getDailySpendingTrend = (month: string, currency: Currency = 'VND') => {
  const monthRecords = getSpendingByMonth(month, currency);
  const trend = monthRecords.reduce((acc, record) => {
    if (!acc[record.date]) acc[record.date] = 0;
    acc[record.date] += record.amount;
    return acc;
  }, {} as Record<string, number>);

  return Object.keys(trend).sort().map(date => ({
    date,
    amount: trend[date]
  }));
};

// Kiểm tra tình trạng ngân sách của danh mục trong tháng
export const getBudgetStatus = (month: string, category: SpendingCategory, currency: Currency = 'VND') => {
  const budget = mockBudgets.find(b => b.month === month && b.category === category && b.currency === currency);
  if (!budget) return null;
  
  const monthRecords = getSpendingByMonth(month, currency).filter(r => r.category === category);
  const currentSpent = monthRecords.reduce((sum, r) => sum + r.amount, 0);
  
  return {
    ...budget,
    currentSpent,
    remaining: budget.limitAmount - currentSpent,
    percentage: (currentSpent / budget.limitAmount) * 100
  };
};

// Từ điển hiển thị tên danh mục tiếng Việt (UI Mapping)
export const CategoryNames: Record<SpendingCategory, string> = {
  food_dining: 'Ăn uống',
  transportation: 'Di chuyển',
  shopping: 'Mua sắm',
  housing: 'Nhà cửa & Đời sống',
  utilities: 'Hóa đơn & Tiện ích',
  entertainment: 'Giải trí',
  health_fitness: 'Sức khỏe & Thể chất',
  education: 'Học tập',
  travel: 'Du lịch',
  investment: 'Đầu tư',
  other: 'Khác'
};