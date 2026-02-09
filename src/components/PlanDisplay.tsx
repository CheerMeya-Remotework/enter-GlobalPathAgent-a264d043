import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText } from 'lucide-react';

interface PlanDisplayProps {
  plan: string | null;
  isLoading: boolean;
}

export const PlanDisplay = ({ plan, isLoading }: PlanDisplayProps) => {
  // 简单的 markdown 渲染函数
  const renderMarkdown = (text: string) => {
    const lines = text.split('\n');
    const elements: JSX.Element[] = [];
    let inList = false;
    let listItems: string[] = [];

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} className="list-disc list-inside space-y-1 my-3 ml-4">
            {listItems.map((item, idx) => (
              <li key={idx} className="text-foreground/90">{item}</li>
            ))}
          </ul>
        );
        listItems = [];
      }
    };

    lines.forEach((line, index) => {
      // 标题处理
      if (line.startsWith('###')) {
        flushList();
        inList = false;
        elements.push(
          <h3 key={index} className="text-lg font-bold text-foreground mt-6 mb-3">
            {line.replace(/^###\s*/, '')}
          </h3>
        );
      } else if (line.startsWith('##')) {
        flushList();
        inList = false;
        elements.push(
          <h2 key={index} className="text-xl font-bold text-primary mt-6 mb-3">
            {line.replace(/^##\s*/, '')}
          </h2>
        );
      } else if (line.startsWith('#')) {
        flushList();
        inList = false;
        elements.push(
          <h1 key={index} className="text-2xl font-bold text-primary mt-6 mb-4">
            {line.replace(/^#\s*/, '')}
          </h1>
        );
      }
      // 列表处理
      else if (line.match(/^[-*]\s+/) || line.match(/^\d+\.\s+/)) {
        inList = true;
        listItems.push(line.replace(/^[-*]\s+/, '').replace(/^\d+\.\s+/, ''));
      }
      // 空行
      else if (line.trim() === '') {
        if (inList) {
          flushList();
          inList = false;
        } else {
          elements.push(<div key={index} className="h-2" />);
        }
      }
      // 普通段落
      else {
        if (inList) {
          flushList();
          inList = false;
        }
        // 处理加粗
        const boldText = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-foreground">$1</strong>');
        elements.push(
          <p 
            key={index} 
            className="text-foreground/90 leading-relaxed my-2"
            dangerouslySetInnerHTML={{ __html: boldText }}
          />
        );
      }
    });

    flushList();
    return elements;
  };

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
                <div className="h-4 bg-muted rounded w-full"></div>
                <div className="h-4 bg-muted rounded w-4/5"></div>
              </div>
              <p className="text-muted-foreground text-sm mt-4">AI 正在深度分析，生成个性化方案...</p>
            </div>
          ) : plan ? (
            <div className="prose prose-sm max-w-none">
              {renderMarkdown(plan)}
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
                填写详细信息后，AI 将为您生成包含具体院校、费用预算、时间规划的专业方案
              </p>
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};