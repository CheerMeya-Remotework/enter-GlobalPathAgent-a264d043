import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText } from 'lucide-react';

interface PlanDisplayProps {
  plan: string | null;
  isLoading: boolean;
}

export const PlanDisplay = ({ plan, isLoading }: PlanDisplayProps) => {
  return (
    <Card className="h-full border-border/40 shadow-lg flex flex-col">
      <CardHeader className="space-y-2 pb-4">
        <CardTitle className="text-2xl font-bold text-foreground flex items-center gap-2">
          <FileText className="h-6 w-6 text-primary" />
          AI 规划方案
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden pb-6">
        <ScrollArea className="h-full w-full rounded-lg bg-secondary/30 p-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <div className="animate-pulse space-y-3 w-full">
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-full"></div>
                <div className="h-4 bg-muted rounded w-5/6"></div>
                <div className="h-4 bg-muted rounded w-full"></div>
                <div className="h-4 bg-muted rounded w-2/3"></div>
              </div>
              <p className="text-muted-foreground text-sm mt-4">AI 正在为您生成个性化方案...</p>
            </div>
          ) : plan ? (
            <div className="prose prose-sm max-w-none text-foreground">
              <div className="whitespace-pre-wrap leading-relaxed">{plan}</div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <p className="text-muted-foreground text-lg font-medium">
                请填写左侧表单
              </p>
              <p className="text-muted-foreground text-sm max-w-md">
                填写您的预算、学历和语言水平信息，我们将为您生成专业的出国规划方案
              </p>
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};