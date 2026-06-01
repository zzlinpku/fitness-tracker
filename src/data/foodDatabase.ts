import type { FoodDBEntry } from '../types';

// 常见食物热量数据库（每100g或每份）
export const foodDatabase: FoodDBEntry[] = [
  // === 主食类 ===
  { name: '白米饭', calories: 116, protein: 2.6, carbs: 25.9, fat: 0.3, unit: '100g', category: '主食', aliases: ['米饭', '大米饭', '蒸米饭'] },
  { name: '馒头', calories: 223, protein: 7.0, carbs: 44.2, fat: 1.1, unit: '100g', category: '主食', aliases: ['白馒头', '馍'] },
  { name: '面条(煮)', calories: 110, protein: 3.9, carbs: 21.5, fat: 0.5, unit: '100g', category: '主食', aliases: ['汤面', '白面条'] },
  { name: '全麦面包', calories: 246, protein: 10.9, carbs: 43.1, fat: 3.4, unit: '100g', category: '主食', aliases: ['全麦吐司', '黑面包'] },
  { name: '白面包', calories: 265, protein: 8.8, carbs: 49.0, fat: 3.3, unit: '100g', category: '主食', aliases: ['吐司', '切片面包'] },
  { name: '红薯', calories: 86, protein: 1.6, carbs: 20.1, fat: 0.1, unit: '100g', category: '主食', aliases: ['地瓜', '番薯', '烤红薯'] },
  { name: '玉米', calories: 112, protein: 4.0, carbs: 22.8, fat: 1.2, unit: '100g', category: '主食', aliases: ['玉米棒', '苞米'] },
  { name: '燕麦粥', calories: 63, protein: 2.4, carbs: 10.4, fat: 1.2, unit: '100g', category: '主食', aliases: ['燕麦', '麦片粥'] },
  { name: '小米粥', calories: 46, protein: 1.4, carbs: 8.4, fat: 0.7, unit: '100g', category: '主食', aliases: ['小米'] },
  { name: '饺子(猪肉)', calories: 250, protein: 11.0, carbs: 31.0, fat: 9.0, unit: '100g', category: '主食', aliases: ['水饺', '猪肉饺子'] },
  { name: '包子(猪肉)', calories: 227, protein: 9.0, carbs: 35.0, fat: 6.0, unit: '100g', category: '主食', aliases: ['肉包子', '猪肉包'] },
  { name: '油条', calories: 386, protein: 6.9, carbs: 51.0, fat: 17.6, unit: '100g', category: '主食', aliases: ['油炸鬼'] },
  { name: '烧饼', calories: 326, protein: 8.2, carbs: 56.0, fat: 7.2, unit: '100g', category: '主食', aliases: ['大饼'] },
  { name: '年糕', calories: 154, protein: 3.3, carbs: 34.0, fat: 0.6, unit: '100g', category: '主食', aliases: [] },

  // === 肉类 ===
  { name: '鸡胸肉', calories: 133, protein: 31.0, carbs: 0, fat: 1.2, unit: '100g', category: '肉类', aliases: ['鸡胸', '鸡脯肉'] },
  { name: '鸡腿肉', calories: 181, protein: 20.0, carbs: 0, fat: 11.0, unit: '100g', category: '肉类', aliases: ['鸡腿'] },
  { name: '鸡蛋', calories: 144, protein: 13.3, carbs: 2.8, fat: 8.8, unit: '100g', category: '肉类', aliases: ['鸡蛋', '煮鸡蛋', '炒鸡蛋'] },
  { name: '猪瘦肉', calories: 143, protein: 20.3, carbs: 1.5, fat: 6.2, unit: '100g', category: '肉类', aliases: ['瘦肉', '猪肉'] },
  { name: '猪五花肉', calories: 395, protein: 13.5, carbs: 2.4, fat: 37.0, unit: '100g', category: '肉类', aliases: ['五花肉', '肥猪肉'] },
  { name: '牛肉(瘦)', calories: 125, protein: 22.0, carbs: 1.0, fat: 4.0, unit: '100g', category: '肉类', aliases: ['牛肉', '瘦牛肉'] },
  { name: '牛肉(肥牛)', calories: 250, protein: 19.0, carbs: 0, fat: 19.0, unit: '100g', category: '肉类', aliases: ['肥牛', '雪花牛肉'] },
  { name: '羊肉', calories: 203, protein: 19.0, carbs: 0, fat: 14.1, unit: '100g', category: '肉类', aliases: ['羊肉片', '涮羊肉'] },
  { name: '鸭肉', calories: 240, protein: 15.5, carbs: 0.2, fat: 19.7, unit: '100g', category: '肉类', aliases: ['鸭肉'] },
  { name: '培根', calories: 541, protein: 12.0, carbs: 1.2, fat: 54.0, unit: '100g', category: '肉类', aliases: ['熏肉'] },
  { name: '香肠', calories: 301, protein: 13.0, carbs: 3.0, fat: 26.0, unit: '100g', category: '肉类', aliases: ['火腿肠', '腊肠'] },
  { name: '猪排骨', calories: 264, protein: 18.3, carbs: 0, fat: 20.4, unit: '100g', category: '肉类', aliases: ['排骨', '肋排'] },

  // === 水产类 ===
  { name: '三文鱼', calories: 208, protein: 22.0, carbs: 0, fat: 13.0, unit: '100g', category: '水产', aliases: ['鲑鱼', '三文鱼刺身'] },
  { name: '虾仁', calories: 99, protein: 20.0, carbs: 0.2, fat: 1.2, unit: '100g', category: '水产', aliases: ['虾', '大虾', '虾肉'] },
  { name: '带鱼', calories: 127, protein: 18.0, carbs: 0, fat: 6.0, unit: '100g', category: '水产', aliases: [] },
  { name: '鲈鱼', calories: 105, protein: 18.6, carbs: 0, fat: 3.4, unit: '100g', category: '水产', aliases: [] },

  // === 蔬菜类 ===
  { name: '西兰花', calories: 34, protein: 2.8, carbs: 6.6, fat: 0.4, unit: '100g', category: '蔬菜', aliases: ['花椰菜', '绿菜花'] },
  { name: '西红柿', calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, unit: '100g', category: '蔬菜', aliases: ['番茄', '西红柿'] },
  { name: '黄瓜', calories: 15, protein: 0.7, carbs: 2.9, fat: 0.1, unit: '100g', category: '蔬菜', aliases: [] },
  { name: '菠菜', calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, unit: '100g', category: '蔬菜', aliases: [] },
  { name: '白菜', calories: 13, protein: 1.5, carbs: 2.2, fat: 0.1, unit: '100g', category: '蔬菜', aliases: ['大白菜'] },
  { name: '生菜', calories: 15, protein: 1.4, carbs: 2.8, fat: 0.1, unit: '100g', category: '蔬菜', aliases: [] },
  { name: '胡萝卜', calories: 37, protein: 1.0, carbs: 8.8, fat: 0.2, unit: '100g', category: '蔬菜', aliases: [] },
  { name: '土豆', calories: 76, protein: 2.0, carbs: 17.0, fat: 0.2, unit: '100g', category: '蔬菜', aliases: ['马铃薯', '土豆丝'] },
  { name: '青椒', calories: 22, protein: 1.0, carbs: 4.6, fat: 0.2, unit: '100g', category: '蔬菜', aliases: ['辣椒', '甜椒'] },
  { name: '茄子', calories: 25, protein: 1.0, carbs: 5.9, fat: 0.1, unit: '100g', category: '蔬菜', aliases: [] },
  { name: '豆芽', calories: 18, protein: 2.1, carbs: 2.4, fat: 0.3, unit: '100g', category: '蔬菜', aliases: ['绿豆芽', '黄豆芽'] },
  { name: '蘑菇', calories: 22, protein: 2.7, carbs: 3.3, fat: 0.3, unit: '100g', category: '蔬菜', aliases: ['香菇', '平菇'] },
  { name: '豆腐', calories: 76, protein: 8.1, carbs: 2.1, fat: 3.7, unit: '100g', category: '蔬菜', aliases: ['嫩豆腐', '老豆腐'] },
  { name: '南瓜', calories: 22, protein: 0.7, carbs: 5.3, fat: 0.1, unit: '100g', category: '蔬菜', aliases: [] },

  // === 水果类 ===
  { name: '苹果', calories: 52, protein: 0.3, carbs: 13.8, fat: 0.2, unit: '100g', category: '水果', aliases: [] },
  { name: '香蕉', calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3, unit: '100g', category: '水果', aliases: [] },
  { name: '橙子', calories: 47, protein: 0.9, carbs: 11.8, fat: 0.1, unit: '100g', category: '水果', aliases: ['橘子', '柑橘'] },
  { name: '葡萄', calories: 69, protein: 0.7, carbs: 18.1, fat: 0.2, unit: '100g', category: '水果', aliases: [] },
  { name: '西瓜', calories: 30, protein: 0.6, carbs: 6.8, fat: 0.1, unit: '100g', category: '水果', aliases: [] },
  { name: '草莓', calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3, unit: '100g', category: '水果', aliases: [] },
  { name: '蓝莓', calories: 57, protein: 0.7, carbs: 14.5, fat: 0.3, unit: '100g', category: '水果', aliases: [] },
  { name: '芒果', calories: 60, protein: 0.8, carbs: 15.0, fat: 0.4, unit: '100g', category: '水果', aliases: [] },
  { name: '猕猴桃', calories: 61, protein: 1.1, carbs: 14.7, fat: 0.5, unit: '100g', category: '水果', aliases: ['奇异果'] },
  { name: '火龙果', calories: 55, protein: 1.1, carbs: 13.0, fat: 0.4, unit: '100g', category: '水果', aliases: [] },
  { name: '牛油果', calories: 160, protein: 2.0, carbs: 8.5, fat: 14.7, unit: '100g', category: '水果', aliases: ['鳄梨'] },

  // === 乳制品 ===
  { name: '全脂牛奶', calories: 61, protein: 3.0, carbs: 4.7, fat: 3.3, unit: '100ml', category: '乳制品', aliases: ['牛奶', '纯牛奶'] },
  { name: '脱脂牛奶', calories: 33, protein: 3.2, carbs: 4.9, fat: 0.2, unit: '100ml', category: '乳制品', aliases: ['脱脂奶'] },
  { name: '酸奶(原味)', calories: 72, protein: 3.5, carbs: 9.3, fat: 2.5, unit: '100ml', category: '乳制品', aliases: ['酸奶', '酸牛奶'] },
  { name: '奶酪', calories: 350, protein: 25.0, carbs: 1.3, fat: 27.3, unit: '100g', category: '乳制品', aliases: ['芝士', '起司'] },

  // === 零食/饮品 ===
  { name: '可乐', calories: 42, protein: 0, carbs: 10.6, fat: 0, unit: '100ml', category: '饮品', aliases: ['可口可乐', '百事可乐'] },
  { name: '橙汁', calories: 45, protein: 0.7, carbs: 10.4, fat: 0.2, unit: '100ml', category: '饮品', aliases: ['橘子汁'] },
  { name: '咖啡(黑)', calories: 2, protein: 0.1, carbs: 0, fat: 0, unit: '100ml', category: '饮品', aliases: ['黑咖啡', '美式'] },
  { name: '拿铁咖啡', calories: 44, protein: 2.3, carbs: 4.1, fat: 2.1, unit: '100ml', category: '饮品', aliases: ['拿铁', '牛奶咖啡'] },
  { name: '珍珠奶茶', calories: 78, protein: 0.6, carbs: 12.0, fat: 3.1, unit: '100ml', category: '饮品', aliases: ['奶茶', '波霸奶茶'] },
  { name: '啤酒', calories: 43, protein: 0.5, carbs: 3.6, fat: 0, unit: '100ml', category: '饮品', aliases: [] },
  { name: '薯片', calories: 536, protein: 5.7, carbs: 53.0, fat: 34.0, unit: '100g', category: '零食', aliases: ['土豆片'] },
  { name: '巧克力', calories: 546, protein: 5.4, carbs: 59.0, fat: 31.0, unit: '100g', category: '零食', aliases: [] },
  { name: '坚果(混合)', calories: 607, protein: 20.0, carbs: 21.0, fat: 54.0, unit: '100g', category: '零食', aliases: ['核桃', '杏仁', '腰果'] },
  { name: '饼干', calories: 433, protein: 8.5, carbs: 67.0, fat: 14.0, unit: '100g', category: '零食', aliases: ['曲奇', '苏打饼干'] },
  { name: '蛋糕', calories: 347, protein: 6.0, carbs: 55.0, fat: 12.0, unit: '100g', category: '零食', aliases: ['奶油蛋糕', '海绵蛋糕'] },
  { name: '冰淇淋', calories: 207, protein: 3.5, carbs: 24.0, fat: 11.0, unit: '100g', category: '零食', aliases: ['雪糕', '冰激凌'] },

  // === 中式菜品 ===
  { name: '番茄炒蛋', calories: 87, protein: 5.0, carbs: 4.5, fat: 5.5, unit: '100g', category: '菜品', aliases: ['西红柿炒鸡蛋'] },
  { name: '宫保鸡丁', calories: 174, protein: 15.0, carbs: 8.0, fat: 9.0, unit: '100g', category: '菜品', aliases: ['宫爆鸡丁'] },
  { name: '麻婆豆腐', calories: 95, protein: 6.0, carbs: 4.0, fat: 6.0, unit: '100g', category: '菜品', aliases: [] },
  { name: '红烧肉', calories: 305, protein: 10.0, carbs: 5.0, fat: 27.0, unit: '100g', category: '菜品', aliases: [] },
  { name: '鱼香肉丝', calories: 145, protein: 12.0, carbs: 8.0, fat: 7.0, unit: '100g', category: '菜品', aliases: [] },
  { name: '糖醋里脊', calories: 210, protein: 14.0, carbs: 15.0, fat: 10.0, unit: '100g', category: '菜品', aliases: [] },
  { name: '回锅肉', calories: 245, protein: 13.0, carbs: 6.0, fat: 18.0, unit: '100g', category: '菜品', aliases: [] },
  { name: '清炒西兰花', calories: 45, protein: 3.0, carbs: 5.0, fat: 1.5, unit: '100g', category: '菜品', aliases: ['炒西兰花', '蒜蓉西兰花'] },
  { name: '水煮鱼', calories: 145, protein: 16.0, carbs: 2.0, fat: 8.0, unit: '100g', category: '菜品', aliases: [] },
  { name: '蛋炒饭', calories: 165, protein: 5.5, carbs: 24.0, fat: 5.0, unit: '100g', category: '菜品', aliases: ['炒饭'] },
  { name: '牛肉面', calories: 98, protein: 5.0, carbs: 13.0, fat: 2.5, unit: '100g', category: '菜品', aliases: ['兰州拉面'] },
  { name: '麻辣烫', calories: 85, protein: 5.0, carbs: 6.0, fat: 4.0, unit: '100g', category: '菜品', aliases: [] },
  { name: '火锅(清汤)', calories: 120, protein: 8.0, carbs: 5.0, fat: 7.0, unit: '100g', category: '菜品', aliases: [] },
  { name: '炸鸡', calories: 279, protein: 19.0, carbs: 10.0, fat: 18.0, unit: '100g', category: '菜品', aliases: ['炸鸡腿', '炸鸡翅'] },
  { name: '沙拉(蔬菜)', calories: 35, protein: 2.0, carbs: 5.0, fat: 1.0, unit: '100g', category: '菜品', aliases: ['蔬菜沙拉', '沙拉'] },
];

