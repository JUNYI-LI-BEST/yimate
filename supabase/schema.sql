-- Yimate Database Schema
-- 在 Supabase SQL Editor 中执行此脚本

-- 1. 创建 profiles 表（用户资料）
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  phone TEXT,
  university TEXT,
  bio TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. 创建 properties 表（房源）
CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  property_type TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  price_type TEXT DEFAULT 'monthly',
  currency TEXT DEFAULT 'USD',
  university TEXT NOT NULL,
  address TEXT,
  city TEXT,
  state TEXT,
  zip_code TEXT,
  bedrooms INTEGER DEFAULT 1,
  bathrooms DECIMAL(3,1) DEFAULT 1,
  area_sqm DECIMAL(10,2),
  amenities TEXT[],
  furnishing TEXT,
  images TEXT[],
  cover_image TEXT,
  status TEXT DEFAULT 'active',
  views INTEGER DEFAULT 0,
  favorites_count INTEGER DEFAULT 0,
  available_from DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. 创建 roommate_requests 表（室友申请）
CREATE TABLE roommate_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  request_type TEXT NOT NULL,
  gender_preference TEXT,
  min_budget DECIMAL(10,2),
  max_budget DECIMAL(10,2),
  preferred_university TEXT,
  move_in_date DATE,
  title TEXT NOT NULL,
  description TEXT,
  lifestyle TEXT[],
  status TEXT DEFAULT 'active',
  views INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. 创建收藏表
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  roommate_request_id UUID REFERENCES roommate_requests(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, property_id),
  UNIQUE(user_id, roommate_request_id)
);

-- 5. 启用 Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE roommate_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- 6. 创建 RLS 策略
-- Profiles: 用户可以读取所有profile，但只能修改自己的
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = user_id);

-- Properties: 所有人都可以读取，房源所有者可以修改
CREATE POLICY "Properties are viewable by everyone" ON properties
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own properties" ON properties
  FOR INSERT WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update own properties" ON properties
  FOR UPDATE USING (auth.uid() = owner_id);

CREATE POLICY "Users can delete own properties" ON properties
  FOR DELETE USING (auth.uid() = owner_id);

-- Roommate Requests: 所有人都可以读取
CREATE POLICY "Roommate requests are viewable by everyone" ON roommate_requests
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own roommate requests" ON roommate_requests
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own roommate requests" ON roommate_requests
  FOR UPDATE USING (auth.uid() = user_id);

-- Favorites: 用户只能操作自己的收藏
CREATE POLICY "Users can view own favorites" ON favorites
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own favorites" ON favorites
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorites" ON favorites
  FOR DELETE USING (auth.uid() = user_id);

-- 7. 创建触发器 - 创建用户时自动创建 profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 8. 创建索引
CREATE INDEX idx_properties_owner ON properties(owner_id);
CREATE INDEX idx_properties_university ON properties(university);
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_roommate_requests_user ON roommate_requests(user_id);
CREATE INDEX idx_favorites_user ON favorites(user_id);
