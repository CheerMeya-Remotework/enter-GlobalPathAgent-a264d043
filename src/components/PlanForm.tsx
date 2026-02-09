import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

interface PlanFormProps {
  onGenerate: (data: { budget: string; education: string; language: string }) => void;
  isLoading: boolean;
}

export const PlanForm = ({ onGenerate, isLoading }: PlanFormProps) => {
  const [budget, setBudget] = useState('');
  const [education, setEducation] = useState('');
  const [language, setLanguage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (budget && education && language) {
      onGenerate({ budget, education, language });
    }
  };

  return (
    <Card className="h-full border-border/40 shadow-lg">
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl font-bold text-foreground">学生信息</CardTitle>
        <CardDescription className="text-muted-foreground">
          请填写您的基本信息，我们将为您生成个性化的出国规划方案
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="budget" className="text-sm font-medium text-foreground">
              预算范围
            </Label>
            <Input
              id="budget"
              type="text"
              placeholder="例如：20-30万人民币/年"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              required
              className="bg-background border-input"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="education" className="text-sm font-medium text-foreground">
              学历水平
            </Label>
            <Select value={education} onValueChange={setEducation} required>
              <SelectTrigger id="education" className="bg-background border-input">
                <SelectValue placeholder="请选择您的学历" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="高中">高中</SelectItem>
                <SelectItem value="本科">本科</SelectItem>
                <SelectItem value="硕士">硕士</SelectItem>
                <SelectItem value="博士">博士</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="language" className="text-sm font-medium text-foreground">
              语言水平
            </Label>
            <Select value={language} onValueChange={setLanguage} required>
              <SelectTrigger id="language" className="bg-background border-input">
                <SelectValue placeholder="请选择您的语言水平" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="初级（未参加语言考试）">初级（未参加语言考试）</SelectItem>
                <SelectItem value="中级（雅思5.5-6.5 / 托福60-85）">中级（雅思5.5-6.5 / 托福60-85）</SelectItem>
                <SelectItem value="高级（雅思7+ / 托福90+）">高级（雅思7+ / 托福90+）</SelectItem>
                <SelectItem value="母语水平">母语水平</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
            disabled={isLoading || !budget || !education || !language}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                生成中...
              </>
            ) : (
              '生成规划方案'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};