// 智能搜索函数：支持模糊匹配
export function searchFood(query: string): FoodDBEntry[] {
  if (!query.trim()) return [];

  const q = query.toLowerCase().trim();

  // 按匹配优先级排序
  const results = foodDatabase
    .map((food) => {
      let score = 0;
      const nameLower = food.name.toLowerCase();
      const aliasesLower = (food.aliases || []).map((a) => a.toLowerCase());
      const categoryLower = food.category.toLowerCase();

      // 精确匹配名称
      if (nameLower === q) score += 100;
      // 名称包含查询
      else if (nameLower.includes(q)) score += 50;
      // 查询包含名称
      else if (q.includes(nameLower)) score += 40;
      // 别名精确匹配
      else if (aliasesLower.some((a) => a === q)) score += 90;
      // 别名包含查询
      else if (aliasesLower.some((a) => a.includes(q))) score += 45;
      // 分类匹配
      else if (categoryLower.includes(q)) score += 20;
      // 部分匹配（逐字）
      else {
        const chars = q.split('');
        const matchCount = chars.filter((c) => nameLower.includes(c)).length;
        score += (matchCount / chars.length) * 10;
      }

      return { food, score };
    })
    .filter((r) => r.score > 8)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map((r) => r.food);

  return results;
}

// 根据名称精确查找
export function findFood(name: string): FoodDBEntry | undefined {
  const q = name.toLowerCase().trim();
  return foodDatabase.find(
    (f) =>
      f.name.toLowerCase() === q ||
      (f.aliases || []).some((a) => a.toLowerCase() === q)
  );
}
