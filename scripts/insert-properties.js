const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Mock data
const universities = [
  { id: 'ucla', name: 'UCLA', nameCn: '加州大学洛杉矶分校', city: 'Los Angeles', state: 'CA' },
  { id: 'usc', name: 'USC', nameCn: '南加州大学', city: 'Los Angeles', state: 'CA' },
  { id: 'stanford', name: 'Stanford', nameCn: '斯坦福大学', city: 'Stanford', state: 'CA' },
  { id: 'nyu', name: 'NYU', nameCn: '纽约大学', city: 'New York', state: 'NY' },
  { id: 'mit', name: 'MIT', nameCn: '麻省理工学院', city: 'Cambridge', state: 'MA' },
  { id: 'harvard', name: 'Harvard', nameCn: '哈佛大学', city: 'Cambridge', state: 'MA' },
  { id: 'columbia', name: 'Columbia', nameCn: '哥伦比亚大学', city: 'New York', state: 'NY' },
  { id: 'berkeley', name: 'UCB', nameCn: '加州大学伯克利分校', city: 'Berkeley', state: 'CA' },
  { id: 'umich', name: 'UMich', nameCn: '密歇根大学', city: 'Ann Arbor', state: 'MI' },
  { id: 'cmu', name: 'CMU', nameCn: '卡内基梅隆大学', city: 'Pittsburgh', state: 'PA' },
];

const propertyTypes = ['entire', 'room', 'bed'];
const furnishingOptions = ['fully_furnished', 'partially_furnished', 'unfurnished'];

const amenitiesList = [
  '空调', '暖气', '洗衣机', '烘干机', '厨房', '网络', '停车位', '健身房', '门禁', '电梯',
  '阳台', '游泳池', '家具', '电视', '冰箱', '微波炉', '沙发', '床', '书桌', '衣柜'
];

const streetNames = [
  'Main St', 'Oak Ave', 'Maple Dr', 'Cedar Ln', 'Pine Rd', 'Elm St', 'Park Ave',
  'University Blvd', 'College Ave', 'Sunset Blvd', 'Wilshire Blvd', 'Broadway',
  '5th Ave', 'Madison Ave', 'Harvard St', 'MIT Way', 'Stanford Ave'
];

const propertyTitles = [
  '豪华公寓出租', '温馨小窝', '市中心房源', '校园旁好房', '地铁直达',
  '性价比超高', '精装修房源', '拎包入住', '安静小区', '采光极佳',
  '带家具单间', 'Studio出租', '家庭房', '学生公寓', '高级住宅'
];

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max) {
  return Math.random() * (max - min) + min;
}

function generateDescription() {
  const descriptions = [
    '房屋位于安静的小区，环境优美，安全性高。周边配套设施完善，有超市、餐厅、健身房等，生活便利。',
    '房间采光良好，通风舒适。厨房设施齐全，可正常使用。卫生间干净整洁。',
    '交通便利，步行即可到达地铁站和公交站。周边有多所大学，方便学生通勤。',
    '房屋新装修，设施齐全。社区安全安静，适合学生和年轻上班族居住。',
    '位于市中心繁华地段，周边配套设施齐全。交通便利，生活方便。',
    '房间宽敞明亮，家具齐全。房东友好，负责维修。随时可以入住。',
    '学生社区，安全友好。靠近大学校园，步行即可到达教室和图书馆。',
    '独立卫浴，私密性好。高速网络，适合学习和办公。',
  ];
  return descriptions[randomInt(0, descriptions.length - 1)];
}

async function generateProperties() {
  console.log('开始生成房源数据...');

  // Get existing profile IDs
  const { data: profiles } = await supabase.from('profiles').select('id').limit(10);

  const profileIds = profiles?.map(p => p.id) || [];

  // If no profiles exist, use a placeholder UUID
  if (profileIds.length === 0) {
    console.log('警告: 数据库中没有用户，将使用默认用户ID');
  }

  const properties = [];

  for (let i = 0; i < 100; i++) {
    const university = randomElement(universities);
    const propertyType = randomElement(propertyTypes);
    const furnishing = randomElement(furnishingOptions);

    // Generate price based on property type and university
    let basePrice = randomInt(800, 3500);
    if (propertyType === 'room') basePrice = randomInt(600, 1500);
    if (propertyType === 'bed') basePrice = randomInt(400, 800);

    // Price adjustment for different cities
    if (university.city === 'New York' || university.city === 'Cambridge') {
      basePrice = Math.round(basePrice * 1.3);
    }

    const streetNumber = randomInt(100, 9999);
    const street = randomElement(streetNames);
    const zipCode = randomInt(10000, 99999);

    const selectedAmenities = amenitiesList.slice(0, randomInt(5, 12));

    const property = {
      owner_id: profileIds.length > 0 ? randomElement(profileIds) : null,
      title: `${university.nameCn}附近${randomElement(propertyTitles)}`,
      property_type: propertyType,
      price: basePrice,
      university: university.nameCn,
      address: `${streetNumber} ${street}`,
      city: university.city,
      state: university.state,
      zip_code: String(zipCode),
      bedrooms: randomInt(1, 5),
      bathrooms: parseFloat(randomFloat(1, 3.5).toFixed(1)),
      area_sqm: randomInt(20, 150),
      furnishing: furnishing,
      description: generateDescription(),
      amenities: selectedAmenities,
      status: 'active',
      cover_image: `https://images.unsplash.com/photo-${1545324418 + randomInt(0, 100)}?w=800`,
    };

    properties.push(property);
  }

  console.log(`生成了 ${properties.length} 条房源数据`);

  // Insert in batches
  const batchSize = 10;
  let inserted = 0;

  for (let i = 0; i < properties.length; i += batchSize) {
    const batch = properties.slice(i, i + batchSize);
    const { error } = await supabase.from('properties').insert(batch);

    if (error) {
      console.error('插入数据时出错:', error.message);
    } else {
      inserted += batch.length;
      console.log(`已插入 ${inserted}/100 条数据`);
    }
  }

  console.log(`完成！共插入 ${inserted} 条房源数据`);
}

generateProperties().catch(console.error);
