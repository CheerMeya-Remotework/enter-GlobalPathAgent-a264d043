import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2 } from 'lucide-react';

export interface StudentInfo {
  budget: string;
  education: string;
  language: string;
  targetCountry: string;
  major: string;
  gpa: string;
  applyTime: string;
  background: string;
}

interface PlanFormProps {
  onGenerate: (data: StudentInfo) => void;
  isLoading: boolean;
}

export const PlanForm = ({ onGenerate, isLoading }: PlanFormProps) => {
  const [budget, setBudget] = useState('');
  const [education, setEducation] = useState('');
  const [language, setLanguage] = useState('');
  const [targetCountry, setTargetCountry] = useState('');
  const [major, setMajor] = useState('');
  const [gpa, setGpa] = useState('');
  const [applyTime, setApplyTime] = useState('');
  const [background, setBackground] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (budget && education && language && targetCountry && major && gpa && applyTime) {
      onGenerate({ 
        budget, 
        education, 
        language, 
        targetCountry, 
        major, 
        gpa, 
        applyTime,
        background 
      });
    }
  };

  return (
    <Card className="h-full border-border/40 shadow-lg flex flex-col">
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl font-bold text-foreground">用户档案</CardTitle>
        <CardDescription className="text-muted-foreground">
          填写详细信息，获取基于官方数据的低成本出国路径
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <ScrollArea className="h-full pr-4">
          <form onSubmit={handleSubmit} className="space-y-5 pb-4">
            <div className="space-y-2">
              <Label htmlFor="targetCountry" className="text-sm font-medium text-foreground">
                目标国家 <span className="text-destructive">*</span>
              </Label>
              <Select value={targetCountry} onValueChange={setTargetCountry} required>
                <SelectTrigger id="targetCountry" className="bg-background border-input">
                  <SelectValue placeholder="选择您的目标国家" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="美国">美国</SelectItem>
                  <SelectItem value="英国">英国</SelectItem>
                  <SelectItem value="加拿大">加拿大</SelectItem>
                  <SelectItem value="澳大利亚">澳大利亚</SelectItem>
                  <SelectItem value="新西兰">新西兰</SelectItem>
                  <SelectItem value="新加坡">新加坡</SelectItem>
                  <SelectItem value="马来西亚">马来西亚</SelectItem>
                  <SelectItem value="香港">香港</SelectItem>
                  <SelectItem value="日本">日本</SelectItem>
                  <SelectItem value="韩国">韩国</SelectItem>
                  <SelectItem value="德国">德国</SelectItem>
                  <SelectItem value="法国">法国</SelectItem>
                  <SelectItem value="荷兰">荷兰</SelectItem>
                  <SelectItem value="不确定">不确定，需要推荐</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="education" className="text-sm font-medium text-foreground">
                当前学历 <span className="text-destructive">*</span>
              </Label>
              <Select value={education} onValueChange={setEducation} required>
                <SelectTrigger id="education" className="bg-background border-input">
                  <SelectValue placeholder="选择您的学历" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="高中在读">高中在读</SelectItem>
                  <SelectItem value="高中毕业">高中毕业</SelectItem>
                  <SelectItem value="本科在读">本科在读</SelectItem>
                  <SelectItem value="本科毕业">本科毕业</SelectItem>
                  <SelectItem value="硕士在读">硕士在读</SelectItem>
                  <SelectItem value="硕士毕业">硕士毕业</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="major" className="text-sm font-medium text-foreground">
                目标专业方向 <span className="text-destructive">*</span>
              </Label>
              <Select value={major} onValueChange={setMajor} required>
                <SelectTrigger id="major" className="bg-background border-input">
                  <SelectValue placeholder="选择专业方向" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="计算机/IT">计算机/IT</SelectItem>
                  <SelectItem value="商科/金融">商科/金融</SelectItem>
                  <SelectItem value="工程">工程</SelectItem>
                  <SelectItem value="理科">理科</SelectItem>
                  <SelectItem value="文科/社科">文科/社科</SelectItem>
                  <SelectItem value="艺术/设计">艺术/设计</SelectItem>
                  <SelectItem value="医学/健康">医学/健康</SelectItem>
                  <SelectItem value="法律">法律</SelectItem>
                  <SelectItem value="教育">教育</SelectItem>
                  <SelectItem value="其他">其他</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="gpa" className="text-sm font-medium text-foreground">
                GPA/成绩 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="gpa"
                type="text"
                placeholder="例如：3.5/4.0 或 85/100"
                value={gpa}
                onChange={(e) => setGpa(e.target.value)}
                required
                className="bg-background border-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="language" className="text-sm font-medium text-foreground">
                语言成绩 <span className="text-destructive">*</span>
              </Label>
              <Input
                id="language"
                type="text"
                placeholder="例如：雅思7.0 或 托福95 或 未考"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                required
                className="bg-background border-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="budget" className="text-sm font-medium text-foreground">
                年度预算 <span className="text-destructive">*</span>
              </Label>
              <Select value={budget} onValueChange={setBudget} required>
                <SelectTrigger id="budget" className="bg-background border-input">
                  <SelectValue placeholder="选择年度预算范围" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15万以下">15万以下</SelectItem>
                  <SelectItem value="15-25万">15-25万</SelectItem>
                  <SelectItem value="25-35万">25-35万</SelectItem>
                  <SelectItem value="35-50万">35-50万</SelectItem>
                  <SelectItem value="50万以上">50万以上</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="applyTime" className="text-sm font-medium text-foreground">
                计划申请时间 <span className="text-destructive">*</span>
              </Label>
              <Select value={applyTime} onValueChange={setApplyTime} required>
                <SelectTrigger id="applyTime" className="bg-background border-input">
                  <SelectValue placeholder="选择申请时间" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2026年秋季">2026年秋季</SelectItem>
                  <SelectItem value="2027年春季">2027年春季</SelectItem>
                  <SelectItem value="2027年秋季">2027年秋季</SelectItem>
                  <SelectItem value="2028年及以后">2028年及以后</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="background" className="text-sm font-medium text-foreground">
                其他背景信息 <span className="text-muted-foreground text-xs">(选填)</span>
              </Label>
              <Textarea
                id="background"
                placeholder="例如：实习经历、科研项目、竞赛获奖、特殊需求等"
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                className="bg-background border-input min-h-[80px]"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
              disabled={isLoading || !budget || !education || !language || !targetCountry || !major || !gpa || !applyTime}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  AI 分析中...
                </>
              ) : (
                '生成个性化规划'
              )}
            </Button>
          </form>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};