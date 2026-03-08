export const PROPERTY_TYPES = [
  { value: 'entire', label: '整套房源' },
  { value: 'room', label: '单间出租' },
  { value: 'bed', label: '床位出租' },
] as const

export const PRICE_TYPES = [
  { value: 'monthly', label: '月付' },
  { value: 'weekly', label: '周付' },
  { value: 'yearly', label: '年付' },
] as const

export const AMENITIES = [
  '空调', '暖气', '洗衣机', '烘干机', '厨房', '网络', '停车位',
  '健身房', '游泳池', '门禁', '阳台', '电梯', '宠物友好', '吸烟友好', '适合情侣'
] as const

export const FURNISHING_OPTIONS = [
  { value: 'fully_furnished', label: '全套家具' },
  { value: 'partially_furnished', label: '部分家具' },
  { value: 'unfurnished', label: '无家具' },
] as const

export const GENDER_OPTIONS = [
  { value: 'male', label: '男' },
  { value: 'female', label: '女' },
  { value: 'any', label: '不限' },
] as const

export const LIFESTYLE_OPTIONS = [
  '早起', '晚睡', '安静', '社交', '爱干净', '经常做饭',
  '养宠物', '吸烟', '夜猫子', '健身', '学习'
] as const

export const BEDROOM_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const

export const BATHROOM_OPTIONS = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5] as const

export const NAV_ITEMS = [
  { label: '首页', href: '/' },
  { label: '房源', href: '/properties' },
  { label: '室友', href: '/roommates' },
  { label: '发布', href: '/publish' },
  { label: '帮助', href: '/help' },
] as const

export const FOOTER_LINKS = {
  services: [
    { label: '搜索房源', href: '/properties' },
    { label: '寻找室友', href: '/roommates' },
    { label: '发布房源', href: '/publish' },
    { label: '成为房东', href: '/publish' },
  ],
  about: [
    { label: '关于我们', href: '/about' },
    { label: '联系方式', href: '/contact' },
    { label: '隐私政策', href: '/privacy' },
    { label: '服务条款', href: '/terms' },
  ],
  help: [
    { label: '帮助中心', href: '/help' },
    { label: '常见问题', href: '/help#faq' },
    { label: '租房指南', href: '/help#guides' },
    { label: '反馈问题', href: '/help#feedback' },
  ],
} as const

export const MOCK_UNIVERSITIES = [
  { id: '1', name: 'University of California, Los Angeles', nameCn: '加州大学洛杉矶分校', abbreviation: 'UCLA', city: 'Los Angeles', state: 'CA', propertyCount: 156 },
  { id: '2', name: 'University of Southern California', nameCn: '南加州大学', abbreviation: 'USC', city: 'Los Angeles', state: 'CA', propertyCount: 203 },
  { id: '3', name: 'Stanford University', nameCn: '斯坦福大学', abbreviation: 'Stanford', city: 'Stanford', state: 'CA', propertyCount: 89 },
  { id: '4', name: 'University of California, Berkeley', nameCn: '加州大学伯克利分校', abbreviation: 'UCB', city: 'Berkeley', state: 'CA', propertyCount: 134 },
  { id: '5', name: 'Massachusetts Institute of Technology', nameCn: '麻省理工学院', abbreviation: 'MIT', city: 'Cambridge', state: 'MA', propertyCount: 67 },
  { id: '6', name: 'Harvard University', nameCn: '哈佛大学', abbreviation: 'Harvard', city: 'Cambridge', state: 'MA', propertyCount: 78 },
  { id: '7', name: 'New York University', nameCn: '纽约大学', abbreviation: 'NYU', city: 'New York', state: 'NY', propertyCount: 245 },
  { id: '8', name: 'Columbia University', nameCn: '哥伦比亚大学', abbreviation: 'Columbia', city: 'New York', state: 'NY', propertyCount: 112 },
] as const
