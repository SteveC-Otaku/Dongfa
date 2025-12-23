// Brand data structure for the products
export interface Brand {
  id: string;
  name: string;
  nameEn: string;
  logo?: string; // 品牌logo
  hasCamshaft: boolean;
  description?: string;
}

export const brands: Brand[] = [
  {
    id: "mercedes",
    name: "奔驰",
    nameEn: "Mercedes-Benz",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg",
    hasCamshaft: true,
    description: "为奔驰各系列发动机提供高品质曲轴和凸轮轴产品"
  },
  {
    id: "landrover",
    name: "路虎",
    nameEn: "Land Rover",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/34/Land_Rover_logo_black.svg",
    hasCamshaft: false,
    description: "专业生产路虎发动机曲轴，确保卓越性能"
  },
  {
    id: "cummins",
    name: "康明斯",
    nameEn: "Cummins",
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/77/Cummins_logo.svg",
    hasCamshaft: true,
    description: "康明斯发动机专用曲轴和凸轮轴制造商"
  },
  {
    id: "daf",
    name: "达夫",
    nameEn: "DAF",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/1a/DAF_logo.svg",
    hasCamshaft: true,
    description: "为达夫商用车提供可靠的曲轴和凸轮轴解决方案"
  },
  {
    id: "racing",
    name: "赛车",
    nameEn: "Racing",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/13/Formula_one_logo.svg",
    hasCamshaft: false,
    description: "高性能赛车发动机曲轴，专为极限工况设计"
  },
  {
    id: "man",
    name: "曼",
    nameEn: "MAN",
    logo: "https://upload.wikimedia.org/wikipedia/commons/6/6d/MAN_logo.svg",
    hasCamshaft: false,
    description: "曼重型商用车发动机曲轴专业制造"
  },
  {
    id: "ford",
    name: "福特",
    nameEn: "Ford",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Ford_logo_flat.svg",
    hasCamshaft: false,
    description: "福特发动机曲轴生产，满足各种型号需求"
  },
  {
    id: "volvo",
    name: "沃尔沃",
    nameEn: "Volvo",
    logo: "https://upload.wikimedia.org/wikipedia/commons/8/8b/Volvo_logo.svg",
    hasCamshaft: true,
    description: "沃尔沃发动机曲轴和凸轮轴专业供应商"
  },
  {
    id: "scania",
    name: "斯堪尼亚",
    nameEn: "Scania",
    logo: "https://upload.wikimedia.org/wikipedia/en/0/03/Scania-logo-2016.svg",
    hasCamshaft: true,
    description: "斯堪尼亚商用车发动机曲轴和凸轮轴制造"
  },
  {
    id: "johndeere",
    name: "约翰迪尔",
    nameEn: "John Deere",
    logo: "https://upload.wikimedia.org/wikipedia/en/4/4a/John_Deere_logo.svg",
    hasCamshaft: false,
    description: "约翰迪尔农业和工程机械发动机曲轴"
  },
  {
    id: "newholland",
    name: "纽荷兰",
    nameEn: "New Holland",
    logo: "https://upload.wikimedia.org/wikipedia/commons/8/8f/New_Holland_logo.svg",
    hasCamshaft: false,
    description: "纽荷兰农业机械发动机曲轴专业生产"
  },
  {
    id: "bmw",
    name: "宝马",
    nameEn: "BMW",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg",
    hasCamshaft: false,
    description: "宝马高性能发动机曲轴制造"
  },
  {
    id: "perkins",
    name: "博金斯",
    nameEn: "Perkins",
    logo: "https://upload.wikimedia.org/wikipedia/en/9/94/Perkins_Engines_logo.svg",
    hasCamshaft: false,
    description: "博金斯发动机曲轴专业供应"
  },
  {
    id: "sinotruk",
    name: "中国重汽",
    nameEn: "Sinotruk",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/90/Sinotruk_logo.svg",
    hasCamshaft: false,
    description: "中国重汽发动机曲轴专业制造商"
  },
  {
    id: "detroit",
    name: "底特律",
    nameEn: "Detroit Diesel",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Detroit_Diesel_logo.png",
    hasCamshaft: false,
    description: "底特律柴油发动机曲轴生产"
  },
  {
    id: "renault",
    name: "雷诺",
    nameEn: "Renault",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Renault_2021.svg",
    hasCamshaft: false,
    description: "雷诺发动机曲轴专业制造"
  }
];

export function getBrandById(id: string): Brand | undefined {
  return brands.find(brand => brand.id === id);
}

export function getBrandsWithCamshaft(): Brand[] {
  return brands.filter(brand => brand.hasCamshaft);
}
